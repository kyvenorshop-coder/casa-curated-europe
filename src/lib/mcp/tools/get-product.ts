import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { findProduct } from "@/lib/catalog";
import { toProductDetails } from "../catalog-data";

export default defineTool({
  name: "get_product",
  title: "Dettaglio prodotto Kyvenor",
  description: "Restituisce prezzo, descrizione, benefici, specifiche e condizioni di vendita di un prodotto tramite il suo slug.",
  inputSchema: {
    slug: z.string().min(1).max(120).describe("Slug del prodotto ottenuto da search_products."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const product = findProduct(slug);
    if (!product) {
      throw new ToolError("Prodotto non trovato. Usa search_products per ottenere uno slug valido.");
    }
    return {
      content: [{ type: "text", text: `${product.name}: ${product.priceCents / 100} EUR.` }],
      structuredContent: { product: toProductDetails(product) },
    };
  },
});
