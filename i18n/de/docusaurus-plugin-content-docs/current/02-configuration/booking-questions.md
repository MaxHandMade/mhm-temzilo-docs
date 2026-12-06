---
sidebar_position: 5
title: "Buchungsfragen"
description: "Stelle an der Kasse bis zu 10 kurze Fragen pro Dienstleistung – und wie die Antworten angezeigt, exportiert, gelöscht und aufbewahrt werden."
---

# Buchungsfragen

Manche Dienstleistungen brauchen vorab ein paar Angaben: *Welcher Raum?*, *Gibt es einen Aufzug?*, *Sollen wir noch etwas wissen?* Mit **Buchungsfragen** kannst du bis zu
**10 kurze Fragen pro Dienstleistung** stellen. Kunden beantworten sie an der Kasse, direkt unter der Uhrzeitauswahl, im Abschnitt **Ein paar Fragen**.

## Fragen zu einer Dienstleistung hinzufügen

Öffne das buchbare Produkt und gehe zum Tab **Temzilo**. Klicke unter **Fragen an den Kunden** auf **Frage hinzufügen** und wähle einen Typ:

| Typ | Was der Kunde sieht | Grenzen |
|---|---|---|
| **Kurzer Text** | Ein einzeiliges Feld | Bis zu 1000 Zeichen (Standard 500). |
| **Langer Text** | Ein mehrzeiliges Feld | Bis zu 2000 Zeichen (Standard 1000). |
| **Auswahl** | Eine Liste, aus der eine Antwort gewählt wird | 2 bis 20 Optionen, eine pro Zeile, jede bis zu 100 Zeichen. |
| **Kontrollkästchen** | Ein einzelnes Kästchen | Wenn *erforderlich*, muss es angehakt sein (zum Beispiel, um eine Bedingung zu bestätigen). |

Jede Frage hat den Fragetext (bis zu 190 Zeichen), einen optionalen **Hilfetext** (bis zu 300 Zeichen) und den Haken **Erforderlich**. Mit den Pfeilen sortierst du um, mit
**Entfernen** löschst du eine Frage. Speichere das Produkt wie gewohnt.

Gut zu wissen:

- Eine Dienstleistung hat bis zu **10** Fragen, und die **Maximale Zeichenanzahl** aller Textfragen zusammen darf höchstens 8000 betragen.
- Ungültige Einstellungen werden beim Speichern des Produkts abgelehnt, und nichts wird geändert.
- Lässt ein Kunde eine erforderliche Frage leer oder sendet eine zu lange Antwort, wird er an der Kasse mit einer Meldung gestoppt.
- Die Fragen werden einmal pro Bestellung gestellt, auch wenn die Bestellung mehrere Uhrzeiten enthält. Bezahlt ein Kunde die Bestellung später über die Zahlungsseite,
  werden die bereits gegebenen Antworten verwendet.
- Ändert sich eine Frage später, ändern sich bereits gegebene Antworten nicht: Jede Antwort wird zusammen mit dem Fragetext gespeichert, den der Kunde gesehen hat.

## Frage nicht nach sensiblen Informationen

Antworten sind **personenbezogene Daten**. Frage nur, was du brauchst, um die Dienstleistung zu erbringen. Frage insbesondere **nicht nach Gesundheitsdaten oder anderen besonderen
Kategorien personenbezogener Daten** (zum Beispiel Allergien, Krankheiten, Religion oder politische Meinung), und auch nicht nach Zahlungsdaten oder Ausweisnummern. Buchungsfragen sind für
praktische Angaben gedacht. Braucht deine Dienstleistung wirklich sensible Informationen, erhebe sie über einen Kanal, der dafür gedacht ist und den du nutzen darfst.

## Wo die Antworten erscheinen

- Unter **Temzilo → Termine** in den Termindetails unter **Antworten des Kunden**.
- Im Temzilo-Feld der **Bestellung**.
- In den Termin-E-Mails an den Shop und an den Kunden (nicht in den eigenen Bestell-E-Mails oder Rechnungen von WooCommerce).
- Auf der **Terminkarte** des Kunden unter **Deine Antworten**.
- In der Datei **CSV-Datei exportieren**, in der Spalte **Antworten** am Ende, als `Frage: Antwort | Frage: Antwort`.

:::note
Wenn du die E-Mail-Vorlagen in deinem Theme angepasst hast, muss deine Kopie von `mhmtemzilo-booking-details.php` aktualisiert werden, damit sie die
Antworten zeigt. Überschriebene Vorlagen funktionieren weiter, geben die neuen Zeilen aber erst aus, wenn du die aktualisierte Datei des Plugins erneut kopierst und
deine Änderungen wieder anwendest.
:::

## Datenschutz: Speicherung, Export, Löschung und Aufbewahrung {#privacy}

- **Gespeichert** werden die Antworten an der Bestellung und an jedem Termin der Bestellung, auf dieselbe Weise. Sie liegen in keinem Cache.
- **Exportiert** werden sie mit dem WordPress-Export personenbezogener Daten (**Werkzeuge → Personenbezogene Daten exportieren**). Antworten von Bestellungen ohne Termin sind ebenfalls enthalten.
- **Gelöscht** werden sie mit dem WordPress-Werkzeug zum Löschen (**Werkzeuge → Personenbezogene Daten löschen**) und wenn eine Bestellung über die eigenen Datenschutzwerkzeuge von WooCommerce
  gelöscht wird. Beides entfernt die Antworten vom Termin und von der Bestellung.
- **Aufbewahrt** werden sie so lange wie die persönlichen Angaben des Termins: Nach **Persönliche Angaben aufbewahren für** (**Temzilo → Einstellungen**, Standard 24 Monate)
  werden die Antworten zusammen mit Name, E-Mail und Telefon entfernt. Datum, Dienstleistung und Status bleiben für die Statistik.
- **Alle Temzilo-Daten beim Löschen des Plugins löschen** entfernt auch die an Bestellungen gespeicherten Antworten. Die Terminzeile an der Bestellung (Datum und Uhrzeit)
  bleibt als Bestellverlauf. Lösche das Plugin bei aktivem WooCommerce, damit die Antworten über WooCommerce entfernt werden können.

:::caution
Die 24 Monate sind ein Standard des Plugins, keine Rechtsberatung. **Prüfe die Aufbewahrungspflichten in deinem Land** (zum Beispiel für den Fernabsatz oder für Steuerunterlagen)
und stelle den Zeitraum entsprechend ein. Temzilo fügt keinen Rechtstext für dich hinzu.
:::
