import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { CircleCheck, Clock3, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { verifyCheckout } from "@/lib/checkout.functions";
import { sessionInput } from "@/lib/checkout-data";
import { storeMeta } from "@/lib/store-meta";
function paymentQuery(sessionId: string) {
  return queryOptions({
    queryKey: ["payment-status", sessionId],
    queryFn: () => verifyCheckout({ data: { sessionId } }),
    staleTime: 0,
    retry: false,
  });
}
export const Route = createFileRoute("/pagamento/conferma")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string } => {
    const parsed = sessionInput.safeParse({ sessionId: search["session_id"] });
    return parsed.success ? { session_id: parsed.data.sessionId } : {};
  },
  loaderDeps: ({ search }) => ({ sessionId: search.session_id }),
  loader: ({ deps, context }) =>
    deps.sessionId ? context.queryClient.ensureQueryData(paymentQuery(deps.sessionId)) : undefined,
  head: () =>
    storeMeta("Conferma pagamento – Kyvenor", "Verifica l'esito del tuo pagamento sicuro Kyvenor."),
  component: Confirmation,
});
function Confirmation() {
  const { session_id } = Route.useSearch();
  return session_id ? (
    <VerifiedPayment sessionId={session_id} />
  ) : (
    <PaymentResult status="unavailable" />
  );
}
function VerifiedPayment({ sessionId }: { sessionId: string }) {
  const { data } = useSuspenseQuery(paymentQuery(sessionId));
  return <PaymentResult status={data.status} productName={data.productName} />;
}
function PaymentResult({
  status,
  productName,
}: {
  status: "paid" | "pending" | "unavailable";
  productName?: string | null;
}) {
  const Icon = status === "paid" ? CircleCheck : status === "pending" ? Clock3 : CircleAlert;
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <Icon className="mx-auto size-14 text-primary" />
      <h1 className="mt-6 text-3xl font-bold">
        {status === "paid"
          ? "Grazie per il tuo acquisto!"
          : status === "pending"
            ? "Pagamento in attesa"
            : "Pagamento da verificare"}
      </h1>
      <p className="mt-4 text-muted-foreground">
        {status === "paid"
          ? `Il pagamento per ${productName ?? "il tuo prodotto"} è confermato. La spedizione è gratuita in 7-12 giorni lavorativi.`
          : status === "pending"
            ? "Il pagamento non risulta ancora completato. Attendi la conferma prima di effettuare un nuovo acquisto."
            : "Non possiamo confermare il pagamento da questa pagina. Controlla la conferma Stripe prima di riprovare."}
      </p>
      <Button asChild variant="shop" className="mt-8">
        <Link to="/prodotti">Continua lo shopping</Link>
      </Button>
    </main>
  );
}
