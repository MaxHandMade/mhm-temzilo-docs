---
sidebar_position: 1
title: "Werktijden en boekingsregels"
description: "Wekelijkse tijden, gesloten dagen en extra tijden, en de regels die bepalen welke tijdsloten klanten kunnen boeken."
---

# Werktijden en boekingsregels

Alles op deze pagina staat onder **Temzilo → Werktijden**. Wijzigingen gelden voor nieuwe boekingen zodra je op **Wijzigingen
opslaan** klikt; bestaande afspraken worden niet verplaatst.

![Temzilo → Werktijden](/img/docs/admin/working-hours-en.webp)

## Weekrooster

Vink de dagen aan waarop je werkt en stel de tijden in. Een dag kan **meer dan één tijdvak** hebben — klik op **+ tijdvak** om er een toe te voegen. De ruimte
tussen twee tijdvakken is een pauze (bijvoorbeeld een lunchpauze: 09:00–12:00 en 13:00–18:00). Niet-aangevinkte dagen zijn gesloten.

Klanten kunnen alleen tijdsloten kiezen die volledig binnen een tijdvak passen.

## Gesloten dagen en extra tijden

Gebruik **Gesloten of extra geopende tijd toevoegen** voor één datum:

- **Gesloten** — een feestdag, een vrije dag of slechts een paar uur.
- **Extra geopende tijd** — open op een dag of op tijden waarop je normaal niet werkt.

Elke invoer kan een korte notitie voor jezelf bevatten. Invoeren worden weergegeven met een link **Verwijderen**.

## Boekingsregels

| Regel | Standaard | Wat het doet |
|---|---|---|
| Duur van de afspraak | 30 minuten | Standaardduur van één afspraak. Een product kan op zijn eigen Temzilo-tab een eigen duur instellen. Een veelvoud van 15 minuten, maximaal 480 (8 uur). |
| Vroegste boeking | 24 uur vooruit | Hoe snel een klant kan boeken. Met 24 kan een klant geen tijdslot boeken dat binnen de komende 24 uur begint. |
| Laatste boeking | 14 dagen vooruit | Hoe ver vooruit klanten kunnen boeken (1 tot 62 dagen). |
| Buffertijd tussen afspraken | 0 minuten | Vrije tijd die na elke afspraak wordt vrijgehouden. Bij aansluitende tijden in één bestelling maar één keer, na de laatste. |
| Betaaltermijn voor bankoverschrijvingen | 24 uur | Het tijdslot blijft zo lang tijdelijk geblokkeerd voor een bestelling met bankoverschrijving. Als deze tijd verstrijkt, wordt de bestelling geannuleerd en komt het tijdslot weer vrij. |
| Blokkeringstijd voor kaartbetalingen | 45 minuten | Het tijdslot blijft zo lang tijdelijk geblokkeerd terwijl een kaartbetaling wordt afgerond (minimaal 15). Als de betaling niet binnenkomt, komt het tijdslot weer vrij; de bestelling zelf wordt niet geannuleerd. Met PayTR gebruikt Temzilo automatisch de langste van deze waarde en de eigen tijdslimiet van PayTR + 15 minuten; bij andere kaartaanbieders stel je deze zelf langer in dan de tijdslimiet van de aanbieder. |
| Herinneringsmail | Aan, 24 uur van tevoren | Stuurt de klant een herinnering vóór de afspraak. Een nieuwe instelling geldt ook voor afspraken die al zijn geboekt. |

Producten kunnen **Vroegste boeking** en **Laatste boeking** overschrijven op hun eigen Temzilo-tab — zie
[Boekbaar product](./bookable-product.md).

## Tijdzone

Temzilo toont en boekt elk tijdslot in de tijdzone van je site, ingesteld onder **Instellingen → Algemeen**. Kies een **stad** (bijvoorbeeld
Europe/Istanbul) in plaats van een vaste afwijking zoals UTC+3: een stad volgt de wisselingen van zomer- en wintertijd, een vaste afwijking niet. De
installatiewizard (stap 4) waarschuwt je wanneer een vaste afwijking wordt gebruikt.

Temzilo heft verlopen tijdelijke blokkeringen zelf op; daarvoor hoef je niets in te stellen.
