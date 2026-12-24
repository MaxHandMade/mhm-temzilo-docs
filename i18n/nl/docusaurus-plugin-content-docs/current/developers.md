---
sidebar_position: 7
title: "Voor ontwikkelaars"
description: "De hooks, functies en het browser-event die andere plugins met MHM Temzilo kunnen gebruiken."
---

# Voor ontwikkelaars

Deze pagina is voor ontwikkelaars van plugins. Als winkeleigenaar heb je haar niet nodig.

Sinds versie 1.6.0 kan je code op deze plekken aansluiten op Temzilo:

- **Je eigen agenda’s:** bepaal welke agenda’s een boeking kunnen uitvoeren (`mhmtemzilo_calendars`).
- **Weektijden:** wijzig de openingstijden van een dienst (`mhmtemzilo_weekly_hours`).
- **Uitzonderingen per datum:** voeg gesloten of extra geopende tijden toe op losse data (`mhmtemzilo_date_exceptions`).
- **Bezette tijden:** meld wanneer een agenda elders bezet is (`mhmtemzilo_busy_times`).
- **Moment van de herinnering:** voer een eigen taak uit wanneer de herinnering van een boeking aan de beurt is (`mhmtemzilo_reminder_due`).
- **Afspraken lezen:** haal één afspraak of een lijst op (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Ze geven persoonsgegevens terug en controleren niet wie erom vraagt.
- **Browser-event:** laad de vrije tijden bij het afrekenen opnieuw (`mhmtemzilo-refresh-times`).

Signaturen, regels en voorbeelden vind je in de [hook-referentie op GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (in het Engels). Daar staan ook de andere actions en filters.
