---
sidebar_position: 2
title: "Buchbares Produkt"
description: "Mach ein WooCommerce-Produkt buchbar und lege Termindauer, Zeitfenster pro Bestellung, Kapazität, Preisgestaltung, Arbeitszeiten und Buchungszeitraum fest."
---

# Buchbares Produkt

Jedes **einfache** oder **variable** WooCommerce-Produkt kann als Termin verkauft werden. Der Einrichtungsassistent erstellt oder bereitet eines für dich vor;
für weitere Produkte oder zur Feinabstimmung öffnest du das Produkt und gehst zu **Produktdaten → Temzilo**.

![Der Tab „Temzilo“ in den Produktdaten](/img/docs/admin/product-tab-en.webp)

## Felder

| Feld | Funktion |
|---|---|
| **Buchbares Produkt** | Aktiviert die Buchung für dieses Produkt. Die Zeitauswahl erscheint an der Kasse, wenn das Produkt im Warenkorb liegt. |
| **Dauer des Zeitfensters (Minuten)** | Wie lange ein Termin dauert. Ein Vielfaches von 15, von 15 bis 480 (8 Stunden). |
| **Mindestanzahl Zeitfenster** / **Höchstanzahl Zeitfenster** | Wie viele Zeitfenster ein Kunde in einer Bestellung buchen kann, von 1 bis 10 (Minimum ≤ Maximum). Für Sitzungen von 2–3 Stunden setzt du das Maximum auf 3 und verwendest die Preisgestaltung *Pro Zeitfenster*. |
| **Kapazität (Plätze pro Zeitfenster)** | Wie viele Kunden dasselbe Zeitfenster buchen können, von 1 bis 50. Leer bedeutet 1. Siehe [Kapazität](#capacity). |
| **Preisgestaltung** | **Pro Zeitfenster** — der Produktpreis gilt für ein Zeitfenster; die Menge im Warenkorb richtet sich nach der Anzahl der gewählten Zeitfenster. **Festpreis (ein Zeitfenster)** — ein Preis für einen Termin. |
| **Ort** | Optional. Wird zusammen mit dem Termin angezeigt (zum Beispiel eine Adresse oder „Online“). |
| **Früheste Buchung (Stunden im Voraus)** | Optional. Lass das Feld leer, um die allgemeine Regel unter Temzilo → Arbeitszeiten zu verwenden. |
| **Späteste Buchung (Tage im Voraus)** | Optional, 1 bis 62. Lass das Feld leer, um die allgemeine Regel zu verwenden. |
| **Stornierungs- und Änderungsrichtlinie** | Optional. Lass das Feld leer, um die allgemeine Richtlinie aus Temzilo → Einstellungen zu verwenden. |
| **Arbeitszeiten** | **Allgemeine Arbeitszeiten** (Standard) oder **Eigene Zeiten für diese Dienstleistung**. Siehe [Dienstleistungen mit eigenen Zeiten](./working-hours.md#service-hours). |
| **Änderungen durch Kunden** | Optional. Online-Änderungen für diese Dienstleistung erlauben oder verbieten und eigene Fristen festlegen. Siehe [Änderungen durch Kunden](./customer-changes.md). |
| **Fragen an den Kunden** | Optional. Bis zu 10 kurze Fragen an der Kasse. Siehe [Buchungsfragen](./booking-questions.md). |
| **Änderungen durch Kunden** | Optional. Online-Änderungen für diese Dienstleistung erlauben oder verbieten und eigene Fristen festlegen. Siehe [Änderungen durch Kunden](./customer-changes.md). |
| **Fragen an den Kunden** | Optional. Bis zu 10 kurze Fragen an der Kasse. Siehe [Buchungsfragen](./booking-questions.md). |

Ist ein Wert ungültig (zum Beispiel eine Dauer von 50 oder 600 Minuten), zeigt WooCommerce oben auf der Produktseite einen Fehler an — für
die Dauer: *Temzilo: Die Dauer des Zeitfensters muss ein Vielfaches von 15 Minuten sein (15 bis 480).* — und keines der Temzilo-Felder wird gespeichert, sodass
das Produkt seine bisherigen Einstellungen behält.

## Kapazität {#capacity}

Standardmäßig gehört ein Zeitfenster einem einzigen Kunden: Sobald es gebucht ist, kann niemand anderes es mehr wählen. Für eine Gruppenstunde, einen Kurs oder einen
Workshop setzt du **Kapazität (Plätze pro Zeitfenster)** auf die Anzahl der Kunden, die dasselbe Zeitfenster buchen können — bis zu 50.

![Das Kapazitätsfeld im Tab „Temzilo“, auf 3 gesetzt](/img/docs/admin/product-capacity-en.webp)

Bei mehr als einem Platz:

- zeigt die Zeitauswahl an der Kasse unter jedem Zeitfenster an, wie viele Plätze noch frei sind (zum Beispiel **noch 2 Plätze frei**). Ein Zeitfenster, dessen Plätze
  alle belegt sind, wird nicht mehr angeboten. Siehe [Was deine Kunden sehen](../03-daily-use/customer-checkout.md#seats).
- zeigt **Temzilo → Termine** eine Spalte **Gebucht** mit den gebuchten und den insgesamt verfügbaren Plätzen jedes Zeitfensters an (zum Beispiel **1 / 3**). Siehe
  [Termine verwalten](../03-daily-use/appointments.md#seats).

**Kapazität nachträglich ändern:**

- **Eine Verringerung storniert niemals bestehende Buchungen.** Hat ein bevorstehendes Zeitfenster bereits mehr Buchungen als die neue Kapazität, weist dich nach dem Speichern eine Warnung
  auf der Produktseite darauf hin: Die bestehenden Buchungen bleiben erhalten, und dieses Zeitfenster nimmt keine neuen Buchungen an, bis wieder Plätze
  frei werden.
- **Eine Erhöhung gilt für Zeitfenster, die noch keine Buchungen haben.** Ein Zeitfenster, das bereits Buchungen hat, behält die Anzahl an Plätzen, mit der es
  gebucht wurde.

Eine Kapazität außerhalb von 1 bis 50 (oder keine ganze Zahl) wird nicht gespeichert: WooCommerce zeigt *Temzilo: Die Kapazität muss eine ganze Zahl
von 1 bis 50 sein.* an, und keines der Temzilo-Felder wird gespeichert.

## Preis

Der Preis ist der normale WooCommerce-Preis des Produkts. Bei der Preisgestaltung **Pro Zeitfenster** ist es der Preis für ein Zeitfenster: Ein Kunde, der
drei Zeitfenster bucht, zahlt den dreifachen Preis. Ein Preis von 0 ist erlaubt (zum Beispiel für ein kostenloses Erstgespräch).

## Alle buchbaren Produkte auf einen Blick

**Temzilo → Einstellungen → Buchbare Produkte** listet jedes buchbare Produkt mit seiner Dauer, den Stunden pro Bestellung und der Preisgestaltung auf und verlinkt
zum Temzilo-Tab des jeweiligen Produkts.
