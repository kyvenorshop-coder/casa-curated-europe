import { products, specifications, storePolicy, shippingCountries, type Product } from "@/lib/catalog";

export function searchProducts({
  query,
  category,
}: {
  query?: string | undefined;
  category?: string | undefined;
}) {
  const normalizedQuery = query?.trim().toLocaleLowerCase("it-IT");
  const normalizedCategory = category?.trim().toLocaleLowerCase("it-IT");

  return products.filter((product) => {
    if (
      normalizedCategory &&
      product.category.toLocaleLowerCase("it-IT") !== normalizedCategory
    ) {
      return false;
    }
    if (!normalizedQuery) return true;
    const searchable = [
      product.slug,
      product.name,
      product.category,
      product.subtitle,
      product.description,
    ]
      .join(" ")
      .toLocaleLowerCase("it-IT");
    return searchable.includes(normalizedQuery);
  });
}

export function toProductSummary(product: Product) {
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    subtitle: product.subtitle,
    priceCents: product.priceCents,
    currency: "EUR",
    ...(product.originalPriceCents === undefined
      ? {}
      : { originalPriceCents: product.originalPriceCents }),
    image: product.image,
    path: `/prodotti/${product.slug}`,
  };
}

export function toProductDetails(product: Product) {
  return {
    ...toProductSummary(product),
    description: product.description,
    benefits: product.benefits.map((benefit) => benefit),
    gallery: product.gallery.map((image) => image),
    specifications: specifications(product).map(([name, value]) => ({ name, value })),
    shipping: {
      priceCents: storePolicy.shippingCents,
      currency: "EUR",
      minBusinessDays: storePolicy.deliveryMinBusinessDays,
      maxBusinessDays: storePolicy.deliveryMaxBusinessDays,
      countries: shippingCountries.map((country) => country),
    },
    returnDays: storePolicy.returnDays,
    warrantyMonths: storePolicy.warrantyMonths,
  };
}
