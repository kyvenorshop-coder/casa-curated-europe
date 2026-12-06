import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { formatPrice, WD8_SLUG, type Product } from "@/lib/catalog";

export function StoreHeader() {
  return (
    <>
      <div className="bg-accent px-3 py-2 text-center text-xs font-semibold text-accent-foreground sm:text-sm">
        🚚 Spedizione gratuita in 7-12 giorni lavorativi · Reso entro 14 giorni
      </div>
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="brand text-xl font-bold">
            KYVENOR<span className="text-primary">.</span>
          </Link>
          <nav
            aria-label="Navigazione principale"
            className="flex items-center gap-5 text-sm font-medium"
          >
            <Link to="/prodotti" className="hover:text-primary">
              Prodotti
            </Link>
            <Button asChild variant="shopSmall">
              <Link to="/prodotti/$slug" params={{ slug: WD8_SLUG }}>
                Acquista WD8
              </Link>
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}
export function StoreFooter() {
  return (
    <footer className="bg-hero border-t py-10 text-sm text-primary-foreground/80">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <div className="brand text-lg font-bold text-primary-foreground">KYVENOR</div>
        <p className="mt-2">
          Smart living per la tua casa · Spedizione gratuita · Reso 14 giorni · Garanzia legale 24
          mesi
        </p>
        <p className="mt-4 opacity-60">© 2026 Kyvenor</p>
      </div>
    </footer>
  );
}
export function TrustBand() {
  return (
    <section className="border-b bg-secondary">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 text-center text-sm font-medium md:grid-cols-4">
        <div>🚚 Spedizione gratuita</div>
        <div>↩️ Reso entro 14 giorni</div>
        <div>🛡️ Garanzia 24 mesi</div>
        <div>🔒 Pagamento sicuro</div>
      </div>
    </section>
  );
}
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/prodotti/$slug"
      params={{ slug: product.slug }}
      className="product-card group flex flex-col overflow-hidden border bg-card"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.originalPriceCents && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            -3%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs uppercase text-muted-foreground">{product.category}</span>
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.subtitle}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="text-lg font-bold">
            {formatPrice(product.priceCents)}{" "}
            {product.originalPriceCents && (
              <s className="ml-1 text-sm font-normal text-muted-foreground">
                {formatPrice(product.originalPriceCents)}
              </s>
            )}
          </span>
          <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Scopri →
          </span>
        </div>
      </div>
    </Link>
  );
}
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
