# Replica Kyvenor con pagamenti Stripe

## Obiettivo
Ricreare il sito `italian-home-inspiration.lovable.app` con lo stesso aspetto, gli stessi contenuti e le stesse pagine prodotto, collegando i pulsanti di acquisto al conto Stripe dell'utente tramite la chiave riservata già salvata.

## Cosa realizzerò
- Home page Kyvenor con barra spedizione, navigazione, area principale WD8, vantaggi e catalogo in evidenza.
- Catalogo completo con gli 8 prodotti, le immagini e i prezzi originali.
- Schede individuali per tutti i prodotti, con benefici, specifiche e prodotti correlati.
- Pagamento Stripe ospitato da Stripe: prezzo e prodotto verificati sul server, senza accettare importi dal browser.
- Raccolta dell'indirizzo di spedizione, inizialmente limitata all'Italia in attesa della risposta dell'utente.
- Pagine di conferma e annullamento, con verifica server della sessione di pagamento prima di mostrare l'esito positivo.
- Metadati completi e immagini social per home, catalogo e schede prodotto.

## Dettagli tecnici
- Pagine TanStack Start e dati prodotto condivisi in un unico modulo.
- Funzione server per creare Stripe Checkout Session tramite API HTTPS e `STRIPE_RESTRICTED_API_KEY`, letta solo nel gestore server.
- Nessuna nuova dipendenza Node: richieste Stripe con `fetch` e risposte verificate, compatibili con il runtime pubblicato.
- Test sui prezzi in centesimi e sulla validazione degli identificativi prodotto.
- Verifica finale nel browser di home, navigazione, scheda prodotto e avvio del checkout; eventuali limiti della chiave Stripe saranno segnalati senza mostrare mai il suo valore.
