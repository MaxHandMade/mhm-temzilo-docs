---
sidebar_position: 6
title: "Coupon, imposte e fatture"
description: "Come funzionano i coupon di WooCommerce con gli appuntamenti e cosa succede quando rimborsi un ordine."
---

# Coupon, imposte e fatture

Temzilo vende l'orario come un normale prodotto WooCommerce, quindi prezzi, coupon e rimborsi sono di WooCommerce. Questa pagina elenca cosa è stato verificato e come si comporta.

## Coupon

| Coupon | Cosa succede |
|---|---|
| **Sconto percentuale** (carrello) | Applicato al prezzo degli orari scelti. Con un prezzo di 100 per orario, tre orari e un coupon del 20 %, il totale è 3 × 100 × 0,8 = 240. I tre orari vengono tenuti come al solito. |
| **Sconto fisso sul prodotto** | WooCommerce lo moltiplica per la quantità. Con il prezzo *Per fascia oraria*, la quantità è il numero di orari scelti, quindi lo sconto si applica **una volta per orario, non una volta per ordine**: 10 di sconto con tre orari fanno 30 di sconto (totale 270 con un prezzo di 100). |
| **Sconto del 100 %** | L'ordine è gratuito e l'appuntamento viene **confermato subito**. |

Se il cliente aggiunge o toglie un orario mentre nel carrello c'è un coupon, lo sconto viene ricalcolato e l'orario tenuto prima viene rilasciato.

## Imposte e fatture

Temzilo non calcola le imposte e non emette fatture: prezzo, imposta e fattura vengono da WooCommerce e dal plugin di fatturazione che usi. Fai una prenotazione di prova e controlla la fattura prodotta dal tuo plugin prima di iniziare a vendere.

## Rimborsi {#refunds}

Quando **rimborsi per intero** un ordine in WooCommerce, l'appuntamento viene annullato, l'orario torna libero e il cliente riceve un'unica e-mail di annullamento per l'ordine. L'annullamento del cliente stesso non rimborsa né modifica mai l'ordine, vedi
[Modifiche del cliente](./customer-changes.md#cancelling-does-not-touch-the-order).
