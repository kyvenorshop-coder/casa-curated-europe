import { Link, createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProductGrid, TrustBand } from "@/components/storefront";
import { products, WD8_SLUG, findProduct, formatPrice } from "@/lib/catalog";
import { storeMeta } from "@/lib/store-meta";

export const Route = createFileRoute("/")({
  head: () =>
    storeMeta(
      "Kyvenor – Vetri puliti senza scala. Gadget smart per la casa",
      "Il robot lavavetri Kyvenor WD8 pulisce finestre e vetrate da solo. Spedizione gratuita e reso in 14 giorni.",
    ),
  component: Index,
});
function Index() {
  const wd8 = findProduct(WD8_SLUG);
  if (!wd8) return null;
  return (
    <main>
      <section className="bg-hero relative overflow-hidden text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase text-accent-foreground">
              Il più scelto · Smart House
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Vetri puliti senza salire su una scala. <span className="text-accent">Mai più.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg opacity-85">
              Il robot lavavetri intelligente che pulisce ogni angolo mentre tu fai altro. Sicuro,
              silenzioso, automatico. Riprenditi il weekend.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="hero">
                <Link to="/prodotti/$slug" params={{ slug: WD8_SLUG }}>
                  Voglio il WD8 – {formatPrice(wd8.priceCents)}
                </Link>
              </Button>
              <span className="text-sm opacity-80">✓ Spedizione gratuita · ✓ Reso 14 giorni</span>
            </div>
            <ul className="mt-8 grid grid-cols-3 gap-3 text-center text-sm">
              {[
                ["3000 Pa", "aspirazione"],
                ["40 min", "batteria anti-caduta"],
                ["4", "modalità"],
              ].map(([value, label]) => (
                <li key={label} className="hero-stat p-3">
                  <b className="block font-display text-xl text-accent">{value}</b>
                  <span className="opacity-75">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={wd8.image}
            alt="Robot lavavetri Kyvenor WD8 su una vetrata"
            className="hero-photo aspect-square w-full object-cover"
            fetchPriority="high"
          />
        </div>
      </section>
      <TrustBand />
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          Perché pulire i vetri a mano nel 2026?
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [
              "⏱️",
              "Ore di tempo libero",
              "Lo attacchi al vetro, premi un tasto e vai a farti un caffè. Fa tutto lui.",
            ],
            [
              "🪜",
              "Zero rischi",
              "Niente scale, niente sporgersi dalla finestra. Il sistema UPS lo tiene attaccato anche senza corrente.",
            ],
            [
              "✨",
              "Risultato da professionista",
              "Doppio spruzzatore e percorsi intelligenti: niente aloni, angoli compresi.",
            ],
          ].map(([icon, title, text]) => (
            <div key={title} className="rounded-2xl border bg-card p-6">
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="shop">
            <Link to="/prodotti/$slug" params={{ slug: WD8_SLUG }}>
              Scopri il WD8 →
            </Link>
          </Button>
        </div>
      </section>
      <section className="bg-muted/50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">Altri gadget per la tua casa smart</h2>
              <p className="mt-1 text-muted-foreground">
                Piccole idee che ti semplificano la giornata
              </p>
            </div>
            <Link to="/prodotti" className="shrink-0 font-semibold text-primary hover:underline">
              Vedi tutti →
            </Link>
          </div>
          <ProductGrid products={products.slice(1)} />
        </div>
      </section>
      <section className="bg-secondary px-4 py-20 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Provalo senza rischi.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Se non ti convince, hai 14 giorni per restituirlo. Spedizione sempre gratuita e garanzia
          legale di 24 mesi.
        </p>
        <Button asChild variant="shop" className="mt-8">
          <Link to="/prodotti">Inizia lo shopping</Link>
        </Button>
      </section>
    </main>
  );
}
