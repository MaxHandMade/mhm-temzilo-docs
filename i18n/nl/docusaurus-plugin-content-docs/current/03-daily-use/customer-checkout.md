---
sidebar_position: 1
title: "Wat je klanten zien"
description: "De tijdkiezer bij het afrekenen in WooCommerce, tijdelijke blokkeringen tijdens het betalen, de afspraakkaart en e-mails."
---

# Wat je klanten zien

Temzilo voegt geen eigen boekingspagina toe: je klant boekt op de **afrekenpagina van WooCommerce**, in dezelfde stap als het betalen.

## Tijdsloten kiezen bij het afrekenen

Als er een boekbaar product in de winkelwagen zit, toont de afrekenpagina **Kies je tijdsloten** (of **Kies je tijdslot** als het product
één tijdslot per bestelling toestaat):

- een **dagenstrook** met het aantal vrije tijdsloten per dag — gesloten dagen zijn gemarkeerd;
- de **vrije tijdsloten** van de geselecteerde dag;
- **Je selectie**, met de prijs en een knop om elk tijdslot te verwijderen.

Tijden verschijnen in de tijdnotatie van je site, in te stellen onder **Instellingen → Algemeen** (bijvoorbeeld *2:00 pm* of *14:00*).

![De tijdkiezer bij het afrekenen, nog niets gekozen](/img/docs/checkout/picker-empty-en.webp)

Klanten kunnen één of meer tijdsloten kiezen, ook op **verschillende dagen**, tot het maximum van het product. Bij prijzen per tijdslot
volgt de hoeveelheid in de winkelwagen het aantal gekozen tijdsloten — de klant past de hoeveelheid niet zelf aan.

![Twee uur gekozen](/img/docs/checkout/picker-two-hours-en.webp)

Als de klant op **Bestelling plaatsen** drukt zonder een tijdslot te kiezen, toont de kiezer **Kies een dag en tijdslot voor je boeking.**,
scrolt hij in beeld en krijgt hij de focus.

![De melding als er geen tijdslot is gekozen](/img/docs/checkout/picker-error-en.webp)

### Resterende plaatsen {#seats}

Als het product een [capaciteit](../02-configuration/bookable-product.md#capacity) van meer dan één plaats heeft, toont elk tijdslot hoeveel
plaatsen nog vrij zijn, bijvoorbeeld **nog 2 plaatsen**. Een tijdslot waarvan alle plaatsen bezet zijn, wordt niet meer aangeboden. Met de standaard
capaciteit van één ziet de kiezer eruit zoals hierboven beschreven.

![Een tijdslot met nog 2 plaatsen naast tijdsloten met nog 3 plaatsen](/img/docs/checkout/picker-seats-en.webp)

### Als een tijdslot intussen bezet raakt

Twee klanten kunnen naar hetzelfde vrije tijdslot kijken (of naar de laatste vrije plaats van een tijdslot). Wie als eerste de bestelling plaatst, krijgt het; de
tweede ziet dat een van zijn tijdsloten zojuist bezet is geraakt, de vrije tijdsloten worden vernieuwd en **zijn gegevens blijven ingevuld**, zodat hij
alleen opnieuw hoeft te kiezen.

### Vragen

Heeft de dienst [boekingsvragen](../02-configuration/booking-questions.md), dan verschijnt onder de tijdkiezer een sectie met de naam **Een paar vragen**.
Verplichte vragen moeten worden beantwoord voordat de bestelling kan worden geplaatst.

## Terwijl de klant betaalt {#while-paying}

| Betaling | Wat er met het tijdslot gebeurt |
|---|---|
| Kaart (bijvoorbeeld PayTR) | Tijdelijk geblokkeerd gedurende het betaalvenster voor kaartbetalingen (Temzilo → Werktijden, standaard 45 minuten). Bij een mislukte betaling blijft de tijdelijke blokkering bestaan, zodat de klant het opnieuw kan proberen via de betaalpagina van de bestelling. Kaartbestellingen worden nooit automatisch geannuleerd. |
| Bankoverschrijving | Tijdelijk geblokkeerd tot de termijn voor de overschrijving (standaard 24 uur). Als het geld niet binnenkomt, wordt de bestelling geannuleerd en komt het tijdslot weer vrij. |
| Betalen ter plaatse, gratis bestellingen | Direct bevestigd. |

Een klant die al meerdere bestellingen heeft die op betaling wachten, wordt gevraagd die eerst af te ronden voordat hij meer boekt.

## Na de bestelling

De orderbevestigingspagina en **Mijn account → Bestellingen** tonen een **afspraakkaart** voor elk geboekt tijdslot, met de datum, tijd,
tijdzone, dienst en de status ervan (bijvoorbeeld *Wacht op betaling, je tijdslot wordt tijdelijk vastgehouden*). Bevestigde afspraken bieden een
**kalenderbestand (.ics)** en een link naar **Google Calendar**.

![De afspraakkaarten op de orderbevestigingspagina](/img/docs/checkout/order-received-en.webp)

Als je [wijzigingen door klanten](../02-configuration/customer-changes.md) toestaat, biedt de kaart tot de deadline ook **Tijd wijzigen** en **Afspraak annuleren** aan; gasten drukken eerst op **Stuur me een link**.

De klant ontvangt ook e-mails: boeking bevestigd, een herinnering vóór de afspraak, tijd gewijzigd en boeking geannuleerd — zie
[Instellingen en e-mails](../02-configuration/settings.md#emails).
