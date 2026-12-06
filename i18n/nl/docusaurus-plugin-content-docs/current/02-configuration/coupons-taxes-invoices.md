---
sidebar_position: 6
title: "Kortingsbonnen, belastingen en facturen"
description: "Hoe WooCommerce-kortingsbonnen werken met afspraken en wat er gebeurt als je een bestelling terugbetaalt."
---

# Kortingsbonnen, belastingen en facturen

Temzilo verkoopt de tijd als een gewoon WooCommerce-product, dus prijzen, kortingsbonnen en terugbetalingen zijn van WooCommerce. Deze pagina somt op wat is gecontroleerd en hoe het zich gedraagt.

## Kortingsbonnen

| Kortingsbon | Wat er gebeurt |
|---|---|
| **Percentagekorting** (winkelwagen) | Wordt toegepast op de prijs van de gekozen tijden. Bij een prijs van 100 per tijd, drie tijden en een bon van 20 % is het totaal 3 × 100 × 0,8 = 240. De drie tijden worden zoals gewoonlijk vastgehouden. |
| **Vaste productkorting** | WooCommerce vermenigvuldigt die met de hoeveelheid. Bij de prijsstelling *Per tijdslot* is de hoeveelheid het aantal gekozen tijden, dus de korting geldt **één keer per tijd, niet één keer per bestelling**: 10 korting bij drie tijden is 30 korting (totaal 270 bij een prijs van 100). |
| **100 % korting** | De bestelling is gratis en de afspraak wordt **meteen bevestigd**. |

Voegt de klant een tijd toe of haalt hij er een weg terwijl er een bon in de winkelwagen zit, dan wordt de korting opnieuw berekend en wordt de eerder vastgehouden tijd vrijgegeven.

## Belastingen en facturen

Temzilo berekent geen belastingen en maakt geen facturen: prijs, belasting en factuur komen van WooCommerce en van de factuurplugin die je gebruikt. Doe een testboeking en controleer de factuur die je plugin maakt voordat je gaat verkopen.

## Terugbetalingen {#refunds}

Als je een bestelling in WooCommerce **volledig terugbetaalt**, wordt de afspraak geannuleerd, komt de tijd weer vrij en ontvangt de klant één annulerings-e-mail voor de bestelling. De eigen annulering van een klant betaalt de bestelling nooit terug en wijzigt haar nooit, zie
[Wijzigingen door klanten](./customer-changes.md#cancelling-does-not-touch-the-order).
