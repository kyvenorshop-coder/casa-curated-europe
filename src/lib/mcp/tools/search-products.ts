import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { searchProducts, toProductSummary } from "../catalog-data";

export default defineTool({
  name: "search_products",
  title: "Cerca prodotti Kyvenor",
  description: "Cerca nel catalogo pubblico Kyvenor per testo libero e, facoltativamente, categoria esatta.",
  inputSchema: {
    query: z.string().max(120).optional().describe("Testo da cercare in nome, descrizione e categoria."),
    category: z.string().max(80).optional().describe("Categoria esatta, per esempio Animali o Casa."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, category }) => {
    const matches = searchProducts({ query, category });
    return {
      content: [
        {
          type: "text",
          text:
            matches.length === 0
              ? "Nessun prodotto trovato con questi criteri."
              : `Trovati ${matches.length} prodotti: ${matches.map((product) => product.name).join(", ")}.`,
        },
      ],
      structuredContent: { products: matches.map(toProductSummary) },
    };
  },
});
