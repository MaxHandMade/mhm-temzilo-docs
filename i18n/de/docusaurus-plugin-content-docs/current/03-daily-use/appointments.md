---
sidebar_position: 2
title: "Termine verwalten"
description: "Die Terminliste, die Termindetails, Termine manuell hinzufügen, Uhrzeiten ändern, stornieren und exportieren."
---

# Termine verwalten

## Die Terminliste

**Temzilo → Termine** öffnet sich mit vier Zählern – **Heute**, **Diese Woche**, **Überweisung ausstehend** und **Zahlung vor Ort** – und der
Liste in vier Tabs: **Heute**, **Anstehend**, **Vergangen** und **Storniert**.

![Temzilo → Termine](/img/docs/admin/appointments-en.webp)

Jede Zeile zeigt Datum und Uhrzeit, Kunde und Telefonnummer, die Dienstleistung, den Terminstatus, den Zahlungsstatus und die Bestellung.
In der Zeile kannst du den Termin **Öffnen**, die **Uhrzeit ändern** oder **Abbrechen**. Alle Uhrzeiten beziehen sich auf die Zeitzone deiner Website (angezeigt unter
der Liste).

### Gebuchte Plätze {#seats}

Bei Produkten mit einer [Kapazität](../02-configuration/bookable-product.md#capacity) von mehr als einem Platz zeigt die Liste eine
Spalte **Gebucht**: die gebuchten und die gesamten Plätze dieser Uhrzeit, zum Beispiel **1 / 3**. Die Spalte erscheint, sobald ein aufgeführter
Termin zu einer Uhrzeit mit mehr als einem Platz gehört; ist die Kapazität überall eins, sieht die Liste wie oben aus. Jeder Kunde, der einen Platz bucht,
hat eine eigene Terminzeile.

![Die Spalte „Gebucht“ in der Terminliste](/img/docs/admin/appointments-capacity-en.webp)

### Status

- **Vorgemerkt** – der Kunde bezahlt gerade; die Uhrzeit (bzw. sein Platz) wird für ihn freigehalten.
- **Bestätigt** – gebucht.
- **Abgeschlossen** / **Nicht erschienen** – von dir nach dem Termin markiert.
- **Storniert**.
- **Abgelaufen** – die Zahlung ist nicht innerhalb der Vormerkungszeit eingegangen; die Uhrzeit wurde wieder freigegeben.
- **Konflikt** – eine verspätete Zahlung ist eingegangen, aber die Uhrzeit war bereits vergeben (siehe [unten](#conflicts)).

## Die Termindetails

Klicke auf **Öffnen**, um den Kunden, die Dienstleistung, den Ort, die Bestellung, die Anzahl der genutzten Änderungen und den vollständigen **Verlauf** des
Termins zu sehen.

![Die Details eines Termins](/img/docs/admin/appointment-detail-en.webp)

Hier kannst du:

- **Uhrzeit ändern** – einen neuen Tag und eine neue Uhrzeit wählen. Zuerst wird die neue Uhrzeit gesperrt, dann die alte freigegeben, sodass sie niemand
  zwischendurch belegen kann. Aktiviere **Neue Uhrzeit per E-Mail an den Kunden senden**, um die E-Mail *Buchungszeit geändert* zu senden, und **Als Änderung zählen**,
  wenn der Kunde die Änderung gewünscht hat: Das verbraucht eine seiner Online-Änderungen.
- **Als abgeschlossen markieren** oder **Als nicht erschienen markieren** nach dem Termin.
- **Termin stornieren …** – die Uhrzeit wird wieder frei (ein Termin mit *Konflikt* hatte nie eine Uhrzeit vorgemerkt, daher wird nichts frei).
- Bei einer Bestellung per Banküberweisung, deren Zahlung aussteht, **das Zahlungsfenster verlängern**.
- **Antworten des Kunden** auf deine [Buchungsfragen](../02-configuration/booking-questions.md), wenn die Dienstleistung welche hat.

Verschiebt oder storniert ein Kunde seinen eigenen Termin (siehe [Änderungen durch Kunden](../02-configuration/customer-changes.md)), steht im Verlauf *durch den Kunden*, und
du erhältst eine E-Mail. Die Stornierung durch den Kunden ändert die WooCommerce-Bestellung nicht.

Nach einer Stornierung sagt die Bestellnotiz, wie es um die Zahlung steht: Der Kunde hat bezahlt, wollte vor Ort bezahlen oder hat nichts bezahlt. Hat der Kunde storniert, steht dasselbe in der E-Mail an den Shop. Bei einem bezahlten Termin nennen sie auch seinen Anteil an der Bestellung (nach Rabatten, inklusive Steuern), sofern er sich berechnen lässt, und die Terminseite zeigt den Text mit dem Link **Bestellung öffnen**, bis du erstattest. Temzilo bewegt nie Geld: Nutze die Erstattung in der WooCommerce-Bestellung. Wer die ganze Bestellung erstattet, storniert alle ihre Termine.

## Einen Termin manuell hinzufügen

Für telefonische Buchungen oder Laufkundschaft klickst du auf **+ Termin hinzufügen**, wählst die Dienstleistung und eine freie Uhrzeit und gibst den Namen des Kunden
(Pflichtfeld), die Telefonnummer und die E-Mail-Adresse ein.
Der Termin wird ohne WooCommerce-Bestellung angelegt und als **Manuell** markiert.

## Exportieren

**CSV-Datei exportieren** lädt die Liste herunter. Die Datei öffnet sich korrekt in Excel mit türkischen Einstellungen (UTF-8, Trennzeichen `;`), und die Zellen werden
gegen Tabellenformeln abgesichert.

Die Antworten auf Buchungsfragen stehen in der CSV-Datei in der Spalte **Antworten**.

Die Antworten auf Buchungsfragen stehen in der CSV-Datei in der Spalte **Antworten**.

## Aus einer CSV-Datei importieren {#import}

Du wechselst von einem anderen Buchungsprogramm oder einer Tabelle? Klicke neben **CSV-Datei exportieren** auf **CSV-Datei importieren** und übernimm deine kommenden Termine in drei Schritten.

1. **Datei und Spalten.** Wähle eine CSV-Datei (höchstens 2 MB und 2.000 Zeilen, Spaltennamen in der ersten Zeile). Eine Excel-Datei speicherst du zuerst als CSV. Die Datei braucht Datum, Startzeit, Dienstleistung und Kundenname; Telefon, E-Mail, Endzeit und Status sind optional. Prüfe, welche Spalte was enthält, für welche deiner Dienstleistungen die Namen in der Datei stehen und was mit Status geschieht, die Temzilo nicht kennt.
2. **Prüfung.** Noch wird nichts hinzugefügt. Du siehst, wie viele Zeilen hinzugefügt werden, und bei allen anderen den Grund: außerhalb der Arbeitszeiten, Zeit vergeben, Datum nicht lesbar und so weiter.
3. **Ergebnis.** Lade die nicht hinzugefügten Zeilen herunter, korrigiere die benötigten und importiere diese Datei. Termine, die schon im Kalender stehen, werden nicht doppelt hinzugefügt.

Gut zu wissen:

- Nur kommende Termine werden hinzugefügt, vergangene werden übersprungen.
- Es werden keine Bestätigungs-E-Mails gesendet. Ein Kästchen im zweiten Schritt legt fest, ob Kunden die Erinnerung und E-Mails zu späteren Änderungen erhalten.
- Kunden kommen nur mit ihrem Termin: Es werden keine Konten und keine Kundenliste angelegt.
- Die Datei wird in deinem Browser gelesen und nicht auf dem Server gespeichert.

**Import rückgängig machen** löscht die hinzugefügten Termine und gibt ihre Zeiten wieder frei. Seitdem geänderte oder schon begonnene Termine bleiben. Den letzten Import kann die Person, die ihn gemacht hat, 30 Tage lang rückgängig machen.

## Verspätete Zahlungen und Konflikte {#conflicts}

Manchmal geht eine Zahlung erst ein, nachdem ihre Vormerkung abgelaufen ist. Ist die Uhrzeit noch frei, bucht Temzilo sie erneut. Hat inzwischen jemand anderes
sie belegt, wird der Termin als Konflikt markiert und der Shop erhält die E-Mail **Buchungskonflikt**: Erstatte die Bestellung oder lege
manuell eine neue Uhrzeit fest.

Dasselbe geschieht, wenn eine vollständig erstattete Bestellung wieder aktiv wird: Ihre Zeit wird nicht von selbst erneut gebucht. Hat der Kunde erneut bezahlt, lege eine Zeit fest; andernfalls storniere den Termin. Nach einer Teilerstattung fragt dich Temzilo nur, wenn nicht klar ist, welche Zeiten der Kunde behält.
