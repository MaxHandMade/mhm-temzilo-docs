---
sidebar_position: 1
title: "Che cos'è MHM Temzilo?"
description: "Vendi appuntamenti per i tuoi servizi direttamente nel tuo negozio WooCommerce. I clienti scelgono la fascia oraria direttamente nella pagina di pagamento."
---

# Che cos'è MHM Temzilo?

MHM Temzilo trasforma un prodotto WooCommerce in un **servizio prenotabile**: una consulenza, una lezione privata, una seduta di terapia, una
chiamata di coaching, una lezione di gruppo. Il tuo cliente sceglie un giorno e una o più fasce orarie **all'interno della pagina di pagamento di WooCommerce** e
paga l'ordine in un solo passaggio. Mentre il pagamento è in sospeso, la fascia oraria resta bloccata per lui, così una fascia oraria non viene mai prenotata da più
clienti di quanti il prodotto ne consenta: uno per impostazione predefinita, o fino a 50 quando imposti una [capacità](./02-configuration/bookable-product.md#capacity).

![Il selettore delle fasce orarie all'interno della pagina di pagamento di WooCommerce, con due orari scelti](/img/docs/checkout/picker-two-hours-en.webp)

## Come funziona una prenotazione

1. **Il cliente aggiunge il tuo servizio al carrello** e va alla pagina di pagamento.
2. **Nella pagina di pagamento sceglie un giorno e una o più fasce orarie.** Le fasce orarie possono essere in giorni diversi. Con il prezzo per fascia oraria la
   quantità nel carrello segue il numero di fasce orarie scelte.
3. **Effettua l'ordine.** Temzilo applica un blocco provvisorio alle fasce orarie scelte mentre il pagamento viene completato:
   - **Pagamento con carta:** la fascia oraria resta bloccata per la finestra di pagamento con carta (45 minuti per impostazione predefinita).
   - **Bonifico bancario:** la fascia oraria resta bloccata fino alla scadenza del bonifico (24 ore per impostazione predefinita). Se non arriva alcun pagamento, l'ordine viene
     annullato e la fascia oraria torna disponibile.
   - **Pagamento in sede** e ordini gratuiti: l'appuntamento viene confermato subito.
4. **L'appuntamento viene confermato** e il cliente riceve un'email con un file di calendario. Vede inoltre i suoi appuntamenti nella
   pagina dell'ordine e in *Il mio account*.
5. **Lo gestisci in WordPress:** Temzilo → Appuntamenti mostra gli appuntamenti di oggi, quelli futuri, passati e annullati. Puoi
   cambiare la fascia oraria, annullare o aggiungere appuntamenti manualmente.

## A chi è rivolto

A chiunque venda il proprio tempo: consulenti, tutor e insegnanti, cliniche e terapisti, coach. Un negozio può avere diversi prodotti
prenotabili, ognuno con la propria durata, il proprio prezzo, il proprio numero di fasce orarie per ordine e la propria capacità: un cliente per fascia oraria per una
seduta privata, diversi per una lezione di gruppo o un corso.

## Prossimi passi

- [Installa Temzilo](./01-getting-started/installation.md) e verifica i requisiti.
- [Avvia la procedura guidata di configurazione](./01-getting-started/setup-wizard.md): richiede pochi minuti.
