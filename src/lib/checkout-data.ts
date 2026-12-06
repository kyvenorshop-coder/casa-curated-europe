import { z } from "zod";
import { findProduct, shippingCountries, storePolicy } from "./catalog";

export const checkoutInput = z
  .object({ slug: z.string().max(120), requestId: z.string().uuid() })
  .strict();
export const sessionInput = z
  .object({
    sessionId: z
      .string()
      .regex(/^cs_(test_|live_)?[A-Za-z0-9]+$/)
      .max(200),
  })
  .strict();
export const storefrontId = "ca70d42d-f5d5-409e-b8bb-cc12806bef9e";

export function checkoutBody(slug: string, origin: string) {
  const product = findProduct(slug);
  if (!product) throw new Error("Prodotto non disponibile");
  const body = new URLSearchParams({
    mode: "payment",
    locale: "it",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(product.priceCents),
    "line_items[0][price_data][product_data][name]": product.name,
    "line_items[0][price_data][product_data][description]": product.subtitle,
    "line_items[0][quantity]": "1",
    success_url: `${origin}/pagamento/conferma?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pagamento/annullato?prodotto=${encodeURIComponent(slug)}`,
    "metadata[storefront]": storefrontId,
    "metadata[product_slug]": product.slug,
    "payment_intent_data[metadata][storefront]": storefrontId,
    "payment_intent_data[metadata][product_slug]": product.slug,
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(
      storePolicy.shippingCents,
    ),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "eur",
    "shipping_options[0][shipping_rate_data][display_name]": "Spedizione gratuita",
    "shipping_options[0][shipping_rate_data][delivery_estimate][minimum][unit]": "business_day",
    "shipping_options[0][shipping_rate_data][delivery_estimate][minimum][value]": String(
      storePolicy.deliveryMinBusinessDays,
    ),
    "shipping_options[0][shipping_rate_data][delivery_estimate][maximum][unit]": "business_day",
    "shipping_options[0][shipping_rate_data][delivery_estimate][maximum][value]": String(
      storePolicy.deliveryMaxBusinessDays,
    ),
    billing_address_collection: "required",
  });
  shippingCountries.forEach((country, index) =>
    body.set(`shipping_address_collection[allowed_countries][${index}]`, country),
  );
  return body;
}
