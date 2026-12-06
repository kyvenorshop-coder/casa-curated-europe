import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetail } from "@/components/product-detail";
import { findProduct } from "@/lib/catalog";
import { storeMeta } from "@/lib/store-meta";
export const Route = createFileRoute("/prodotti/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    storeMeta(
      loaderData ? `${loaderData.name} – Kyvenor` : "Prodotto non disponibile – Kyvenor",
      loaderData?.description ?? "Questo prodotto non è disponibile nel catalogo Kyvenor.",
      loaderData?.image,
    ),
  component: Detail,
});
function Detail() {
  const product = Route.useLoaderData();
  return <ProductDetail key={product.slug} product={product} />;
}
