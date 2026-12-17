---
sidebar_position: 4
title: "Wijzigingen door klanten"
description: "Laat klanten de tijd van een bevestigde afspraak wijzigen of de afspraak annuleren op hun bestelpagina, met een eenmalige e-maillink voor gasten."
---

# Wijzigingen door klanten

Standaard moet een klant die een andere tijd nodig heeft contact met je opnemen. Met **wijzigingen door klanten** ingeschakeld kan een klant de **tijd** van een bevestigde afspraak **wijzigen** of de afspraak
**annuleren**, zelf, op de eigen bestelpagina en binnen de regels die jij instelt. Je krijgt elke keer een e-mail.

De functie staat **standaard uit**, dus als je bijwerkt vanaf een eerdere versie verandert er niets totdat je haar inschakelt.

## Inschakelen

Open **Temzilo → Instellingen**. In de kaart **Wijzigingen door klanten**:

| Instelling | Standaard | Wat het doet |
|---|---|---|
| **Klanten hun afspraak online laten wijzigen of annuleren** | Uit | De hoofdschakelaar. |
| **Online annuleren toestaan** | Aan | Haal het vinkje weg als klanten hun afspraak alleen mogen verplaatsen. |
| **Annuleren tot** | 24 uur vóór de afspraak | Na dit moment kan de klant online niet meer annuleren. |
| **Tijd wijzigen tot** | 24 uur vóór de afspraak | Na dit moment kan de klant de afspraak online niet meer verplaatsen. |
| **Wijzigingen per afspraak** | 1 | Hoe vaak een klant een afspraak mag verplaatsen. Bij **0** kunnen klanten alleen annuleren. |

De uren zijn een geheel getal van 0 tot 720. Een klant die zijn wijzigingen heeft opgebruikt of voorbij de grens is, ziet *Wijzigingen zijn online niet meer mogelijk. Neem contact op met de winkel.*

### Andere regels voor één dienst

Op het tabblad **Temzilo** van het product heeft de sectie **Wijzigingen door klanten** de optie **Online wijzigingen**: de algemene instelling gebruiken, **Toegestaan voor deze dienst** of
**Niet toegestaan voor deze dienst**, plus **Annuleren tot (uren)** en **Tijd wijzigen tot (uren)** voor die dienst. Lege velden gebruiken de algemene instelling. De keuze van het product wint in beide richtingen:
je kunt wijzigingen voor één dienst toestaan terwijl de rest uit blijft, of andersom.

## Wat de klant ziet

Alleen een **bevestigde** afspraak van een bestelling die niet is geannuleerd, terugbetaald of mislukt, kan worden gewijzigd. Op de bestelpagina, ook in de bestelweergave die je opent via **Mijn account → Bestellingen**, zegt de afspraakkaart
*Je kunt deze afspraak wijzigen of annuleren tot …* met de deadline, en biedt **Tijd wijzigen** en **Afspraak annuleren** aan.

- **Tijd wijzigen** opent de dagenstrook en de vrije tijden, net als bij het afrekenen. De nieuwe tijd wordt eerst vergrendeld en de oude daarna vrijgegeven, zodat de klant nooit zonder tijd komt te zitten.
  Een tijd die ondertussen is vergeven, wordt geweigerd en de klant kiest opnieuw. Bij meerdere tijden in één bestelling wordt elke afspraak apart verplaatst.
  De kiezer opent op de eerste boekbare dag (werktijden en vroegste boeking), niet op vandaag.
- **Afspraak annuleren** vraagt om een bevestiging met de deadline, jouw annulerings- en wijzigingsbeleid en de opmerking dat **annuleren de betaling niet automatisch terugbetaalt**. De tijd komt weer vrij voor andere klanten.

De afspraak-e-mails zeggen *Je boeking bekijken of wijzigen* in plaats van *Je boeking bekijken* zolang de klant nog kan wijzigen.

### Leden en gasten

| | Hoe ze een afspraak wijzigen |
|---|---|
| **Ingelogde klant** | Gebruikt de knoppen op de bestelpagina in zijn account. Meer is niet nodig. |
| **Gast** (bestelde zonder account) | Drukt op de bestelpagina op **Stuur me een link**. We sturen een link naar het **factuur-e-mailadres van de bestelling**; die werkt **één keer** en **30 minuten**. De link opent de bestelpagina met de knoppen. |

