---
sidebar_position: 1
title: "Arbeitszeiten und Buchungsregeln"
description: "Wöchentliche Arbeitszeiten, geschlossene Tage und zusätzliche Öffnungszeiten sowie die Regeln, die festlegen, welche Zeiten Kunden buchen können."
---

# Arbeitszeiten und Buchungsregeln

Alles auf dieser Seite findest du unter **Temzilo → Arbeitszeiten**. Änderungen gelten für neue Buchungen, sobald du auf **Änderungen
speichern** klickst; bestehende Termine werden nicht verschoben.

![Temzilo → Arbeitszeiten](/img/docs/admin/working-hours-en.webp)

## Wochenplan

Hake die Tage an, an denen du arbeitest, und lege die Zeiten fest. Ein Tag kann **mehr als einen Zeitraum** haben – klicke auf **+ Zeitraum**, um einen hinzuzufügen. Die Lücke
zwischen zwei Zeiträumen ist eine Pause (zum Beispiel eine Mittagspause: 09:00–12:00 und 13:00–18:00). Nicht angehakte Tage sind geschlossen.

Kunden können nur Zeiten wählen, die vollständig in einen Zeitraum passen.

## Geschlossene Tage und zusätzliche Öffnungszeiten

Verwende **Geschlossene oder zusätzliche Öffnungszeit hinzufügen** für ein einzelnes Datum:

- **Geschlossen** – ein Feiertag, ein freier Tag oder nur ein paar Stunden.
- **Zusätzliche Öffnungszeit** – geöffnet an einem Tag oder zu Zeiten, an denen du normalerweise nicht arbeitest.

Jeder Eintrag kann eine kurze Notiz für dich selbst enthalten. Einträge werden mit einem Link **Löschen** aufgelistet.

## Buchungsregeln

| Regel | Standard | Was sie bewirkt |
|---|---|---|
| Termindauer | 30 Minuten | Standarddauer eines Termins. Ein Produkt kann auf seinem Temzilo-Tab eine eigene Dauer festlegen. Ein Vielfaches von 15 Minuten, höchstens 480 (8 Stunden). |
| Früheste Buchung | 24 Stunden im Voraus | Wie kurzfristig ein Kunde buchen kann. Bei 24 kann ein Kunde keine Zeit buchen, die in den nächsten 24 Stunden beginnt. |
| Späteste Buchung | 14 Tage im Voraus | Wie weit im Voraus Kunden buchen können (1 bis 62 Tage). |
| Pufferzeit zwischen Terminen | 0 Minuten | Freie Zeit, die nach jedem Termin eingeplant wird. Bei aufeinanderfolgenden Zeiten einer Bestellung nur einmal, nach der letzten. |
| Zahlungsfrist für Banküberweisungen | 24 Stunden | So lange bleibt die Zeit für eine Bestellung per Banküberweisung vorgemerkt. Läuft sie ab, wird die Bestellung storniert und die Zeit wird wieder frei. |
| Vormerkungsdauer für Kartenzahlungen | 45 Minuten | So lange bleibt die Zeit vorgemerkt, während eine Kartenzahlung abgeschlossen wird (mindestens 15). Geht die Zahlung nicht ein, wird die Zeit wieder frei; die Bestellung selbst wird nicht storniert. Bei PayTR verwendet Temzilo automatisch den größeren Wert aus dieser Einstellung und dem Zeitlimit von PayTR + 15 Minuten; bei anderen Kartenanbietern stellst du den Wert selbst länger als das Zeitlimit des Anbieters ein. |
| Erinnerungs-E-Mail | An, 24 Stunden vorher | Sendet dem Kunden vor dem Termin eine Erinnerung. Eine neue Einstellung gilt auch für bereits gebuchte Termine. |

Produkte können **Früheste Buchung** und **Späteste Buchung** auf ihrem eigenen Temzilo-Tab überschreiben – siehe
[Buchbares Produkt](./bookable-product.md).

## Zeitzone

Temzilo zeigt und bucht alle Zeiten in der Zeitzone deiner Website, die unter **Einstellungen → Allgemein** festgelegt ist. Wähle eine **Stadt** (zum Beispiel
Europe/Istanbul) statt eines festen Versatzes wie UTC+3: Eine Stadt berücksichtigt die Umstellung auf Sommer- und Winterzeit, ein fester Versatz nicht. Der
Einrichtungsassistent (Schritt 4) warnt dich, wenn ein fester Versatz verwendet wird.

Temzilo gibt abgelaufene Vormerkungen selbstständig frei; dafür musst du nichts einrichten.
