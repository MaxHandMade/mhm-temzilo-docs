---
sidebar_position: 1
title: "Cosa vedono i tuoi clienti"
description: "La selezione della fascia oraria nella pagina di pagamento di WooCommerce, i blocchi provvisori durante il pagamento, la scheda dell'appuntamento e le email."
---

# Cosa vedono i tuoi clienti

Temzilo non aggiunge una propria pagina di prenotazione: il tuo cliente prenota nella **pagina di pagamento di WooCommerce**, nello stesso passaggio in cui paga.

## Scegliere le fasce orarie nella pagina di pagamento

Quando nel carrello c'è un prodotto prenotabile, la pagina di pagamento mostra **Scegli le tue fasce orarie** (oppure **Scegli la tua fascia oraria** quando il prodotto consente
una sola fascia oraria per ordine):

- una **striscia dei giorni** con il numero di fasce orarie libere in ciascun giorno — i giorni di chiusura sono contrassegnati;
- le **fasce orarie libere** del giorno selezionato;
- **La tua selezione**, con il prezzo e un pulsante per rimuovere ciascuna fascia oraria.

Gli orari sono mostrati nel formato orario del tuo sito, impostato in **Impostazioni → Generali** (per esempio *2:00 pm* o *14:00*).

![La selezione della fascia oraria nella pagina di pagamento, ancora nessuna scelta](/img/docs/checkout/picker-empty-en.webp)

I clienti possono scegliere una o più fasce orarie, anche in **giorni diversi**, fino al massimo previsto dal prodotto. Con il prezzo per fascia oraria la quantità
nel carrello segue il numero di fasce orarie scelte — il cliente non modifica la quantità da sé.

![Due ore scelte](/img/docs/checkout/picker-two-hours-en.webp)

Se il cliente preme **Effettua ordine** senza aver scelto una fascia oraria, il selettore mostra **Scegli un giorno e una fascia oraria per la tua prenotazione.**,
scorre fino a essere visibile e riceve il focus.

![Il messaggio quando non è stata scelta alcuna fascia oraria](/img/docs/checkout/picker-error-en.webp)

### Posti rimasti {#seats}

Quando il prodotto ha una [capacità](../02-configuration/bookable-product.md#capacity) superiore a un posto, ogni fascia oraria mostra quanti
posti sono ancora liberi, ad esempio **2 posti rimasti**. Una fascia oraria con tutti i posti occupati non viene più proposta. Con la capacità
predefinita di uno, il selettore appare come descritto sopra.

![Una fascia oraria con 2 posti rimasti accanto a fasce orarie con 3 posti rimasti](/img/docs/checkout/picker-seats-en.webp)

### Quando una fascia oraria viene occupata nel frattempo

Due clienti possono vedere la stessa fascia oraria libera (o l'ultimo posto libero di una fascia oraria). Il primo che effettua l'ordine se la aggiudica; il
secondo vede che una delle sue fasce orarie è appena stata occupata, le fasce orarie libere vengono aggiornate e **i suoi dati restano compilati**, quindi deve
solo scegliere di nuovo.

### Domande

Se il servizio ha [domande sulla prenotazione](../02-configuration/booking-questions.md), sotto il selettore degli orari compare una sezione chiamata **Qualche domanda**.
Le domande obbligatorie devono avere una risposta prima di poter effettuare l'ordine.

## Mentre il cliente paga {#while-paying}

| Pagamento | Cosa succede alla fascia oraria |
|---|---|
| Carta (ad esempio PayTR) | Bloccata in via provvisoria per la finestra di pagamento con carta (Temzilo → Orari di lavoro, predefinito 45 minuti). Un pagamento non riuscito mantiene il blocco provvisorio, così il cliente può riprovare dalla pagina di pagamento dell'ordine. Gli ordini con carta non vengono mai annullati automaticamente. |
| Bonifico bancario | Bloccata in via provvisoria fino alla scadenza del bonifico (predefinito 24 ore). Se il denaro non arriva, l'ordine viene annullato e la fascia oraria torna disponibile. |
| Pagamento in loco, ordini gratuiti | Confermata subito. |

A un cliente che ha già diversi ordini in attesa di pagamento viene chiesto di completarli prima di prenotare altro.

## Dopo l'ordine

La pagina di conferma dell'ordine e **Il mio account → Ordini** mostrano una **scheda dell'appuntamento** per ogni fascia oraria prenotata, con data, ora,
fuso orario, servizio e relativo stato (ad esempio *In attesa di pagamento, la tua fascia oraria è bloccata in via provvisoria*). Gli appuntamenti confermati offrono un
**file di calendario (.ics)** e un link a **Google Calendar**.

![Le schede degli appuntamenti nella pagina di conferma dell'ordine](/img/docs/checkout/order-received-en.webp)

Se consenti le [modifiche del cliente](../02-configuration/customer-changes.md), la scheda offre anche **Cambia orario** e **Annulla appuntamento** fino alla scadenza; gli ospiti premono prima **Inviami un link**.

Il cliente riceve anche delle email: prenotazione confermata, un promemoria prima dell'appuntamento, fascia oraria modificata e prenotazione annullata — vedi
[Impostazioni ed email](../02-configuration/settings.md#emails).
