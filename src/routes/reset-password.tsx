import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { storeMeta } from "@/lib/store-meta";

export const Route = createFileRoute("/reset-password")({ head: () => storeMeta("Reimposta password – Kyvenor", "Scegli una nuova password per il tuo account Kyvenor."), component: ResetPassword });
function ResetPassword() {
  const { recovery, user, loading, signOut } = useAuth();
  const [fromLink, setFromLink] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => { setFromLink(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery"); }, []);
  async function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (password !== confirm) { setError("Le password non coincidono."); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true); setPassword(""); setConfirm("");
    } catch { setError("Il link potrebbe essere scaduto. Richiedi un nuovo link e riprova."); } finally { setBusy(false); }
  }
  return <main className="mx-auto min-h-[65vh] max-w-md px-4 py-16"><h1 className="text-3xl font-bold">Reimposta password</h1>
    {loading ? <p role="status" className="mt-6">Caricamento…</p> : done ? <div className="mt-6 space-y-5"><p role="status">Password aggiornata.</p><Button disabled={busy} onClick={async () => { setBusy(true); try { await signOut(); } catch { setError("Non è stato possibile uscire. Riprova."); } finally { setBusy(false); } }}>Torna ad accedere</Button></div> : (recovery || fromLink) && user ? <form className="mt-8 space-y-5" onSubmit={submit}>
      <div className="space-y-2"><Label htmlFor="new-password">Nuova password</Label><Input id="new-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} disabled={busy} /></div>
      <div className="space-y-2"><Label htmlFor="confirm-password">Conferma password</Label><Input id="confirm-password" type="password" autoComplete="new-password" required minLength={8} value={confirm} onChange={e => setConfirm(e.target.value)} disabled={busy} /></div>
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Salvataggio…" : "Salva password"}</Button>
    </form> : <div className="mt-6 space-y-5"><p className="text-muted-foreground">Apri il link di recupero ricevuto via email. Se il link è scaduto, richiedine uno nuovo.</p><Button asChild variant="outline"><Link to="/auth">Torna ad accedere</Link></Button></div>}
    {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
  </main>;
}
