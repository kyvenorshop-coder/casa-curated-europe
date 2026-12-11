import { describe, expect, it } from "vitest";
import { products, WD8_SLUG } from "@/lib/catalog";
import { searchProducts, toProductDetails } from "@/lib/mcp/catalog-data";

describe("catalogo per gli agenti", () => {
  it("espone tutti gli otto prodotti quando non ci sono filtri", () => {
    expect(searchProducts({})).toHaveLength(8);
    expect(searchProducts({}).map((product) => product.slug)).toEqual(
      products.map((product) => product.slug),
    );
  });

  it("cerca nel testo senza distinguere maiuscole e minuscole", () => {
    expect(searchProducts({ query: "FONTANA" }).map((product) => product.name)).toEqual([
      "Kyvenor FreshFlow",
    ]);
  });

  it("filtra la categoria Animali sui tre prodotti corretti", () => {
    expect(searchProducts({ category: "animali" }).map((product) => product.name)).toEqual([
      "Kyvenor FreshFlow",
      "Kyvenor PetFeeder Pro 4L",
      "Kyvenor PlayMate",
    ]);
  });

  it("restituisce il prezzo e le condizioni reali del WD8", () => {
    const product = searchProducts({ query: "WD8" }).find((item) => item.slug === WD8_SLUG);
    expect(product).toBeDefined();
    if (!product) throw new Error("WD8 mancante");
    const details = toProductDetails(product);
    expect(details.priceCents).toBe(14999);
    expect(details.shipping.priceCents).toBe(0);
    expect(details.returnDays).toBe(14);
    expect(details.warrantyMonths).toBe(24);
  });

  it("non inventa risultati per una ricerca senza corrispondenze", () => {
    expect(searchProducts({ query: "prodotto inesistente" })).toEqual([]);
  });
});
