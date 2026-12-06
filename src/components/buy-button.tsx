import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createCheckout } from "@/lib/checkout.functions";
import { formatPrice, type Product } from "@/lib/catalog";

export function BuyButton({ product }: { product: Product }) {
  const checkout = useServerFn(createCheckout);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function buy() {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const result = await checkout({
        data: { slug: product.slug, requestId: crypto.randomUUID() },
      });
      if (result.url) {
        window.location.assign(result.url);
        return;
      }
      setError(result.error ?? "Il pagamento non è disponibile. Riprova.");
    } catch {
      setError("Il pagamento non è disponibile. Riprova tra poco.");
    }
    setPending(false);
  }
  return (
    <div>
      <Button variant="shop" className="w-full" disabled={pending} onClick={buy}>
        {pending ? (
          <>
            <LoaderCircle className="animate-spin" /> Apertura pagamento…
          </>
        ) : (
          <>Acquista ora – {formatPrice(product.priceCents)}</>
        )}
      </Button>
      {error && (
        <p className="mt-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
