import { defineTool } from "@lovable.dev/mcp-js";
import { shippingCountries, storePolicy } from "@/lib/catalog";

export default defineTool({
  name: "get_store_policies",
  title: "Condizioni del negozio Kyvenor",
  description: "Mostra spedizione gratuita, tempi di consegna, Paesi serviti, reso e garanzia del negozio Kyvenor.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [
      {
        type: "text",
        text: `Spedizione gratuita in ${storePolicy.deliveryMinBusinessDays}-${storePolicy.deliveryMaxBusinessDays} giorni lavorativi; reso entro ${storePolicy.returnDays} giorni; garanzia ${storePolicy.warrantyMonths} mesi.`,
      },
    ],
    structuredContent: {
      policies: {
        shipping: {
          priceCents: storePolicy.shippingCents,
          currency: "EUR",
          minBusinessDays: storePolicy.deliveryMinBusinessDays,
          maxBusinessDays: storePolicy.deliveryMaxBusinessDays,
          countries: shippingCountries.map((country) => country),
        },
        returnDays: storePolicy.returnDays,
        warrantyMonths: storePolicy.warrantyMonths,
      },
    },
  }),
});
