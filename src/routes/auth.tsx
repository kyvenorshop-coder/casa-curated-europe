import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { LoaderCircle, LogOut, ShieldCheck } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { storeMeta } from "@/lib/store-meta";

export const Route = createFileRoute("/auth")({
  head: () => storeMeta("Accedi o registrati – Kyvenor", "Crea il tuo account Kyvenor o accedi in sicurezza con email, Google o Lovable."),
  component: AuthPage,
});

export function AuthPage() {
  const { user, loading, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  function changeMode(next: typeof mode) { setMode(next); setError(""); setMessage(""); setPassword(""); }
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        setMessage("Se esiste un account con questa email, riceverai un link per reimpostare la password.");
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (error) throw error;
        setMessage("Controlla la tua email e conferma il tuo account prima di accedere.");
        setPassword("");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true); setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
    } catch (err) { setError(authError(err)); } finally { setBusy(false); }
  }
  return <main className="mx-auto min-h-[65vh] max-w-md px-4 py-14 sm:py-20">
    <ShieldCheck className="mb-5 size-9 text-primary" aria-hidden="true" />
    <p className="brand mb-2 text-sm font-bold text-primary">KYVENOR</p>
    <h1 className="text-3xl font-bold">{user ? "Il tuo account" : mode === "signup" ? "Crea il tuo account" : mode === "forgot" ? "Password dimenticata?" : "Bentornato"}</h1>
    {loading ? <p role="status" className="mt-6 text-muted-foreground">Caricamento…</p> : user ? <div className="mt-6 space-y-6">
      <p className="break-all text-muted-foreground">{user.email}</p>
      <Button asChild className="w-full"><Link to="/prodotti">Continua lo shopping</Link></Button>
      <Button variant="outline" disabled={busy} className="w-full" onClick={async () => { setBusy(true); setError(""); try { await signOut(); } catch (err) { setError(authError(err)); } finally { setBusy(false); } }}><LogOut /> Esci</Button>
    </div> : <>
      {mode !== "forgot" && <div className="mt-6 grid grid-cols-2 gap-2 border-b pb-4">
        <Button variant={mode === "signin" ? "secondary" : "ghost"} onClick={() => changeMode("signin")} disabled={busy}>Accedi</Button>
        <Button variant={mode === "signup" ? "secondary" : "ghost"} onClick={() => changeMode("signup")} disabled={busy}>Registrati</Button>
      </div>}
      <form className="mt-6 space-y-5" onSubmit={submit}>
        <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={busy} /></div>
        {mode !== "forgot" && <div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={mode === "signup" ? 8 : undefined} required value={password} onChange={e => setPassword(e.target.value)} disabled={busy} />{mode === "signup" && <p className="text-xs text-muted-foreground">Almeno 8 caratteri</p>}</div>}
        <Button className="w-full" type="submit" disabled={busy}>{busy && <LoaderCircle className="animate-spin" />}{mode === "signup" ? "Crea account" : mode === "forgot" ? "Invia link di recupero" : "Accedi con email"}</Button>
      </form>
      <Button variant="link" className="mt-2 px-0" disabled={busy} onClick={() => changeMode(mode === "forgot" ? "signin" : "forgot")}>{mode === "forgot" ? "Torna ad accedere" : "Password dimenticata?"}</Button>
      {mode !== "forgot" && <div className="mt-6 space-y-3 border-t pt-6">
        <Button variant="outline" className="google-sign-in h-10 w-full gap-2.5 px-3" disabled={busy} onClick={() => { void social("google"); }}><GoogleMark />Continua con Google</Button>
        <Button variant="outline" className="h-10 w-full" disabled={busy} onClick={() => { void social("lovable"); }}><LovableMark />Continua con Lovable</Button>
      </div>}
    </>}
    {error && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
    {message && <p role="status" className="mt-4 text-sm text-primary">{message}</p>}
  </main>;
}

function authError(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  if (/invalid login/i.test(message)) return "Email o password non corretti.";
  if (/email not confirmed/i.test(message)) return "Conferma prima il tuo account dal link ricevuto via email.";
  if (/rate limit|too many/i.test(message)) return "Troppi tentativi. Attendi qualche minuto e riprova.";
  if (/password/i.test(message)) return "Scegli una password più sicura, con almeno 8 caratteri.";
  return "Non è stato possibile completare la richiesta. Riprova tra poco.";
}
function GoogleMark() {
  return <svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}
