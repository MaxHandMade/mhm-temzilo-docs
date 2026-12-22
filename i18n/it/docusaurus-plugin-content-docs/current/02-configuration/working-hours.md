---
sidebar_position: 1
title: "Orari di lavoro e regole di prenotazione"
description: "Orari settimanali, giorni di chiusura e orari extra, e le regole che decidono quali fasce orarie i clienti possono prenotare."
---

# Orari di lavoro e regole di prenotazione

Tutto ciò che trovi in questa pagina si trova in **Temzilo → Orari di lavoro**. Le modifiche hanno effetto sulle nuove prenotazioni non appena fai clic su **Salva
modifiche**; gli appuntamenti esistenti non vengono spostati.

![Temzilo → Orari di lavoro](/img/docs/admin/working-hours-en.webp)

## Programma settimanale

Spunta i giorni in cui lavori e imposta gli orari. Un giorno può avere **più di un intervallo**: fai clic su **+ intervallo** per aggiungerne uno. Lo spazio
tra due intervalli è una pausa (ad esempio la pausa pranzo: 09:00–12:00 e 13:00–18:00). I giorni non spuntati sono chiusi.

I clienti possono scegliere solo fasce orarie che rientrano completamente in un intervallo.

## Giorni di chiusura e orari extra

Usa **Aggiungi chiusura o apertura extra** per una singola data:

- **Chiuso**: una festività, un giorno libero o solo qualche ora.
- **Apertura extra**: aperto in un giorno o in orari in cui normalmente non lavori.

Ogni voce può contenere una breve nota per te. Le voci sono elencate con un link **Elimina**.

## Regole di prenotazione

| Regola | Predefinito | Cosa fa |
|---|---|---|
| Durata dell'appuntamento | 30 minuti | Durata predefinita di un appuntamento. Un prodotto può impostare una propria durata nella sua scheda Temzilo. Un multiplo di 15 minuti, al massimo 480 (8 ore). |
| Prima prenotazione possibile | 24 ore prima | Con quanto anticipo minimo un cliente può prenotare. Con 24, un cliente non può prenotare una fascia oraria che inizia nelle 24 ore successive. |
| Ultima prenotazione possibile | 14 giorni prima | Con quanto anticipo massimo i clienti possono prenotare (da 1 a 62 giorni). |
| Pausa tra gli appuntamenti | 0 minuti | Tempo libero mantenuto dopo ogni appuntamento. Per gli orari consecutivi di un ordine, una sola volta, dopo l'ultimo. |
| Tempo di pagamento per i bonifici bancari | 24 ore | La fascia oraria resta bloccata per questo tempo per un ordine con bonifico bancario. Allo scadere, l'ordine viene annullato e la fascia oraria torna disponibile. |
| Durata del blocco provvisorio per i pagamenti con carta | 45 minuti | La fascia oraria resta bloccata per questo tempo mentre si completa un pagamento con carta (almeno 15). Se il pagamento non arriva, la fascia oraria torna disponibile; l'ordine in sé non viene annullato. Con PayTR, Temzilo usa automaticamente il valore più lungo tra questo e il limite di tempo di PayTR + 15 minuti; con altri fornitori di pagamento con carta, impostalo tu su un valore più lungo del limite di tempo del fornitore. |
| E-mail di promemoria | Attivo, 24 ore prima | Invia al cliente un promemoria prima dell'appuntamento. Una nuova impostazione vale anche per gli appuntamenti già prenotati. |

I prodotti possono sovrascrivere **Prima prenotazione possibile** e **Ultima prenotazione possibile** nella propria scheda Temzilo: vedi
[Prodotto prenotabile](./bookable-product.md).

## Fuso orario

Temzilo mostra e prenota ogni orario nel fuso orario del tuo sito, impostato in **Impostazioni → Generali**. Scegli una **città** (ad esempio
Europe/Istanbul) anziché uno scostamento fisso come UTC+3: una città segue i cambi dell'ora legale, uno scostamento fisso no. La
procedura guidata di configurazione (passo 4) ti avvisa quando viene usato uno scostamento fisso.

Temzilo libera da solo i blocchi provvisori scaduti; non devi configurare nulla per questo.
