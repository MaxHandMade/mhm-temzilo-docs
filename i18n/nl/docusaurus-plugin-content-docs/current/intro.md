---
sidebar_position: 1
title: "Wat is MHM Temzilo?"
description: "Verkoop dienstafspraken in je eigen WooCommerce-winkel. Klanten kiezen hun tijdstip direct op de afrekenpagina."
---

# Wat is MHM Temzilo?

MHM Temzilo maakt van een WooCommerce-product een **boekbare dienst**: een consult, een privéles, een therapiesessie, een
coachingsgesprek, een groepsles. Je klant kiest een dag en een of meer tijdsloten **op de WooCommerce-afrekenpagina** en
betaalt de bestelling in één stap. Zolang de betaling openstaat, geldt er een tijdelijke blokkering op het tijdslot, zodat een tijdslot nooit door meer
klanten wordt geboekt dan het product toestaat — standaard één, of tot 50 als je een [capaciteit](./02-configuration/bookable-product.md#capacity) instelt.

![De tijdkiezer op de WooCommerce-afrekenpagina, met twee gekozen uren](/img/docs/checkout/picker-two-hours-en.webp)

## Zo verloopt een boeking

1. **De klant voegt je dienst toe aan de winkelwagen** en gaat naar de afrekenpagina.
2. **Op de afrekenpagina kiest de klant een dag en een of meer tijdsloten.** Tijdsloten kunnen op verschillende dagen liggen. Met prijs per tijdslot
   volgt het aantal in de winkelwagen het aantal gekozen tijdsloten.
3. **De klant plaatst de bestelling.** Temzilo blokkeert de gekozen tijdsloten tijdelijk terwijl de betaling wordt afgerond:
   - **Kaartbetaling:** het tijdslot blijft geblokkeerd gedurende de termijn voor kaartbetaling (standaard 45 minuten).
   - **Bankoverschrijving:** het tijdslot blijft geblokkeerd tot de deadline voor de overschrijving (standaard 24 uur). Als er geen betaling binnenkomt, wordt de bestelling
     geannuleerd en komt het tijdslot weer vrij.
   - **Ter plaatse betalen** en gratis bestellingen: de afspraak wordt direct bevestigd.
4. **De afspraak wordt bevestigd** en de klant ontvangt een e-mail met een agendabestand. De klant ziet de afspraken ook
   op de bestelpagina en in *Mijn account*.
5. **Je beheert alles in WordPress:** Temzilo → Afspraken toont de afspraken van vandaag, komende, eerdere en geannuleerde afspraken. Je kunt
   het tijdstip wijzigen, annuleren of handmatig afspraken toevoegen.

## Voor wie is het bedoeld?

Iedereen die tijd verkoopt: consultants, bijlesdocenten en leraren, klinieken en therapeuten, coaches. Eén winkel kan meerdere boekbare
producten hebben, elk met een eigen duur, prijs, aantal tijdsloten per bestelling en capaciteit — één klant per tijdslot voor een privé-
sessie, meerdere voor een groepsles of cursus.

## Volgende stappen

- [Installeer Temzilo](./01-getting-started/installation.md) en controleer de vereisten.
- [Doorloop de installatiewizard](./01-getting-started/setup-wizard.md) — dat duurt maar een paar minuten.
