---
sidebar_position: 3
title: "Impostazioni ed e-mail"
description: "Panoramica dei prodotti prenotabili, politica di annullamento, dati personali ed e-mail degli appuntamenti."
---

# Impostazioni ed e-mail

**Temzilo → Impostazioni** raccoglie ciò che non è legato agli orari di lavoro.

![Temzilo → Impostazioni](/img/docs/admin/settings-en.webp)

## Prodotti prenotabili

Ogni prodotto prenotabile con la sua durata, le ore per ordine e il prezzo (**Fisso** o **Per fascia oraria**). **Open Temzilo tab** porta alle impostazioni del prodotto stesso;
**+ Nuovo prodotto prenotabile** e **Apri la procedura guidata di configurazione** avviano la procedura guidata. Vedi [Prodotto prenotabile](./bookable-product.md).

## Politica

**Politica di annullamento e modifica**: il tuo testo viene mostrato al cliente sotto il selettore dell'orario e insieme all'appuntamento nella
pagina dell'ordine. Lascialo vuoto per non mostrare nulla. Un prodotto può sostituirlo con un proprio testo.

## Modifiche del cliente

Consenti ai clienti di spostare o annullare i propri appuntamenti, con ore limite e un numero di modifiche. Disattivata per impostazione predefinita. Vedi
[Modifiche del cliente](./customer-changes.md).

## Abbonamento al calendario

Vedi gli appuntamenti confermati in Google Calendar, Thunderbird o un'altra app di calendario tramite un indirizzo segreto. Disattivato per impostazione predefinita. Vedi
[Abbonamento al calendario](./calendar-subscription.md).

## Dati personali

- **Conserva i dati personali per** (predefinito 24 mesi, da 1 a 120): trascorso questo periodo, il nome, l'e-mail e il telefono degli appuntamenti passati vengono
  resi anonimi. Il record dell'appuntamento (data, servizio, stato) resta per le statistiche.
- **Elimina tutti i dati di Temzilo quando il plugin viene eliminato**: disattivata per impostazione predefinita, quindi eliminando il plugin vengono conservati appuntamenti, orari di lavoro
  e impostazioni. Se attivata, l'eliminazione del plugin li rimuove definitivamente. Gli ordini WooCommerce non vengono mai toccati.

Gli strumenti di WordPress per l'**esportazione e la cancellazione dei dati personali** (Strumenti → Esporta / Cancella i dati personali) includono gli appuntamenti e la loro
cronologia.

I dati personali comprendono anche le risposte alle [domande sulla prenotazione](./booking-questions.md#privacy), che vengono esportate e cancellate insieme agli appuntamenti e seguono lo stesso periodo di conservazione.
Verifica gli obblighi di conservazione del tuo paese prima di sceglierlo.

Se cancelli i dati di un cliente il cui appuntamento deve ancora svolgersi, lo strumento ti indica l'appuntamento. Resta prenotato e il cliente non riceve altre email al riguardo; annullalo se non deve avere luogo.

## E-mail {#emails}

Le e-mail degli appuntamenti sono e-mail di WooCommerce. Attiva o disattiva ciascuna di esse e modificane oggetto e testo in **WooCommerce → Impostazioni →
E-mail** (il pulsante **Open WooCommerce email settings** ti porta lì).

| E-mail | Inviata a | Quando |
|---|---|---|
| Prenotazione confermata | Cliente | Una volta per ordine, quando tutti gli appuntamenti dell'ordine sono confermati. |
| Promemoria prenotazione | Cliente | Prima dell'appuntamento: imposta l'anticipo in Temzilo → Orari di lavoro (predefinito 24 ore prima). |
| Orario della prenotazione modificato | Cliente | Hai spostato l'appuntamento e selezionato *Email the new time to the customer*. |
| Prenotazione annullata | Cliente | Un appuntamento viene annullato o scade il termine per un bonifico bancario. |
| Nuova prenotazione | Negozio | Una volta per ordine, quando una prenotazione viene confermata. |
| Link per gestire l'appuntamento | Cliente | Un ospite ha premuto **Inviami un link** per modificare o annullare una prenotazione (vedi [Modifiche del cliente](./customer-changes.md)). Lasciala attiva se vuoi che gli ospiti possano farlo. |
| Il cliente ha modificato l'appuntamento | Negozio | Un cliente ha spostato o annullato la propria prenotazione. |
| Conflitto di prenotazione | Negozio | Un ordine pagato non ha potuto mantenere la sua fascia oraria (vedi [Appuntamenti](../03-daily-use/appointments.md#conflicts)). Effettua un rimborso o imposta manualmente un nuovo orario. |

Queste e-mail contengono un file di calendario (.ics); l'e-mail di annullamento contiene un annullamento per il calendario, così l'appuntamento scompare
dall'app di calendario del cliente.
