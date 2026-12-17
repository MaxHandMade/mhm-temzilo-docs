---
sidebar_position: 1
title: "Was deine Kunden sehen"
description: "Die Zeitauswahl auf der WooCommerce-Kasse, Vormerkungen während der Zahlung, die Terminkarte und E-Mails."
---

# Was deine Kunden sehen

Temzilo fügt keine eigene Buchungsseite hinzu: Dein Kunde bucht auf der **WooCommerce-Kassenseite**, im selben Schritt wie die Zahlung.

## Zeiten an der Kasse auswählen

Wenn sich ein buchbares Produkt im Warenkorb befindet, zeigt die Kasse **Wähle deine Zeiten** (oder **Wähle deine Zeit**, wenn das Produkt
nur eine Zeit pro Bestellung zulässt):

- eine **Tagesleiste**, die anzeigt, wie viele Zeiten an jedem Tag frei sind – geschlossene Tage sind markiert;
- die **freien Zeiten** des ausgewählten Tages;
- **Deine Auswahl** mit dem Preis und einem Button, um jede Zeit wieder zu entfernen.

Die Uhrzeiten erscheinen im Zeitformat deiner Website, eingestellt unter **Einstellungen → Allgemein** (zum Beispiel *2:00 pm* oder *14:00*).

![Die Zeitauswahl an der Kasse, noch nichts ausgewählt](/img/docs/checkout/picker-empty-en.webp)

Kunden können eine oder mehrere Zeiten auswählen, auch an **verschiedenen Tagen**, bis zum Maximum des Produkts. Bei Preisen pro Zeitfenster richtet sich die
Menge im Warenkorb nach der Anzahl der ausgewählten Zeiten – der Kunde ändert die Menge nicht selbst.

![Zwei Stunden ausgewählt](/img/docs/checkout/picker-two-hours-en.webp)

Wenn der Kunde auf **Zahlungspflichtig bestellen** klickt, ohne eine Zeit auszuwählen, zeigt die Auswahl **Wähle einen Tag und eine Uhrzeit für deine Buchung.** an,
scrollt in den sichtbaren Bereich und erhält den Fokus.

![Die Meldung, wenn keine Zeit ausgewählt ist](/img/docs/checkout/picker-error-en.webp)

### Freie Plätze {#seats}

Wenn das Produkt eine [Kapazität](../02-configuration/bookable-product.md#capacity) von mehr als einem Platz hat, zeigt jede Zeit an, wie
viele Plätze noch frei sind, zum Beispiel **noch 2 Plätze frei**. Eine Zeit, deren Plätze alle belegt sind, wird nicht mehr angeboten. Mit der Standard-
Kapazität von eins sieht die Auswahl so aus wie oben beschrieben.

![Eine Zeit mit noch 2 freien Plätzen neben Zeiten mit noch 3 freien Plätzen](/img/docs/checkout/picker-seats-en.webp)

### Wenn eine Zeit zwischenzeitlich vergeben wird

Zwei Kunden können dieselbe freie Zeit (oder den letzten freien Platz einer Zeit) sehen. Wer zuerst bestellt, erhält sie; der
zweite sieht, dass eine seiner Zeiten gerade vergeben wurde, die freien Zeiten werden aktualisiert und **seine Angaben bleiben ausgefüllt**, sodass er
nur neu auswählen muss.

### Fragen

Hat die Dienstleistung [Buchungsfragen](../02-configuration/booking-questions.md), erscheint unter der Uhrzeitauswahl ein Abschnitt namens **Ein paar Fragen**.
Erforderliche Fragen müssen beantwortet sein, bevor die Bestellung aufgegeben werden kann.

### Fragen

Hat die Dienstleistung [Buchungsfragen](../02-configuration/booking-questions.md), erscheint unter der Uhrzeitauswahl ein Abschnitt namens **Ein paar Fragen**.
Erforderliche Fragen müssen beantwortet sein, bevor die Bestellung aufgegeben werden kann.

## Während der Kunde bezahlt {#while-paying}

| Zahlung | Was mit der Zeit passiert |
|---|---|
| Karte (zum Beispiel PayTR) | Für das Zeitfenster der Kartenzahlung vorgemerkt (Temzilo → Arbeitszeiten, standardmäßig 45 Minuten). Eine fehlgeschlagene Zahlung behält die Vormerkung bei, sodass der Kunde es über die Zahlungsseite der Bestellung erneut versuchen kann. Kartenbestellungen werden nie automatisch storniert. |
| Banküberweisung | Bis zur Überweisungsfrist vorgemerkt (standardmäßig 24 Stunden). Wenn das Geld nicht eingeht, wird die Bestellung storniert und die Zeit wird wieder frei. |
| Zahlung vor Ort, kostenlose Bestellungen | Sofort bestätigt. |

Ein Kunde, der bereits mehrere Bestellungen mit ausstehender Zahlung hat, wird gebeten, diese abzuschließen, bevor er weitere bucht.

## Nach der Bestellung

Die Bestellbestätigungsseite und **Mein Konto → Bestellungen** zeigen für jede gebuchte Zeit eine **Terminkarte** mit Datum, Uhrzeit,
Zeitzone, Dienstleistung und ihrem Status (zum Beispiel *Zahlung ausstehend, dein Zeitfenster ist vorgemerkt*). Bestätigte Termine bieten eine
**Kalenderdatei (.ics)** und einen **Google Kalender**-Link.

![Die Terminkarten auf der Bestellbestätigungsseite](/img/docs/checkout/order-received-en.webp)

Wenn du [Änderungen durch Kunden](../02-configuration/customer-changes.md) erlaubst, bietet die Karte bis zur Frist auch **Uhrzeit ändern** und **Termin stornieren** an;
Gäste klicken zuerst auf **Link senden**.

Wenn du [Änderungen durch Kunden](../02-configuration/customer-changes.md) erlaubst, bietet die Karte bis zur Frist auch **Uhrzeit ändern** und **Termin stornieren** an;
Gäste klicken zuerst auf **Link senden**.

Der Kunde erhält außerdem E-Mails: Buchung bestätigt, eine Erinnerung vor dem Termin, Zeit geändert und Buchung storniert – siehe
[Einstellungen und E-Mails](../02-configuration/settings.md#emails).
