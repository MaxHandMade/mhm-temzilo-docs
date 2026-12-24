---
sidebar_position: 2
title: "Prodotto prenotabile"
description: "Rendi prenotabile un prodotto WooCommerce e impostane la durata, le fasce orarie per ordine, la capacità, i prezzi, gli orari di lavoro e la finestra di prenotazione."
---

# Prodotto prenotabile

Qualsiasi prodotto WooCommerce **semplice** o **variabile** può essere venduto come appuntamento. La procedura guidata di configurazione ne crea o ne prepara uno per te;
per altri prodotti, o per perfezionarne uno, apri il prodotto e vai su **Dati prodotto → Temzilo**.

![La scheda Temzilo in Dati prodotto](/img/docs/admin/product-tab-en.webp)

## Campi

| Campo | Cosa fa |
|---|---|
| **Prodotto prenotabile** | Attiva la prenotazione per questo prodotto. Il selettore dell'orario compare al pagamento quando il prodotto è nel carrello. |
| **Durata della fascia oraria (minuti)** | Quanto dura un appuntamento. Un multiplo di 15, da 15 a 480 (8 ore). |
| **Fasce orarie minime** / **Fasce orarie massime** | Quante fasce orarie un cliente può prenotare in un ordine, da 1 a 10 (minimo ≤ massimo). Per sessioni di 2–3 ore imposta il massimo a 3 e usa il prezzo *Per fascia oraria*. |
| **Capacità (posti per fascia oraria)** | Quanti clienti possono prenotare la stessa fascia oraria, da 1 a 50. Vuoto significa 1. Vedi [Capacità](#capacity). |
| **Prezzi** | **Per fascia oraria** — il prezzo del prodotto è per una fascia oraria; la quantità nel carrello segue il numero di fasce orarie scelte. **Fisso (fascia oraria singola)** — un unico prezzo per un appuntamento. |
| **Località** | Facoltativo. Mostrato con l'appuntamento (ad esempio un indirizzo o "Online"). |
| **Prenotazione più vicina (ore di anticipo)** | Facoltativo. Lascia vuoto per usare la regola generale in Temzilo → Orari di lavoro. |
| **Prenotazione più lontana (giorni di anticipo)** | Facoltativo, da 1 a 62. Lascia vuoto per usare la regola generale. |
| **Politica di annullamento e modifica** | Facoltativo. Lascia vuoto per usare la politica generale da Temzilo → Impostazioni. |
| **Orari di lavoro** | **Orari di lavoro generali** (predefinito) oppure **Orari specifici per questo servizio**. Vedi [Servizi con orari specifici](./working-hours.md#service-hours). |
| **Modifiche del cliente** | Facoltativo. Consenti o vieta le modifiche online per questo servizio e stabilisci le sue ore limite. Vedi [Modifiche del cliente](./customer-changes.md). |
| **Domande per il cliente** | Facoltativo. Fino a 10 domande brevi al pagamento. Vedi [Domande sulla prenotazione](./booking-questions.md). |

Se un valore non è valido (ad esempio una durata di 50 o 600 minuti), WooCommerce mostra un errore in cima alla pagina del prodotto — per
la durata: *Temzilo: la durata della fascia oraria deve essere un multiplo di 15 minuti (da 15 a 480).* — e nessuno dei campi di Temzilo viene salvato, quindi
il prodotto mantiene le impostazioni precedenti.

## Capacità {#capacity}

Per impostazione predefinita una fascia oraria appartiene a un solo cliente: una volta prenotata, nessun altro può sceglierla. Per una lezione di gruppo, un corso o un
workshop, imposta **Capacità (posti per fascia oraria)** sul numero di clienti che possono prenotare la stessa fascia oraria — fino a 50.

![Il campo della capacità nella scheda Temzilo, impostato su 3](/img/docs/admin/product-capacity-en.webp)

Con più di un posto:

- il selettore dell'orario al pagamento mostra quanti posti restano sotto ogni fascia oraria (ad esempio **2 posti rimasti**). Una fascia oraria i cui posti
  sono tutti occupati non viene più proposta. Vedi [Cosa vedono i tuoi clienti](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Appuntamenti** mostra una colonna **Prenotati** con i posti prenotati e totali di ogni fascia oraria (ad esempio **1 / 3**). Vedi
  [Gestire gli appuntamenti](../03-daily-use/appointments.md#seats).

**Modificare la capacità in seguito:**

- **Ridurla non annulla mai le prenotazioni esistenti.** Se una fascia oraria futura ha già più prenotazioni della nuova capacità, un avviso
  nella pagina del prodotto te lo segnala dopo il salvataggio: le prenotazioni esistenti vengono mantenute e quella fascia oraria non accetta nuove prenotazioni finché non si liberano
  dei posti.
- **Aumentarla si applica alle fasce orarie che non hanno ancora prenotazioni.** Una fascia oraria che ha già delle prenotazioni mantiene il numero di posti con cui è stata
  prenotata.

Una capacità al di fuori dell'intervallo da 1 a 50 (o non intera) non viene salvata: WooCommerce mostra *Temzilo: la capacità deve essere un numero intero
da 1 a 50.* e nessuno dei campi di Temzilo viene salvato.

## Prezzo

Il prezzo è il normale prezzo WooCommerce del prodotto. Con il prezzo **Per fascia oraria** è il prezzo di una fascia oraria: un cliente che prenota
tre fasce orarie paga tre volte il prezzo. È consentito un prezzo pari a 0 (ad esempio una prima consulenza gratuita).

## Tutti i prodotti prenotabili a colpo d'occhio

**Temzilo → Impostazioni → Prodotti prenotabili** elenca ogni prodotto prenotabile con la sua durata, le ore per ordine e i prezzi, e rimanda
alla scheda Temzilo di ciascun prodotto.
