# Replica Kyvenor

- [x] Riprodurre home, catalogo e tutte le schede prodotto.
- [x] Collegare Stripe Checkout alla chiave già salvata e verificare l'esito.
- [x] Accettare spedizioni in Italia e nei principali Paesi europei.
- [x] Verificare prezzi, navigazione, immagini e acquisto su desktop e telefono.

Verificata apertura Stripe Checkout reale senza addebiti; conferma di un pagamento completato non esercitata per evitare un acquisto reale.

# Integrazioni per agenti

- [x] Installare i componenti MCP e WebMCP.
- [x] Preparare strumenti di sola lettura per catalogo, prodotti e condizioni del negozio.
- [ ] Applicare la modalità di accesso scelta dall’utente — in attesa di consenso esplicito; la domanda è stata saltata.
- [ ] Attivare il server MCP e gli strumenti nel browser — dipende dalla scelta dell’accesso.
- [ ] Verificare manifest, ricerca catalogo e navigazione dell’agente — ricerca già testata; manifest e navigazione dopo l’attivazione.

# Pubblicazione Vercel

- [x] Diagnosticare foto e pagamenti su www.kyvenor.com: foto 404 e variabile Stripe assente su Vercel.
- [x] Rendere le foto del catalogo raggiungibili anche da Vercel e verificarle nel browser.
- [x] Accettare nel pagamento anche la chiave salvata come STRIPE_LIVE_API_KEY; entrambe le chiavi sono accettate da Stripe.
- [ ] Aggiungere STRIPE_RESTRICTED_API_KEY (o STRIPE_LIVE_API_KEY) alle variabili ambiente Production di Vercel e pubblicare l’ultima versione — richiede l’accesso Vercel dell’utente; il controllo sul dominio pubblico segnala ancora la variabile assente.
- [ ] Verificare foto e apertura di Stripe Checkout su www.kyvenor.com dopo la ripubblicazione — il controllo attuale trova ancora i vecchi indirizzi relativi delle foto e il pagamento non si apre.
