---
sidebar_position: 2
title: "Boekbaar product"
description: "Maak een WooCommerce-product boekbaar en stel de lengte, het aantal tijdslots per bestelling, de capaciteit, de prijs, de werktijden en de boekingsperiode in."
---

# Boekbaar product

Elk **eenvoudig** of **variabel** WooCommerce-product kan als afspraken worden verkocht. De installatiewizard maakt er een voor je aan of bereidt er een voor;
voor meer producten, of om een product te verfijnen, open je het product en ga je naar **Productgegevens → Temzilo**.

![Het tabblad Temzilo in Productgegevens](/img/docs/admin/product-tab-en.webp)

## Velden

| Veld | Wat het doet |
|---|---|
| **Boekbaar product** | Schakelt boeken in voor dit product. De tijdkiezer verschijnt bij het afrekenen wanneer het product in de winkelwagen zit. |
| **Lengte tijdslot (minuten)** | Hoe lang één afspraak duurt. Een veelvoud van 15, van 15 tot 480 (8 uur). |
| **Minimum aantal tijdslots** / **Maximum aantal tijdslots** | Hoeveel tijdslots een klant in één bestelling kan boeken, van 1 tot 10 (minimum ≤ maximum). Voor sessies van 2–3 uur stel je het maximum in op 3 en gebruik je de prijsberekening *Per tijdslot*. |
| **Capaciteit (plaatsen per tijdslot)** | Hoeveel klanten hetzelfde tijdslot kunnen boeken, van 1 tot 50. Leeg betekent 1. Zie [Capaciteit](#capacity). |
| **Prijs** | **Per tijdslot** — de productprijs geldt voor één tijdslot; het aantal in de winkelwagen volgt het aantal gekozen tijdslots. **Vast (één tijdslot)** — één prijs voor één afspraak. |
| **Locatie** | Optioneel. Wordt bij de afspraak getoond (bijvoorbeeld een adres of "Online"). |
| **Vroegste boeking (uren vooruit)** | Optioneel. Laat leeg om de algemene regel onder Temzilo → Werktijden te gebruiken. |
| **Laatste boeking (dagen vooruit)** | Optioneel, 1 tot 62. Laat leeg om de algemene regel te gebruiken. |
| **Annulerings- en wijzigingsbeleid** | Optioneel. Laat leeg om het algemene beleid uit Temzilo → Instellingen te gebruiken. |
| **Werktijden** | **Algemene werktijden** (standaard) of **Eigen tijden voor deze dienst**. Zie [Diensten met eigen tijden](./working-hours.md#service-hours). |
| **Wijzigingen door klanten** | Optioneel. Sta online wijzigingen voor deze dienst toe of verbied ze, en stel eigen grensuren in. Zie [Wijzigingen door klanten](./customer-changes.md). |
| **Vragen voor de klant** | Optioneel. Tot 10 korte vragen bij het afrekenen. Zie [Boekingsvragen](./booking-questions.md). |

Als een waarde niet geldig is (bijvoorbeeld een lengte van 50 of 600 minuten), toont WooCommerce bovenaan de productpagina een foutmelding — voor
de lengte: *Temzilo: de lengte van het tijdslot moet een veelvoud van 15 minuten zijn (15 tot 480).* — en wordt geen enkel Temzilo-veld opgeslagen, zodat
het product zijn vorige instellingen behoudt.

## Capaciteit {#capacity}

Standaard hoort een tijdslot bij één klant: zodra het geboekt is, kan niemand anders het kiezen. Voor een groepsles, een cursus of een
workshop stel je **Capaciteit (plaatsen per tijdslot)** in op het aantal klanten dat hetzelfde tijdslot kan boeken — tot 50.

![Het capaciteitsveld op het tabblad Temzilo, ingesteld op 3](/img/docs/admin/product-capacity-en.webp)

Met meer dan één plaats:

- toont de tijdkiezer bij het afrekenen onder elk tijdslot hoeveel plaatsen er nog vrij zijn (bijvoorbeeld **nog 2 plaatsen**). Een tijdslot waarvan alle plaatsen
  bezet zijn, wordt niet meer aangeboden. Zie [Wat je klanten zien](../03-daily-use/customer-checkout.md#seats).
- toont **Temzilo → Afspraken** een kolom **Geboekt** met het aantal geboekte en het totale aantal plaatsen van elk tijdslot (bijvoorbeeld **1 / 3**). Zie
  [Afspraken beheren](../03-daily-use/appointments.md#seats).

**De capaciteit later wijzigen:**

- **Verlagen annuleert nooit bestaande boekingen.** Als een komend tijdslot al meer boekingen heeft dan de nieuwe capaciteit, meldt een waarschuwing
  op de productpagina dit na het opslaan: de bestaande boekingen blijven behouden en dat tijdslot neemt geen nieuwe boekingen aan totdat er plaatsen
  vrijkomen.
- **Verhogen geldt voor tijdslots die nog geen boekingen hebben.** Een tijdslot dat al boekingen heeft, behoudt het aantal plaatsen waarmee het
  geboekt werd.

Een capaciteit buiten 1 tot 50 (of geen geheel getal) wordt niet opgeslagen: WooCommerce toont *Temzilo: de capaciteit moet een geheel getal
van 1 tot 50 zijn.* en geen enkel Temzilo-veld wordt opgeslagen.

## Prijs

De prijs is de normale WooCommerce-prijs van het product. Met de prijsberekening **Per tijdslot** is het de prijs van één tijdslot: een klant die
drie tijdslots boekt, betaalt drie keer de prijs. Een prijs van 0 is toegestaan (bijvoorbeeld voor een gratis eerste consult).

## Alle boekbare producten in één overzicht

**Temzilo → Instellingen → Boekbare producten** toont elk boekbaar product met de lengte, het aantal uren per bestelling en de prijsberekening, en linkt
naar het Temzilo-tabblad van elk product.
