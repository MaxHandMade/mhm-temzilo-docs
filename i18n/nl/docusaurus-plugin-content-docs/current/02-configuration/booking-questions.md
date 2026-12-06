---
sidebar_position: 5
title: "Boekingsvragen"
description: "Stel per dienst tot 10 korte vragen bij het afrekenen, en hoe de antwoorden worden getoond, geëxporteerd, gewist en bewaard."
---

# Boekingsvragen

Sommige diensten hebben vooraf wat informatie nodig: *Welke kamer?*, *Is er een lift?*, *Is er iets wat we moeten weten?* Met **boekingsvragen** stel je per dienst tot **10 korte vragen**.
Klanten beantwoorden ze bij het afrekenen, direct onder de tijdkiezer, in een sectie met de naam **Een paar vragen**.

## Vragen aan een dienst toevoegen

Open het boekbare product en ga naar het tabblad **Temzilo**. Druk onder **Vragen voor de klant** op **Vraag toevoegen** en kies een type:

| Type | Wat de klant ziet | Grenzen |
|---|---|---|
| **Korte tekst** | Een veld van één regel | Tot 1000 tekens (standaard 500). |
| **Lange tekst** | Een veld van meerdere regels | Tot 2000 tekens (standaard 1000). |
| **Keuze** | Een lijst waaruit één antwoord wordt gekozen | 2 tot 20 opties, één per regel, elk tot 100 tekens. |
| **Selectievakje** | Eén vakje | Indien *verplicht*, moet het zijn aangevinkt (bijvoorbeeld om een voorwaarde te bevestigen). |

Elke vraag heeft de vraagtekst (tot 190 tekens), een optionele **Hulptekst** (tot 300 tekens) en het vinkje **Verplicht**. Gebruik de pijlen om te herordenen en **Verwijderen** om er een te wissen.
Sla het product op zoals gewoonlijk.

Goed om te weten:

- Een dienst heeft tot **10** vragen, en het **Max. aantal tekens** van alle tekstvragen samen mag hoogstens 8000 zijn.
- Ongeldige instellingen worden bij het opslaan van het product geweigerd en er verandert niets.
- Een klant die een verplichte vraag leeg laat of een te lang antwoord verstuurt, wordt bij het afrekenen met een melding tegengehouden.
- De vragen worden één keer per bestelling gesteld, ook als de bestelling meerdere tijden heeft. Betaalt een klant de bestelling later via de betaalpagina, dan worden de al gegeven antwoorden gebruikt.
- Verandert een vraag later, dan veranderen de al gegeven antwoorden niet: elk antwoord wordt opgeslagen samen met de vraagtekst die de klant zag.

## Vraag niet naar gevoelige informatie

Antwoorden zijn **persoonsgegevens**. Vraag alleen wat je nodig hebt om de dienst te leveren. Vraag in het bijzonder **niet naar gezondheidsgegevens of andere bijzondere categorieën persoonsgegevens**
(bijvoorbeeld allergieën, ziektes, religie of politieke opvattingen), en ook niet naar betaalgegevens of identiteitsnummers. Boekingsvragen zijn bedoeld voor praktische details. Heeft je dienst echt
gevoelige informatie nodig, verzamel die dan via een kanaal dat daarvoor is bedoeld en dat je mag gebruiken.

## Waar de antwoorden verschijnen

- Onder **Temzilo → Afspraken**, in het afspraakdetail onder **Antwoorden van de klant**.
- In het Temzilo-vak van het **bestelscherm**.
- In de afspraak-e-mails aan de winkel en aan de klant (niet in de eigen bestel-e-mails of facturen van WooCommerce).
- Op de **afspraakkaart** van de klant onder **Je antwoorden**.
- In het bestand **CSV exporteren**, in een kolom **Antwoorden** aan het einde, in de vorm `Vraag: antwoord | Vraag: antwoord`.

:::note
Als je de e-mailsjablonen in je thema hebt aangepast, moet je kopie van `mhmtemzilo-booking-details.php` worden bijgewerkt om de antwoorden te tonen. Overschreven sjablonen blijven werken, maar drukken
de nieuwe regels pas af zodra je het bijgewerkte bestand van de plugin opnieuw kopieert en je wijzigingen opnieuw toepast.
:::

## Privacy: opslag, export, wissen en bewaartermijn {#privacy}

- **Opgeslagen** worden ze bij de bestelling en bij elke afspraak van de bestelling, op dezelfde manier. Ze komen in geen enkele cache.
- **Geëxporteerd** worden ze met de WordPress-export van persoonsgegevens (**Gereedschap → Persoonsgegevens exporteren**). Antwoorden van bestellingen zonder afspraak worden ook meegenomen.
- **Gewist** worden ze met het WordPress-wisgereedschap (**Gereedschap → Persoonsgegevens wissen**) en wanneer een bestelling wordt gewist met de eigen privacytools van WooCommerce. Beide verwijderen de antwoorden
  van de afspraak en van de bestelling.
- **Bewaard** worden ze even lang als de persoonlijke gegevens van de afspraak: na **Persoonlijke details bewaren gedurende** (**Temzilo → Instellingen**, standaard 24 maanden) worden de antwoorden samen met naam,
  e-mail en telefoon verwijderd. Datum, dienst en status blijven voor de statistieken.
- **Alle Temzilo-gegevens verwijderen wanneer de plugin wordt verwijderd** verwijdert ook de antwoorden die op bestellingen zijn opgeslagen. De afspraakregel bij de bestelling (datum en tijd) blijft als bestelgeschiedenis staan.
  Verwijder de plugin terwijl WooCommerce actief is, zodat de antwoorden via WooCommerce kunnen worden verwijderd.

:::caution
De 24 maanden zijn een standaardwaarde van de plugin, geen juridisch advies. **Controleer de bewaarplichten in jouw land** (bijvoorbeeld voor verkoop op afstand of fiscale administratie) en stel de termijn daarop af.
Temzilo voegt geen juridische tekst voor je toe.
:::
