import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/storefront";
import { products } from "@/lib/catalog";
import { storeMeta } from "@/lib/store-meta";
export const Route = createFileRoute("/prodotti/")({
  head: () =>
    storeMeta(
      "Tutti i prodotti – Kyvenor",
      "Scopri il catalogo Kyvenor: robot lavavetri e gadget per la tua casa smart. Spedizione gratuita su tutti i prodotti.",
    ),
  component: Catalog,
});
function Catalog() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h1 className="text-4xl font-bold">Tutti i prodotti</h1>
      <p className="mt-3 text-muted-foreground">Spedizione gratuita su tutto il catalogo.</p>
      <ProductGrid products={products} />
    </main>
  );
}
