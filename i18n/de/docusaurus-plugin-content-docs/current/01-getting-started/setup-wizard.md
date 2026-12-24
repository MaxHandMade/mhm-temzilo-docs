---
sidebar_position: 2
title: "Einrichtungsassistent"
description: "Die fünf Schritte des Temzilo-Einrichtungsassistenten und was jeder davon speichert."
---

# Einrichtungsassistent

Der Assistent öffnet sich direkt, nachdem du Temzilo aktiviert hast. Er dauert etwa drei Minuten, und jede Antwort lässt sich später ändern. Du kannst
ihn jederzeit mit **Später abschließen** verlassen; dein Fortschritt wird Schritt für Schritt gespeichert.

![Der Willkommensbildschirm des Assistenten](/img/docs/wizard/step-0-en.webp)

## Schritt 1 — Dienstleistung {#step-1}

Wähle aus, was du verkaufst: **Beratung**, **Unterricht / Training**, **Termin / Sitzung** oder **Andere Dienstleistung**. Temzilo nutzt deine
Auswahl, um Dauern und Formulierungen vorzuschlagen. Wähle dann, wie lange ein Termin dauert: 30, 45, 60, 90 oder 120 Minuten oder **Sonstiges …** für ein beliebiges Vielfaches von
15 Minuten zwischen 15 und 480 (8 Stunden).

Die Dauer, die du hier wählst, ist eine „Stunde“, die dein Kunde bucht. Kunden, die längere Sitzungen möchten, können mehrere hintereinander buchen — das
erlaubst du in Schritt 3.

![Schritt 1: Art der Dienstleistung und Termindauer](/img/docs/wizard/step-1-en.webp)

## Schritt 2 — Arbeitszeiten {#step-2}

Beginne mit einer fertigen Vorlage — **Wochentags 9–18**, **Abends 16–22, Mo–Sa**, **Täglich 10–20** oder **Wochentags mit
Mittagspause** — und passe dann die Tage an. Der Bereich rechts zeigt, was deine Kunden an der Kasse sehen und wie viele Termine
an einem Tag und in einer Woche Platz haben.

Mindestens ein Tag muss geöffnet sein, damit du fortfahren kannst: Ein Shop ohne Öffnungszeiten hat nichts zu verkaufen.

