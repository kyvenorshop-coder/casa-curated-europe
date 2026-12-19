import { describe, expect, it } from "vitest";
import { findProduct, products, shippingCountries, storePolicy } from "@/lib/catalog";
import { checkoutBody, checkoutInput } from "@/lib/checkout-data";

describe("Prezzi del catalogo originale", () => {
  it.each([
    ["robot-lavavetri-kyvenor-wd8", 14999],
    ["fontana-automatica-gatti-kyvenor-freshflow", 4999],
    ["campanello-video-wireless-kyvenor-smart-campanello", 7299],
    ["dispenser-sapone-automatico-kyvenor-foamtouch", 3490],
    ["distributore-cibo-automatico-animali-kyvenor-petfeeder-pro", 5990],
    ["spazzola-elettrica-rotante-kyvenor-spinclean", 3990],
    ["luci-led-sensore-movimento-kyvenor-glowsense", 2990],
    ["gioco-interattivo-gatti-kyvenor-playmate", 2490],
  ])("%s costa %i centesimi anche su Stripe", (slug, cents) => {
    expect(findProduct(String(slug))?.priceCents).toBe(cents);
    expect(
      checkoutBody(String(slug), "https://example.com").get(
        "line_items[0][price_data][unit_amount]",
      ),
    ).toBe(String(cents));
  });
});
describe("Immagini del catalogo", () => {
  it("usa indirizzi pubblici completi anche per gli hosting esterni", () => {
    for (const product of products) {
      for (const image of [product.image, ...product.gallery]) {
        const url = new URL(image);
        expect(url.protocol).toBe("https:");
        expect(url.hostname).toBe("casa-curated-europe.lovable.app");
        expect(url.pathname).toContain("/__l5e/assets-v1/");
      }
    }
  });
});

describe("Regole di acquisto", () => {
  it("accetta indirizzi italiani ed europei", () => {
    expect(shippingCountries).toContain("IT");
    expect(shippingCountries).toContain("FR");
    expect(shippingCountries).toContain("DE");
    expect(shippingCountries).toContain("ES");
    expect(shippingCountries).toContain("AT");
    const body = checkoutBody("robot-lavavetri-kyvenor-wd8", "https://example.com");
    expect(
      [...body]
        .filter(([key]) => key.startsWith("shipping_address_collection[allowed_countries]"))
        .map(([, country]) => country),
    ).toEqual([...shippingCountries]);
  });
  it("spedizione gratuita", () => {
    expect(storePolicy.shippingCents).toBe(0);
    expect(
      checkoutBody("robot-lavavetri-kyvenor-wd8", "https://example.com").get(
        "shipping_options[0][shipping_rate_data][fixed_amount][amount]",
      ),
    ).toBe("0");
  });
  it("consegna in 7-12 giorni lavorativi", () => {
    expect(storePolicy.deliveryMinBusinessDays).toBe(7);
    expect(storePolicy.deliveryMaxBusinessDays).toBe(12);
  });
  it("reso entro 14 giorni", () => {
    expect(storePolicy.returnDays).toBe(14);
  });
  it("garanzia di 24 mesi", () => {
    expect(storePolicy.warrantyMonths).toBe(24);
  });
  it("non accetta importi inviati dal browser", () => {
    expect(
      checkoutInput.safeParse({
        slug: "robot-lavavetri-kyvenor-wd8",
        requestId: "6e5d9cd2-187f-4dbb-ab5d-78c81c3b52bc",
        priceCents: 1,
      }).success,
    ).toBe(false);
  });
  it("non acquista prodotti non presenti nel catalogo", () => {
    expect(() => checkoutBody("inesistente", "https://example.com")).toThrow(
      "Prodotto non disponibile",
    );
  });
});
