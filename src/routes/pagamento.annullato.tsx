import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CircleX } from "lucide-react";
import { findProduct } from "@/lib/catalog";
import { storeMeta } from "@/lib/store-meta";
export const Route = createFileRoute("/pagamento/annullato")({
  validateSearch: (search: Record<string, unknown>): { prodotto?: string } =>
    typeof search["prodotto"] === "string" ? { prodotto: search["prodotto"] } : {},
  head: () =>
    storeMeta(
      "Pagamento annullato – Kyvenor",
      "Il pagamento Kyvenor non è stato completato. Torna al prodotto o continua a esplorare il catalogo.",
    ),
  component: Cancelled,
});
function Cancelled() {
  const { prodotto } = Route.useSearch();
  const product = findProduct(prodotto ?? "");
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <CircleX className="mx-auto size-12 text-muted-foreground" />
      <h1 className="mt-6 text-3xl font-bold">Pagamento non completato</h1>
      <p className="mt-4 text-muted-foreground">
        Hai annullato il pagamento. Puoi tornare al prodotto e riprovare quando vuoi.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {product && (
          <Button variant="shop" asChild>
            <Link to="/prodotti/$slug" params={{ slug: product.slug }}>
              Torna al prodotto
            </Link>
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link to="/prodotti">Tutti i prodotti</Link>
        </Button>
      </div>
    </main>
  );
}
