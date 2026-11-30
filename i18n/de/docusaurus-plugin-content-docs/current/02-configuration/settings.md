---
sidebar_position: 3
title: "Einstellungen und E-Mails"
description: "Übersicht der buchbaren Produkte, Stornierungsrichtlinie, persönliche Daten und die Termin-E-Mails."
---

# Einstellungen und E-Mails

**Temzilo → Einstellungen** bündelt alles, was nicht an die Arbeitszeiten gebunden ist.

![Temzilo → Einstellungen](/img/docs/admin/settings-en.webp)

## Buchbare Produkte

Jedes buchbare Produkt mit seiner Dauer, den Stunden pro Bestellung und der Preisgestaltung (**Festgelegt** oder **Pro Zeitfenster**). **Temzilo-Tab öffnen** führt zu den eigenen Einstellungen des Produkts;
**+ Neues buchbares Produkt** und **Einrichtungsassistenten öffnen** starten den Assistenten. Siehe [Buchbares Produkt](./bookable-product.md).

## Richtlinie

**Stornierungs- und Änderungsrichtlinie** – dein Text wird dem Kunden unter der Zeitauswahl und zusammen mit dem Termin auf der
Bestellseite angezeigt. Lass das Feld leer, wenn nichts angezeigt werden soll. Ein Produkt kann ihn durch einen eigenen Text ersetzen.

## Persönliche Daten

- **Persönliche Angaben aufbewahren für** (Standard 24 Monate, 1 bis 120) – danach werden Name, E-Mail-Adresse und Telefonnummer vergangener Termine
  anonymisiert. Der Termindatensatz (Datum, Dienstleistung, Status) bleibt für Statistiken erhalten.
- **Alle Temzilo-Daten beim Löschen des Plugins löschen** – standardmäßig deaktiviert: Beim Löschen des Plugins bleiben Termine, Arbeitszeiten
  und Einstellungen erhalten. Ist die Option aktiviert, werden sie beim Löschen des Plugins endgültig entfernt. WooCommerce-Bestellungen werden nie angetastet.

Die WordPress-eigenen Werkzeuge zum **Exportieren und Löschen personenbezogener Daten** (Werkzeuge → Personenbezogene Daten exportieren / löschen) umfassen auch Termine und deren
Verlauf.

## E-Mails {#emails}

Termin-E-Mails sind WooCommerce-E-Mails. Du kannst jede einzelne aktivieren oder deaktivieren und ihren Betreff und Text unter **WooCommerce → Einstellungen →
E-Mails** bearbeiten (der Button **WooCommerce-E-Mail-Einstellungen öffnen** bringt dich dorthin).

| E-Mail | Empfänger | Wann |
|---|---|---|
| Buchung bestätigt | Kunde | Einmal pro Bestellung, wenn alle Termine der Bestellung bestätigt sind. |
| Terminerinnerung | Kunde | Vor dem Termin – den Zeitpunkt legst du unter Temzilo → Arbeitszeiten fest (Standard: 24 Stunden vorher). |
| Terminzeit geändert | Kunde | Du hast den Termin verschoben und *Neue Uhrzeit per E-Mail an den Kunden senden* angehakt. |
| Buchung storniert | Kunde | Ein Termin wird storniert oder eine Frist für die Banküberweisung läuft ab. |
| Neue Buchung | Shop | Einmal pro Bestellung, wenn eine Buchung bestätigt wird. |
| Buchungskonflikt | Shop | Eine bezahlte Bestellung konnte ihre Uhrzeit nicht behalten (siehe [Termine](../03-daily-use/appointments.md#conflicts)). Erstatte den Betrag oder lege manuell eine neue Uhrzeit fest. |

Diese E-Mails enthalten eine Kalenderdatei (.ics); die Stornierungs-E-Mail enthält eine Kalenderabsage, sodass der Termin
aus der Kalender-App des Kunden verschwindet.