De extra stap voor gasten is bewust: het adres van de bestelpagina kan in de browsergeschiedenis of in een doorgestuurde e-mail terechtkomen, dus een gast bewijst dat hij de mailbox van de bestelling *nu* kan lezen.
Is de link verlopen, dan zegt de pagina dat en kan de gast een nieuwe aanvragen. Eén link opent alle afspraken van die bestelling.

:::note
WooCommerce zelf vraagt een gast het factuur-e-mailadres te bevestigen voordat een bestelling van meer dan 10 minuten oud wordt getoond. De knop **Stuur me een link** verschijnt telkens als WooCommerce de bestelpagina toont:
direct na het bestellen, of nadat de gast het adres heeft bevestigd in het eigen formulier van WooCommerce. Temzilo verzwakt die controle niet.
:::

### Als de e-mail "Link om de afspraak te beheren" uit staat

De link wordt verstuurd door een WooCommerce-e-mail met de naam **Link om de afspraak te beheren** (**WooCommerce → Instellingen → E-mails**). Zet je die uit, dan kunnen **gasten online niet wijzigen of annuleren**:
op hun kaart staat in plaats daarvan *Neem contact op met de winkel*, en de kaart Wijzigingen door klanten onder Temzilo → Instellingen toont een waarschuwing. Ingelogde klanten merken niets.
Laat de e-mail aan staan als gasten de wijzigingen door klanten moeten kunnen gebruiken.

## De deadline en de vroegste boeking

Bij het verplaatsen van een afspraak gelden twee regels die verschillende dingen beschermen:

- **Tijd wijzigen tot** bepaalt *of* de klant de afspraak nog mag verplaatsen.
- **Vroegste boeking** (Temzilo → Werktijden, standaard 24 uur) bepaalt *welke nieuwe tijden* worden aangeboden. De nieuwe tijd volgt dezelfde regel als een nieuwe boeking.

Bijvoorbeeld: met een wijzigingsvenster van 48 uur en een vroegste boeking van 24 uur kan een klant 50 uur vóór de afspraak de afspraak nog verplaatsen, maar de nieuwe tijd moet minstens 24 uur
vanaf nu beginnen. Een klant die 47 uur vóór de afspraak komt, kan hem helemaal niet meer verplaatsen.

## Annuleren raakt de bestelling niet aan {#cancelling-does-not-touch-the-order}

De annulering door een klant geeft de tijd vrij en niets anders. **De WooCommerce-bestelling blijft zoals ze is en er wordt niets automatisch terugbetaald.** De klant krijgt in de bevestiging en in de annulerings-e-mail te horen
dat hij voor een terugbetaling contact met de winkel moet opnemen.

Je krijgt een e-mail (**Klant heeft afspraak gewijzigd**) met de oude en nieuwe tijd of de annulering, en er komt een notitie bij de bestelling. Was de bestelling betaald, dan betaal je haar zelf terug in WooCommerce wanneer je wilt;
een volledige terugbetaling sluit ook de afspraak (zie [Kortingsbonnen, belastingen en facturen](./coupons-taxes-invoices.md#refunds)). Onder **Temzilo → Afspraken** staat in de geschiedenis van de afspraak
*door de klant*, en het aantal gebruikte wijzigingen omvat de verplaatsingen van de klant.

## Als je site achter een proxy draait

Om gokken en misbruik te voorkomen beperkt Temzilo mislukte pogingen om een afspraak te openen met een verkeerde sleutel of login (20 per 10 minuten per bezoekersadres), linkaanvragen (3 per bestelling per uur en 10 per uur per bezoekersadres) en het laden van vrije tijden bij het wijzigen van een tijd (60 per minuut per bezoekersadres). Temzilo leest het adres van de bezoeker van de server en vertrouwt doorgestuurde headers niet.

Op een site achter een reverse proxy of CDN die het echte adres niet aan de server doorgeeft, kunnen alle bezoekers op één adres lijken. Dan kan een reeks verzoeken van wie dan ook deze grenzen een tijdlang voor iedereen opgebruiken: verdere mislukte pogingen, linkaanvragen en tijdopvragingen worden geweigerd totdat het venster voorbij is. Zie je dit, vraag dan je hostingpartij het echte bezoekersadres aan WordPress door te geven.
