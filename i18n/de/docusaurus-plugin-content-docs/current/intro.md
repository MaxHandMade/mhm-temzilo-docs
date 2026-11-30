---
sidebar_position: 1
title: "Was ist MHM Temzilo?"
description: "Verkaufe Termine für Dienstleistungen in deinem eigenen WooCommerce-Shop. Kunden wählen ihre Uhrzeit direkt auf der Kassenseite."
---

# Was ist MHM Temzilo?

MHM Temzilo macht aus einem WooCommerce-Produkt eine **buchbare Dienstleistung**: eine Beratung, eine Privatstunde, eine Therapiesitzung, ein
Coaching-Gespräch, einen Gruppenkurs. Dein Kunde wählt einen Tag und ein oder mehrere Zeitfenster **direkt auf der WooCommerce-Kassenseite** und
bezahlt die Bestellung in einem Schritt. Solange die Zahlung aussteht, wird das Zeitfenster für ihn vorgemerkt, sodass ein Zeitfenster nie von mehr
Kunden gebucht wird, als das Produkt zulässt – standardmäßig von einem, oder von bis zu 50, wenn du eine [Kapazität](./02-configuration/bookable-product.md#capacity) festlegst.

![Die Zeitauswahl auf der WooCommerce-Kassenseite, mit zwei ausgewählten Stunden](/img/docs/checkout/picker-two-hours-en.webp)

## So läuft eine Buchung ab

1. **Der Kunde legt deine Dienstleistung in den Warenkorb** und geht zur Kasse.
2. **Auf der Kassenseite wählt er einen Tag und ein oder mehrere Zeitfenster.** Die Zeitfenster können an verschiedenen Tagen liegen. Bei Preisen pro Zeitfenster
   richtet sich die Menge im Warenkorb nach der Anzahl der gewählten Zeitfenster.
3. **Er gibt die Bestellung auf.** Temzilo merkt die gewählten Zeitfenster vor, während die Zahlung abgeschlossen wird:
   - **Kartenzahlung:** Das Zeitfenster wird für die Dauer des Kartenzahlungsfensters vorgemerkt (standardmäßig 45 Minuten).
   - **Banküberweisung:** Das Zeitfenster wird bis zur Überweisungsfrist vorgemerkt (standardmäßig 24 Stunden). Geht keine Zahlung ein, wird die Bestellung
     storniert und das Zeitfenster wird wieder frei.
   - **Zahlung vor Ort** und kostenlose Bestellungen: Der Termin wird sofort bestätigt.
4. **Der Termin wird bestätigt** und der Kunde erhält eine E-Mail mit einer Kalenderdatei. Außerdem sieht er seine Termine auf
   der Bestellseite und unter *Mein Konto*.
5. **Du verwaltest ihn in WordPress:** Temzilo → Termine zeigt die heutigen, anstehenden, vergangenen und stornierten Termine. Du kannst
   die Uhrzeit ändern, Termine stornieren oder manuell hinzufügen.

## Für wen ist es gedacht?

Für alle, die Zeit verkaufen: Berater, Nachhilfelehrer und Lehrkräfte, Praxen und Therapeuten, Coaches. Ein Shop kann mehrere buchbare
Produkte haben, jedes mit eigener Dauer, eigenem Preis, eigener Anzahl an Zeitfenstern pro Bestellung und eigener Kapazität – ein Kunde pro Zeitfenster für eine Einzelsitzung,
mehrere für eine Gruppenstunde oder einen Kurs.

## Nächste Schritte

- [Installiere Temzilo](./01-getting-started/installation.md) und prüfe die Voraussetzungen.
- [Führe den Einrichtungsassistenten aus](./01-getting-started/setup-wizard.md) – das dauert nur wenige Minuten.
