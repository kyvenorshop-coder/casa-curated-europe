import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BuyButton } from "./buy-button";
import { ProductGrid } from "./storefront";
import { products, formatPrice, specifications, type Product } from "@/lib/catalog";

export function ProductDetail({ product }: { product: Product }) {
  const [selected, setSelected] = useState(product.image);
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 md:grid-cols-2 md:py-16">
        <div>
          <img
            src={selected}
            alt={product.name}
            className="aspect-square w-full rounded-2xl object-cover"
            fetchPriority="high"
          />
          {product.gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((image, index) => (
                <Button
                  key={image}
                  variant="outline"
                  className="gallery-thumb h-auto w-full overflow-hidden rounded-lg p-0"
                  data-selected={selected === image}
                  aria-label={`Mostra immagine ${index + 1} di ${product.name}`}
                  aria-pressed={selected === image}
                  onClick={() => setSelected(image)}
                >
                  <img src={image} alt="" className="aspect-square w-full object-cover" />
                </Button>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm uppercase text-muted-foreground">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{product.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{product.subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold">{formatPrice(product.priceCents)}</span>
            {product.originalPriceCents && (
              <>
                <s className="text-xl text-muted-foreground">
                  {formatPrice(product.originalPriceCents)}
                </s>
                <span className="rounded-full bg-accent px-3 py-1 text-sm font-semibold">
                  Risparmi {formatPrice(product.originalPriceCents - product.priceCents)}
                </span>
              </>
            )}
          </div>
          <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>
          <ul className="my-6 space-y-3">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="font-bold text-primary">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
          <BuyButton product={product} />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            🔒 Pagamento sicuro con Stripe
          </p>
          <div className="mt-6 grid gap-3 border-t pt-6 text-sm sm:grid-cols-3">
            <span>🚚 Spedizione gratuita 7-12 gg</span>
            <span>↩️ Reso entro 14 giorni</span>
            <span>🛡️ Garanzia 24 mesi</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-2xl font-bold">Specifiche tecniche</h2>
        <dl className="mt-6 divide-y border-y">
          {specifications(product).map(([label, value]) => (
            <div key={label} className="grid gap-2 py-4 text-sm sm:grid-cols-2">
              <dt className="font-medium">{label}</dt>
              <dd className="text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Completa la tua casa smart</h2>
          <ProductGrid
            products={products.filter((item) => item.slug !== product.slug).slice(0, 4)}
          />
        </div>
      </section>
      <div className="sticky bottom-0 z-20 border-t bg-background/95 px-4 py-3 backdrop-blur md:hidden">
        <BuyButton product={product} />
      </div>
    </main>
  );
}
