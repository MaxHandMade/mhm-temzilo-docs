---
sidebar_position: 2
title: "Procedura guidata di configurazione"
description: "I cinque passaggi della procedura guidata di configurazione di Temzilo e cosa salva ciascuno."
---

# Procedura guidata di configurazione

La procedura guidata si apre subito dopo l'attivazione di Temzilo. Richiede circa tre minuti e ogni risposta può essere modificata in seguito. Puoi
uscire in qualsiasi momento con **Completa più tardi**; i tuoi progressi vengono salvati passaggio per passaggio.

![La schermata di benvenuto della procedura guidata](/img/docs/wizard/step-0-en.webp)

## Passaggio 1 — Servizio {#step-1}

Scegli cosa vendi: **Consulenza**, **Lezione / formazione**, **Appuntamento / sessione** o **Un altro servizio**. Temzilo usa la tua
scelta per suggerire durate e testi. Poi scegli quanto dura un appuntamento: 30, 45, 60, 90 o 120 minuti, oppure **Altro…** per qualsiasi multiplo di
15 minuti da 15 a 480 (8 ore).

La durata che scegli qui corrisponde a un'"ora" prenotata dal cliente. I clienti che desiderano sessioni più lunghe possono prenotarne diverse di seguito — lo
consenti nel passaggio 3.

![Passaggio 1: tipo di servizio e durata dell'appuntamento](/img/docs/wizard/step-1-en.webp)

## Passaggio 2 — Orari di lavoro {#step-2}

Parti da uno schema già pronto — **Giorni feriali 9–18**, **Sere 16–22, lun–sab**, **Tutti i giorni 10–20** o **Giorni feriali con pausa
pranzo** — poi modifica i giorni. Il pannello a destra mostra cosa vedranno i tuoi clienti al pagamento e quanti appuntamenti
rientrano in un giorno e in una settimana.

Per continuare deve essere aperto almeno un giorno: un negozio senza orari di apertura non ha nulla da vendere.

Questi sono i tuoi orari di lavoro generali. In seguito un singolo servizio può avere [orari propri](../02-configuration/working-hours.md#service-hours).

![Passaggio 2: orari di lavoro con l'anteprima per il cliente](/img/docs/wizard/step-2-en.webp)

## Passaggio 3 — Prodotto {#step-3}

Decidi cosa acquista il cliente:

- **Crea un nuovo prodotto** — inserisci un nome e il prezzo di un'ora. Temzilo crea un prodotto WooCommerce virtuale e pubblicato.
- **Usa un prodotto esistente** — scegli uno dei tuoi prodotti e imposta il suo prezzo per un'ora. Se il prodotto è una bozza o è privato,
  la procedura guidata ti avvisa che verrà pubblicato.

Il prezzo deve essere un numero valido; 0 è consentito (ad esempio per una prima consulenza gratuita). Altrimenti la procedura guidata mostra **Inserisci un prezzo
valido.**

Se il prodotto che scegli è **già prenotabile**, mantiene la propria durata, il numero minimo di ore (mai superiore al massimo che scegli) e i prezzi — eseguire di nuovo la procedura guidata non
li reimposta (solo rispondendo **Sì** qui sotto un prodotto a prezzo fisso passa a un prezzo orario). Se la sua durata è diversa da quella del passaggio 1, il passaggio mostra **Questo prodotto mantiene la propria durata (… min). Modificala
nella scheda Temzilo del prodotto.**, e l'anteprima per il cliente e il riepilogo del passaggio 5 usano la durata del prodotto.

Poi rispondi a **Un cliente può prenotare più di un’ora alla volta?**

- **No, un’ora** — un appuntamento per ordine, prezzo fisso.
- **Sì** — il prezzo viene moltiplicato per il numero di ore. Imposta **Massimo per ordine** (da 2 a 10); la tabella sottostante mostra il prezzo per
  ciascun numero di ore.

![Passaggio 3: prodotto, prezzo e ore per ordine](/img/docs/wizard/step-3-en.webp)

## Passaggio 4 — Verifica del pagamento {#step-4}

Temzilo verifica tre cose ogni volta che si apre questo passaggio:

- **Fuso orario** — un fuso orario basato su una città (ad esempio Europe/Istanbul) va bene. Uno scostamento UTC fisso (come +03:00) viene contrassegnato con
  **Verifica**, perché non segue i cambi dell'ora legale. Modificalo in **Impostazioni → Generali**.
- **Metodo di pagamento** — in WooCommerce dovrebbe essere abilitato almeno un metodo di pagamento. Se non ce n'è nessuno, la riga mostra **Attivane uno in
  WooCommerce → Impostazioni → Pagamenti.**
- **Blocco Pagamento** — la pagina di pagamento deve usare il blocco Pagamento. In caso contrario, il pulsante **Converti la pagina di pagamento in
  blocchi** apre l'editor della pagina: seleziona il blocco Pagamento classico e scegli **Trasforma in blocchi**.

Ogni riga che richiede attenzione ha un link **Come correggere** alla risposta corrispondente nelle [FAQ](../05-faq/faq.md) (si apre in una nuova
scheda). Gli elementi contrassegnati con **Verifica** non ti bloccano; puoi continuare o scegliere **Lo farò più tardi**.

![Passaggio 4: la verifica del pagamento](/img/docs/wizard/step-4-en.webp)

## Passaggio 5 — Fatto {#step-5}

Un riepilogo del tuo servizio, degli orari di lavoro, del prodotto e della pagina di pagamento. **Cambia** ti riporta a quel passaggio (la riga del pagamento lo
mostra solo quando qualcosa richiede attenzione). Prima del tuo
primo cliente, usa **Prova una prenotazione** (apre la pagina del prodotto in una nuova scheda) per prenotare tu stesso un appuntamento di prova: verifica che la fascia oraria
si chiuda e che arrivino le email.

In fondo, **Guida alla prima configurazione** apre questa pagina in una nuova scheda.

![Passaggio 5: riepilogo](/img/docs/wizard/step-5-en.webp)

## La checklist di configurazione

Finché i tre elementi obbligatori — orari di lavoro, pagina di pagamento e un prodotto prenotabile — non sono completati, **Temzilo → Appuntamenti**
mostra una checklist sopra l'elenco. Scompare da sola una volta completata la configurazione, oppure puoi nasconderla.

Gli orari di lavoro risultano completati anche quando gli orari generali sono vuoti ma un prodotto prenotabile pubblicato ha orari specifici. La voce indica allora **Impostati per servizio**.

![La checklist di configurazione nella pagina Appuntamenti](/img/docs/checklist/checklist-en.webp)

## Eseguire di nuovo la procedura guidata

Vai su **Temzilo → Impostazioni** e fai clic su **Apri la procedura guidata di configurazione**. Si avvia con le tue impostazioni attuali e con il tuo
prodotto prenotabile esistente selezionato. Un prodotto prenotabile esistente mantiene la propria durata, il numero minimo di ore e i prezzi (vedi
il [passaggio 3](#step-3)).
