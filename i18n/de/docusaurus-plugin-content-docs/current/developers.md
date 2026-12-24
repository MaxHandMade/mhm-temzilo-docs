---
sidebar_position: 7
title: "Für Entwickler"
description: "Die Hooks, Funktionen und das Browser-Ereignis, die andere Plugins mit MHM Temzilo nutzen können."
---

# Für Entwickler

Diese Seite richtet sich an Plugin-Entwickler. Als Shop-Betreiber brauchst du sie nicht.

Seit Version 1.6.0 kann sich dein Code an diesen Stellen mit Temzilo verbinden:

- **Deine eigenen Kalender:** festlegen, welche Kalender eine Buchung bedienen können (`mhmtemzilo_calendars`).
- **Wochenzeiten:** die Öffnungszeiten einer Dienstleistung ändern (`mhmtemzilo_weekly_hours`).
- **Ausnahmen an einzelnen Daten:** geschlossene oder zusätzliche Zeiten hinzufügen (`mhmtemzilo_date_exceptions`).
- **Belegte Zeiten:** melden, wann ein Kalender anderswo belegt ist (`mhmtemzilo_busy_times`).
- **Zeitpunkt der Erinnerung:** eine eigene Aufgabe ausführen, wenn die Erinnerung einer Buchung fällig ist (`mhmtemzilo_reminder_due`).
- **Termine lesen:** einen Termin oder eine Liste abrufen (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Sie liefern personenbezogene Daten und prüfen nicht, wer fragt.
- **Browser-Ereignis:** die freien Zeiten an der Kasse neu laden (`mhmtemzilo-refresh-times`).

Signaturen, Regeln und Beispiele findest du in der [Hook-Referenz auf GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (auf Englisch). Dort stehen auch die übrigen Actions und Filter.
