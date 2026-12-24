---
sidebar_position: 2
title: "Setup-wizard"
description: "De vijf stappen van de Temzilo setup-wizard en wat elke stap opslaat."
---

# Setup-wizard

De wizard opent direct nadat je Temzilo hebt geactiveerd. Het duurt ongeveer drie minuten en elk antwoord kun je later nog wijzigen. Je kunt
op elk moment stoppen met **Later afmaken**; je voortgang wordt per stap opgeslagen.

![Het welkomstscherm van de wizard](/img/docs/wizard/step-0-en.webp)

## Stap 1 — Dienst {#step-1}

Kies wat je verkoopt: **Advies**, **Les / training**, **Afspraak / sessie** of **Andere dienst**. Temzilo gebruikt je
keuze om lengtes en formuleringen voor te stellen. Kies daarna hoe lang één afspraak duurt: 30, 45, 60, 90 of 120 minuten, of **Anders…** voor elk veelvoud van
15 minuten van 15 tot 480 (8 uur).

De lengte die je hier kiest, is één "uur" dat je klant boekt. Klanten die langere sessies willen, kunnen er meerdere achter elkaar boeken — dat
sta je toe in stap 3.

![Stap 1: soort dienst en lengte van de afspraak](/img/docs/wizard/step-1-en.webp)

## Stap 2 — Werktijden {#step-2}

Begin met een kant-en-klaar patroon — **Werkdagen 9–18**, **Avonden 16–22, ma–za**, **Elke dag 10–20** of **Werkdagen met een
lunchpauze** — en pas daarna de dagen aan. Het paneel rechts laat zien wat je klanten bij het afrekenen zien en hoeveel afspraken
er in een dag en een week passen.

Minstens één dag moet open zijn om verder te gaan: een winkel zonder openingstijden heeft niets te verkopen.

Dit zijn je algemene werktijden. Later kan een afzonderlijke dienst [eigen tijden](../02-configuration/working-hours.md#service-hours) krijgen.

![Stap 2: werktijden met het klantvoorbeeld](/img/docs/wizard/step-2-en.webp)

## Stap 3 — Product {#step-3}

Bepaal wat de klant koopt:

- **Een nieuw product aanmaken** — voer een naam en de prijs van één uur in. Temzilo maakt een gepubliceerd, virtueel WooCommerce-product aan.
- **Een bestaand product gebruiken** — kies een van je producten en stel de prijs van één uur in. Als het product een concept of privé is,
  meldt de wizard dat het gepubliceerd wordt.

De prijs moet een geldig getal zijn; 0 is toegestaan (bijvoorbeeld voor een gratis eerste consult). Anders meldt de wizard **Voer een geldige
prijs in.**

Als het product dat je kiest **al boekbaar** is, behoudt het zijn eigen lengte, minimumaantal uren (nooit meer dan het maximum dat je kiest) en prijsstelling — de wizard opnieuw doorlopen zet
deze niet terug (alleen als je hieronder **Ja** antwoordt, wordt een product met een vaste prijs omgezet naar een prijs per uur). Wijkt de lengte af van die in stap 1, dan meldt de stap **Dit product behoudt zijn eigen lengte (… min). Wijzig deze
in het Temzilo-tabblad van het product.**, en het klantvoorbeeld en de samenvatting in stap 5 gebruiken de lengte van het product.

Beantwoord daarna **Kan een klant meer dan één uur tegelijk boeken?**

- **Nee, één uur** — één afspraak per bestelling, vaste prijs.
- **Ja** — de prijs wordt vermenigvuldigd met het aantal uren. Stel **Maximaal per bestelling** in (2 tot 10); de tabel hieronder toont de prijs voor
  elk aantal uren.

![Stap 3: product, prijs en uren per bestelling](/img/docs/wizard/step-3-en.webp)

## Stap 4 — Controle van het afrekenen {#step-4}

Temzilo controleert elke keer dat deze stap opent drie dingen:

- **Tijdzone** — een tijdzone op basis van een stad (bijvoorbeeld Europe/Istanbul) is prima. Een vaste UTC-afwijking (zoals +03:00) wordt gemarkeerd met
  **Controleer**, omdat die de overgang naar zomer- en wintertijd niet volgt. Wijzig dit in **Instellingen → Algemeen**.
- **Betaalmethode** — in WooCommerce moet minstens één betaalmethode ingeschakeld zijn. Is dat niet zo, dan meldt de rij **Schakel er een in via
  WooCommerce → Instellingen → Betalingen.**
- **Afrekenen-blok** — de afrekenpagina moet het Afrekenen-blok gebruiken. Doet ze dat niet, dan opent de knop **De afrekenpagina omzetten naar
  blokken** de pagina-editor: selecteer het klassieke Afrekenen-blok en kies **Omzetten naar blokken**.

Elke rij die aandacht nodig heeft, heeft een link **Zo los je het op** naar het bijbehorende antwoord in de [FAQ](../05-faq/faq.md) (opent in een nieuw
tabblad). Items gemarkeerd met **Controleer** houden je niet tegen; je kunt verdergaan of kiezen voor **Dit doe ik later**.

![Stap 4: de controle van het afrekenen](/img/docs/wizard/step-4-en.webp)

## Stap 5 — Klaar {#step-5}

Een samenvatting van je dienst, werktijden, product en afrekenpagina. **Wijzigen** brengt je terug naar die stap (de rij voor het afrekenen heeft
deze knop alleen als er iets aandacht nodig heeft). Gebruik vóór je
eerste klant **Probeer een boeking** (opent je productpagina in een nieuw tabblad) om zelf een testafspraak te boeken: zie hoe het tijdslot
sluit en de e-mails binnenkomen.

Onderaan opent **Gids voor de eerste setup** deze pagina in een nieuw tabblad.

![Stap 5: samenvatting](/img/docs/wizard/step-5-en.webp)

## De setup-checklist

Zolang de drie verplichte onderdelen — werktijden, afrekenpagina en een boekbaar product — niet klaar zijn, toont **Temzilo → Afspraken**
een checklist boven de lijst. Deze verdwijnt vanzelf zodra de setup voltooid is, of je kunt hem verbergen.

Werktijden gelden ook als klaar wanneer de algemene tijden leeg zijn, maar een gepubliceerd boekbaar product eigen tijden heeft. Bij het onderdeel staat dan **Per dienst ingesteld**.

![De setup-checklist op de pagina Afspraken](/img/docs/checklist/checklist-en.webp)

## De wizard opnieuw doorlopen

Ga naar **Temzilo → Instellingen** en klik op **Setup-wizard openen**. De wizard start met je huidige instellingen en met je bestaande
boekbare product geselecteerd. Een bestaand boekbaar product behoudt zijn eigen lengte, minimumaantal uren en prijsstelling (zie
[stap 3](#step-3)).
