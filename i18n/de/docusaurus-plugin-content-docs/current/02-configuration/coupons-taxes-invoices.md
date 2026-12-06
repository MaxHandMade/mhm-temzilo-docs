---
sidebar_position: 6
title: "Gutscheine, Steuern und Rechnungen"
description: "Wie WooCommerce-Gutscheine mit Terminen funktionieren und was passiert, wenn du eine Bestellung erstattest."
---

# Gutscheine, Steuern und Rechnungen

Temzilo verkauft die Uhrzeit als normales WooCommerce-Produkt, daher gehören Preise, Gutscheine und Erstattungen zu WooCommerce. Diese Seite listet auf, was geprüft wurde und wie es sich verhält.

## Gutscheine

| Gutschein | Was passiert |
|---|---|
| **Prozentrabatt** (Warenkorb) | Wird auf den Preis der gewählten Uhrzeiten angewendet. Bei einem Preis von 100 pro Uhrzeit, drei Uhrzeiten und einem Gutschein über 20 % ergibt sich 3 × 100 × 0,8 = 240. Die drei Uhrzeiten werden wie gewohnt vorgemerkt. |
| **Fester Produktrabatt** | WooCommerce multipliziert ihn mit der Menge. Bei der Preisart *Pro Zeitfenster* ist die Menge die Zahl der gewählten Uhrzeiten, der Rabatt gilt also **einmal pro Uhrzeit, nicht einmal pro Bestellung**: 10 Rabatt bei drei Uhrzeiten sind 30 Rabatt (Summe 270 bei einem Preis von 100). |
| **100-%-Rabatt** | Die Bestellung ist kostenlos, und der Termin wird **sofort bestätigt**. |

Fügt der Kunde eine Uhrzeit hinzu oder entfernt er eine, während ein Gutschein im Warenkorb liegt, wird der Rabatt neu berechnet, und die zuvor vorgemerkte Uhrzeit wird freigegeben.

## Steuern und Rechnungen

Temzilo berechnet keine Steuern und erstellt keine Rechnungen: Preis, Steuer und Rechnung kommen von WooCommerce und vom Rechnungs-Plugin, das du verwendest. Mache eine Testbuchung und prüfe die Rechnung, die dein Plugin erzeugt, bevor du verkaufst.

## Erstattungen {#refunds}

Wenn du eine Bestellung in WooCommerce **vollständig erstattest**, wird der Termin storniert, die Uhrzeit wird wieder frei, und der Kunde erhält eine einzige Stornierungs-E-Mail für die Bestellung. Die eigene Stornierung eines Kunden erstattet oder ändert die Bestellung nie, siehe
[Änderungen durch Kunden](./customer-changes.md#cancelling-does-not-touch-the-order).