Das sind deine allgemeinen Arbeitszeiten. Später kann eine einzelne Dienstleistung [eigene Zeiten](../02-configuration/working-hours.md#service-hours) bekommen.

![Schritt 2: Arbeitszeiten mit der Kundenvorschau](/img/docs/wizard/step-2-en.webp)

## Schritt 3 — Produkt {#step-3}

Lege fest, was der Kunde kauft:

- **Neues Produkt erstellen** — gib einen Namen und den Preis für eine Stunde ein. Temzilo erstellt ein veröffentlichtes, virtuelles WooCommerce-Produkt.
- **Vorhandenes Produkt verwenden** — wähle eines deiner Produkte aus und lege seinen Preis für eine Stunde fest. Ist das Produkt ein Entwurf oder privat,
  weist dich der Assistent darauf hin, dass es veröffentlicht wird.

Der Preis muss eine gültige Zahl sein; 0 ist erlaubt (zum Beispiel für ein kostenloses Erstgespräch). Andernfalls meldet der Assistent **Gib einen gültigen
Preis ein.**

Ist das gewählte Produkt **bereits buchbar**, behält es seine eigene Dauer, Mindeststundenzahl (nie mehr als das von dir gewählte Maximum) und Preisgestaltung — ein erneutes Ausführen des Assistenten setzt
diese nicht zurück (nur die Antwort **Ja** weiter unten stellt ein Produkt mit Festpreis auf einen Preis pro Stunde um). Weicht seine Dauer von der in Schritt 1 ab, zeigt der Schritt **Dieses Produkt behält seine eigene Dauer (… Min.). Ändere sie
im Temzilo-Tab des Produkts.**, und die Kundenvorschau sowie die Zusammenfassung in Schritt 5 verwenden die Dauer des Produkts.

Beantworte dann **Kann ein Kunde mehr als eine Stunde auf einmal buchen?**

- **Nein, eine Stunde** — ein Termin pro Bestellung, Festpreis.
- **Ja** — der Preis wird mit der Anzahl der Stunden multipliziert. Lege **Höchstens pro Bestellung** fest (2 bis 10); die Tabelle darunter zeigt den Preis für
  jede Stundenanzahl.

![Schritt 3: Produkt, Preis und Stunden pro Bestellung](/img/docs/wizard/step-3-en.webp)

## Schritt 4 — Kassen-Prüfung {#step-4}

Temzilo prüft jedes Mal, wenn dieser Schritt geöffnet wird, drei Dinge:

- **Zeitzone** — eine Städte-Zeitzone (zum Beispiel Europe/Istanbul) ist in Ordnung. Ein fester UTC-Versatz (etwa +03:00) wird mit
  **Überprüfen** markiert, weil er die Umstellung auf Sommerzeit nicht berücksichtigt. Ändere ihn unter **Einstellungen → Allgemein**.
- **Zahlungsmethode** — in WooCommerce sollte mindestens eine Zahlungsmethode aktiviert sein. Ist keine aktiviert, zeigt die Zeile **Aktiviere eine unter
  WooCommerce → Einstellungen → Zahlungen.**
- **Kassen-Block** — die Kassenseite muss den Kassen-Block verwenden. Ist das nicht der Fall, öffnet die Schaltfläche **Kassenseite in
  Blöcke umwandeln** den Seiteneditor: Wähle den Block „Klassische Kasse“ aus und klicke auf **In Blöcke umwandeln**.

Jede Zeile, die Aufmerksamkeit erfordert, hat einen Link **So behebst du es** zur passenden Antwort in den [FAQ](../05-faq/faq.md) (öffnet sich in einem neuen
Tab). Mit **Überprüfen** markierte Punkte halten dich nicht auf; du kannst fortfahren oder **Ich erledige das später** wählen.

![Schritt 4: die Kassen-Prüfung](/img/docs/wizard/step-4-en.webp)

## Schritt 5 — Fertig {#step-5}

Eine Zusammenfassung deiner Dienstleistung, Arbeitszeiten, deines Produkts und deiner Kassenseite. **Ändern** bringt dich zu diesem Schritt zurück (die Zeile zur Kasse hat
diese Schaltfläche nur, wenn etwas Aufmerksamkeit erfordert). Bevor dein
erster Kunde kommt, nutze **Buchung testen** (öffnet deine Produktseite in einem neuen Tab), um selbst einen Testtermin zu buchen: Sieh zu, wie das Zeitfenster
geschlossen wird und die E-Mails ankommen.

Ganz unten öffnet **Anleitung zur Ersteinrichtung** diese Seite in einem neuen Tab.

![Schritt 5: Zusammenfassung](/img/docs/wizard/step-5-en.webp)

## Die Einrichtungs-Checkliste

Solange die drei erforderlichen Punkte — Arbeitszeiten, Kassenseite und ein buchbares Produkt — nicht erledigt sind, zeigt **Temzilo → Termine**
eine Checkliste oberhalb der Liste an. Sie verschwindet von selbst, sobald die Einrichtung abgeschlossen ist, oder du kannst sie ausblenden.

Die Arbeitszeiten gelten auch dann als erledigt, wenn die allgemeinen Zeiten leer sind, aber ein veröffentlichtes buchbares Produkt eigene Zeiten hat. Beim Punkt steht dann **Je Dienstleistung festgelegt**.

![Die Einrichtungs-Checkliste auf der Seite „Termine“](/img/docs/checklist/checklist-en.webp)

## Den Assistenten erneut ausführen

Gehe zu **Temzilo → Einstellungen** und klicke auf **Einrichtungsassistenten öffnen**. Er startet mit deinen aktuellen Einstellungen, und dein vorhandenes
buchbares Produkt ist bereits ausgewählt. Ein vorhandenes buchbares Produkt behält seine eigene Dauer, Mindeststundenzahl und Preisgestaltung (siehe
[Schritt 3](#step-3)).
