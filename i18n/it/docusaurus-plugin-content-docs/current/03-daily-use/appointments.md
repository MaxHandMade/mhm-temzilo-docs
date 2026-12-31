---
sidebar_position: 2
title: "Gestire gli appuntamenti"
description: "L'elenco degli appuntamenti, il dettaglio dell'appuntamento, l'aggiunta manuale di appuntamenti, il cambio di orario, l'annullamento e l'esportazione."
---

# Gestire gli appuntamenti

## L'elenco degli appuntamenti

**Temzilo → Appuntamenti** si apre con quattro contatori — **Oggi**, **Questa settimana**, **In attesa di bonifico** e **Pagamento in sede** — e
l'elenco suddiviso in quattro schede: **Oggi**, **Prossimi**, **Passati** e **Annullato**.

![Temzilo → Appuntamenti](/img/docs/admin/appointments-en.webp)

Ogni riga mostra data e ora, il cliente e il telefono, il servizio, lo stato dell'appuntamento, lo stato del pagamento e l'ordine.
Dalla riga puoi **Apri**re l'appuntamento, usare **Cambia orario** oppure **Annulla**. Tutti gli orari sono nel fuso orario del tuo sito (indicato sotto
l'elenco).

### Posti prenotati {#seats}

Per i prodotti con una [capacità](../02-configuration/bookable-product.md#capacity) superiore a un posto, l'elenco mostra una colonna
**Prenotati**: i posti prenotati e quelli totali di quella fascia oraria, ad esempio **1 / 3**. La colonna compare non appena un appuntamento
in elenco appartiene a una fascia oraria con più di un posto; con capacità pari a uno ovunque, l'elenco appare come sopra. Ogni cliente che prenota un posto
ha una propria riga di appuntamento.

![La colonna Prenotati nell'elenco degli appuntamenti](/img/docs/admin/appointments-capacity-en.webp)

### Stati

- **Bloccato provvisoriamente** — il cliente sta pagando; la fascia oraria (o il suo posto) viene tenuta per lui.
- **Confermato** — prenotato.
- **Completato** / **Non presentato** — impostati da te dopo l'appuntamento.
- **Annullato**.
- **Scaduto** — il pagamento non è arrivato entro la durata del blocco provvisorio; la fascia oraria è tornata disponibile.
- **Conflitto** — è arrivato un pagamento in ritardo, ma la fascia oraria era già occupata (vedi [sotto](#conflicts)).

## Il dettaglio dell'appuntamento

Fai clic su **Apri** per vedere il cliente, il servizio, il luogo, l'ordine, il numero di modifiche utilizzate e la **Cronologia** completa
dell'appuntamento.

![Il dettaglio di un appuntamento](/img/docs/admin/appointment-detail-en.webp)

Da qui puoi:

- **Cambia orario** — scegliere un nuovo giorno e orario. Prima viene bloccata la nuova fascia oraria, poi viene liberata quella vecchia, così nessuno può occuparla
  nel frattempo. Seleziona **Invia il nuovo orario al cliente via email** per inviare l'email *Orario della prenotazione modificato* e **Conta come modifica**
  quando è stato il cliente a richiederla: consuma una delle sue modifiche online.
- **Segna come completato** o **Segna come non presentato** dopo l'appuntamento.
- **Annulla appuntamento…** — la fascia oraria torna disponibile (un appuntamento in *Conflitto* non ha mai bloccato una fascia oraria, quindi non si libera nulla).
- Per un ordine con bonifico bancario in attesa di pagamento, **prolungare il periodo di pagamento**.
- **Risposte del cliente** alle tue [domande sulla prenotazione](../02-configuration/booking-questions.md), se il servizio ne ha.

Quando un cliente sposta o annulla il proprio appuntamento (vedi [Modifiche del cliente](../02-configuration/customer-changes.md)), la cronologia dice *dal cliente* e ricevi un'e-mail. L'annullamento del cliente non cambia l'ordine WooCommerce.

Dopo un annullamento, la nota dell'ordine dice a che punto è il pagamento: il cliente ha pagato, avrebbe pagato sul posto o non ha pagato nulla. Se ha annullato il cliente, l'e-mail al negozio dice la stessa cosa. Per un appuntamento pagato indicano anche la sua quota nell'ordine (dopo gli sconti, tasse incluse) quando si può calcolare, e la pagina dell'appuntamento mostra il testo con il link **Apri l'ordine** finché non rimborsi. Temzilo non muove mai denaro: usa il pulsante di rimborso dell'ordine WooCommerce. Rimborsare l'intero ordine annulla tutti i suoi appuntamenti.

## Aggiungere un appuntamento manualmente

Per le prenotazioni telefoniche o di persona, fai clic su **+ Aggiungi appuntamento**, scegli il servizio e una fascia oraria libera e inserisci il nome del cliente
(obbligatorio), il telefono e l'email.
L'appuntamento viene creato senza un ordine WooCommerce e contrassegnato come **Manuale**.

## Esportazione

**Esporta CSV** scarica l'elenco. Il file si apre correttamente in Excel con impostazioni turche (UTF-8, separatore `;`) e le celle sono
protette dalle formule dei fogli di calcolo.

Le risposte alle domande sulla prenotazione compaiono nel file CSV, nella colonna **Risposte**.

## Importare da un file CSV {#import}

Arrivi da un altro programma di prenotazione o da un foglio di calcolo? Fai clic su **Importa CSV**, accanto a **Esporta CSV**, e porta i tuoi prossimi appuntamenti in tre passaggi.

1. **File e colonne.** Scegli un file CSV (al massimo 2 MB e 2.000 righe, con i nomi delle colonne nella prima riga). Se hai un file Excel, salvalo prima come CSV. Il file deve contenere data, ora di inizio, servizio e nome del cliente; telefono, email, ora di fine e stato sono facoltativi. Controlla che cosa contiene ogni colonna, a quale dei tuoi servizi corrisponde ogni nome del file e cosa fare con gli stati che Temzilo non conosce.
2. **Controllo.** Non viene ancora aggiunto nulla. Vedi quante righe verranno aggiunte e, per le altre, il motivo: fuori dagli orari di lavoro, fascia oraria occupata, data non leggibile e così via.
3. **Risultato.** Scarica le righe non aggiunte, correggi quelle che ti servono e importa quel file. Gli appuntamenti già nel calendario non vengono aggiunti due volte.

Buono a sapersi:

- Vengono aggiunti solo gli appuntamenti futuri; quelli passati vengono ignorati.
- Non vengono inviate email di conferma. Una casella nel secondo passaggio decide se i clienti ricevono il promemoria e le email sulle modifiche successive.
- I clienti arrivano solo con il loro appuntamento: non vengono creati account né un elenco clienti.
- Il file viene letto nel tuo browser e non viene conservato sul server.

**Annulla l'importazione** elimina gli appuntamenti aggiunti e libera le loro fasce orarie. Gli appuntamenti modificati nel frattempo o già iniziati restano. L'ultima importazione può essere annullata per 30 giorni da chi l'ha fatta.

## Pagamenti in ritardo e conflitti {#conflicts}

A volte un pagamento arriva dopo la scadenza del relativo blocco provvisorio. Se la fascia oraria è ancora libera, Temzilo la prenota di nuovo. Se nel frattempo qualcun altro
l'ha occupata, l'appuntamento viene contrassegnato come conflitto e il negozio riceve l'email **Conflitto di prenotazione**: rimborsa l'ordine oppure imposta
manualmente un nuovo orario.

Lo stesso accade quando un ordine rimborsato per intero torna attivo: il suo orario non viene prenotato di nuovo da solo. Se il cliente ha pagato di nuovo, imposta un orario; altrimenti annulla l'appuntamento. Dopo un rimborso parziale, Temzilo ti chiede di decidere solo quando non è chiaro quali orari mantiene il cliente.
