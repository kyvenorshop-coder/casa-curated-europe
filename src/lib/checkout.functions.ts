import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { checkoutBody, checkoutInput, sessionInput, storefrontId } from "./checkout-data";
import { findProduct } from "./catalog";

export const createCheckout = createServerFn({ method: "POST" })
  .inputValidator((input) => checkoutInput.parse(input))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const key = process.env["STRIPE_RESTRICTED_API_KEY"] ?? process.env["STRIPE_LIVE_API_KEY"];
    if (!key)
      return { url: null, error: "Il pagamento non è ancora disponibile. Riprova più tardi." };
    if (!findProduct(data.slug)) return { url: null, error: "Questo prodotto non è disponibile." };
    try {
      const origin = new URL(getRequest().url).origin;
      const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/x-www-form-urlencoded",
          "Idempotency-Key": `kyvenor-${data.requestId}`,
        },
        body: checkoutBody(data.slug, origin),
      });
      const payload = (await response.json()) as { url?: string };
      if (!response.ok || !payload.url)
        return { url: null, error: "Stripe non ha autorizzato il pagamento. Riprova tra poco." };
      const checkoutUrl = new URL(payload.url);
      if (checkoutUrl.protocol !== "https:" || checkoutUrl.hostname !== "checkout.stripe.com")
        return { url: null, error: "Impossibile aprire il pagamento sicuro." };
      return { url: payload.url, error: null };
    } catch {
      return { url: null, error: "Non è possibile raggiungere il pagamento. Riprova tra poco." };
    }
  });

export const verifyCheckout = createServerFn({ method: "POST" })
  .inputValidator((input) => sessionInput.parse(input))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const key = process.env["STRIPE_RESTRICTED_API_KEY"] ?? process.env["STRIPE_LIVE_API_KEY"];
    if (!key) return { status: "unavailable" as const, productName: null };
    try {
      const response = await fetch(
        `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(data.sessionId)}`,
        { headers: { Authorization: `Bearer ${key}` } },
      );
      if (!response.ok) return { status: "unavailable" as const, productName: null };
      const session = (await response.json()) as {
        status?: string;
        payment_status?: string;
        currency?: string;
        amount_total?: number;
        metadata?: { storefront?: string; product_slug?: string };
      };
      const product = findProduct(session.metadata?.product_slug ?? "");
      if (
        !product ||
        session.metadata?.storefront !== storefrontId ||
        session.currency !== "eur" ||
        session.amount_total !== product.priceCents
      )
        return { status: "unavailable" as const, productName: null };
      if (session.status === "complete" && session.payment_status === "paid")
        return { status: "paid" as const, productName: product.name };
      return { status: "pending" as const, productName: null };
    } catch {
      return { status: "unavailable" as const, productName: null };
    }
  });
