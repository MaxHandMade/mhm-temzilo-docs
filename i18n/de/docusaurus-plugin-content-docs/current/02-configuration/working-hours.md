---
sidebar_position: 1
title: "Arbeitszeiten und Buchungsregeln"
description: "Wöchentliche Arbeitszeiten, geschlossene Tage und zusätzliche Öffnungszeiten sowie die Regeln, die festlegen, welche Zeiten Kunden buchen können."
---

# Arbeitszeiten und Buchungsregeln

Alles auf dieser Seite findest du unter **Temzilo → Arbeitszeiten**. Änderungen gelten für neue Buchungen, sobald du auf **Änderungen
speichern** klickst; bestehende Termine werden nicht verschoben.

Eine Ausnahme: Eine einzelne Dienstleistung kann eigene Zeiten haben. Diese legst du am Produkt fest, siehe [Dienstleistungen mit eigenen Zeiten](#service-hours).

![Temzilo → Arbeitszeiten](/img/docs/admin/working-hours-en.webp)

## Wochenplan

Hake die Tage an, an denen du arbeitest, und lege die Zeiten fest. Ein Tag kann **mehr als einen Zeitraum** haben – klicke auf **+ Zeitraum**, um einen hinzuzufügen. Die Lücke
zwischen zwei Zeiträumen ist eine Pause (zum Beispiel eine Mittagspause: 09:00–12:00 und 13:00–18:00). Nicht angehakte Tage sind geschlossen.

Kunden können nur Zeiten wählen, die vollständig in einen Zeitraum passen.

Das sind die **allgemeinen Arbeitszeiten**. Jede Dienstleistung folgt ihnen, solange du ihr keine eigenen Zeiten gibst.

## Geschlossene Tage und zusätzliche Öffnungszeiten

Verwende **Geschlossene oder zusätzliche Öffnungszeit hinzufügen** für ein einzelnes Datum:

- **Geschlossen** – ein Feiertag, ein freier Tag oder nur ein paar Stunden.
- **Zusätzliche Öffnungszeit** – geöffnet an einem Tag oder zu Zeiten, an denen du normalerweise nicht arbeitest.

Jeder Eintrag kann eine kurze Notiz für dich selbst enthalten. Einträge werden mit einem Link **Löschen** aufgelistet.

Geschlossene Tage gelten für alle Dienstleistungen. Zusätzliche Öffnungszeiten gelten nicht für Dienstleistungen mit eigenen Zeiten.

## Dienstleistungen mit eigenen Zeiten {#service-hours}

Manche Dienstleistungen gibt es nur an bestimmten Tagen oder zu bestimmten Zeiten. Einer solchen Dienstleistung kannst du eigene Wochenzeiten geben:

1. Öffne das Produkt und gehe zu **Produktdaten → Temzilo**.
2. Wähle unter **Arbeitszeiten** die Option **Eigene Zeiten für diese Dienstleistung**. Zu Beginn sind sie eine Kopie deiner allgemeinen Zeiten. Sind diese leer, beginnen sie mit Montag bis Freitag, 09:00–17:00.
3. Ändere die Tage und Zeiten. Mindestens ein Tag muss geöffnet sein.
4. Speichere das Produkt.

Mit **Allgemeine Arbeitszeiten** (Standard) folgt die Dienstleistung weiter dieser Seite.

Für eine Dienstleistung mit eigenen Zeiten gilt:

- Die eigenen Zeiten **ersetzen** den Wochenplan. Änderungen am Wochenplan wirken sich auf diese Dienstleistung nicht aus.
- Geschlossene Tage gelten weiterhin. Zusätzliche Öffnungszeiten gelten nicht.
- Die Buchungsregeln unten bleiben gleich.

Alle Varianten eines variablen Produkts teilen sich diese Zeiten. Zwei verschiedene Dienstleistungen können nicht für denselben Zeitpunkt gebucht werden, auch wenn jede eigene Zeiten hat.

Sobald mindestens eine Dienstleistung eigene Zeiten hat, zeigt **Temzilo → Arbeitszeiten** die Liste **Dienstleistungen mit eigenen Zeiten** mit den geöffneten Tagen. Ein Klick auf den Namen öffnet den Temzilo-Tab des Produkts.

**Gebuchte Termine außerhalb der neuen Zeiten.** Speicherst du neue Zeiten für eine Dienstleistung und passen einige ihrer gebuchten Termine nicht mehr hinein, sagt dir ein Hinweis auf der Produktseite, wie viele es sind, und zeigt die ersten Zeiten. Nichts wird storniert. Klicke auf **Termine öffnen** und entscheide, was mit jedem geschehen soll.

Um zurückzukehren, wähle im Temzilo-Tab **Allgemeine Arbeitszeiten** und speichere das Produkt.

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
