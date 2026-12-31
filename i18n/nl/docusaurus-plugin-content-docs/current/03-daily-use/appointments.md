---
sidebar_position: 2
title: "Afspraken beheren"
description: "De afsprakenlijst, de afspraakdetails, handmatig afspraken toevoegen, tijden wijzigen, annuleren en exporteren."
---

# Afspraken beheren

## De afsprakenlijst

**Temzilo → Afspraken** opent met vier tellers — **Vandaag**, **Deze week**, **Wacht op overschrijving** en **Ter plaatse betalen** — en de
lijst in vier tabbladen: **Vandaag**, **Aankomend**, **Afgelopen** en **Geannuleerd**.

![Temzilo → Afspraken](/img/docs/admin/appointments-en.webp)

Elke rij toont de datum en tijd, de klant en het telefoonnummer, de dienst, de afspraakstatus, de betaalstatus en de bestelling.
Vanuit de rij kun je de afspraak **Openen**, de **Tijd wijzigen** of **Annuleren**. Alle tijden staan in de tijdzone van je site (weergegeven onder
de lijst).

### Geboekte plaatsen {#seats}

Voor producten met een [capaciteit](../02-configuration/bookable-product.md#capacity) van meer dan één plaats toont de lijst een
kolom **Geboekt**: de geboekte en totale plaatsen van dat tijdslot, bijvoorbeeld **1 / 3**. De kolom verschijnt zodra een vermelde
afspraak bij een tijdslot met meer dan één plaats hoort; met overal capaciteit één ziet de lijst er uit zoals hierboven. Elke klant die een plaats boekt,
heeft een eigen afspraakrij.

![De kolom Geboekt in de afsprakenlijst](/img/docs/admin/appointments-capacity-en.webp)

### Statussen

- **Tijdelijk geblokkeerd** — de klant is aan het betalen; het tijdslot (of diens plaats) wordt voor hem vastgehouden.
- **Bevestigd** — geboekt.
- **Voltooid** / **Niet verschenen** — door jou gemarkeerd na de afspraak.
- **Geannuleerd**.
- **Verlopen** — de betaling is niet binnen de blokkeringstijd binnengekomen; het tijdslot is weer vrijgegeven.
- **Conflict** — er kwam een late betaling binnen, maar het tijdslot was al bezet (zie [hieronder](#conflicts)).

## De afspraakdetails

Klik op **Openen** om de klant, dienst, locatie, bestelling, het aantal gebruikte wijzigingen en de volledige **Geschiedenis** van de
afspraak te zien.

![De details van een afspraak](/img/docs/admin/appointment-detail-en.webp)

Vanaf hier kun je:

- **Tijd wijzigen** — kies een nieuwe dag en tijd. Het nieuwe tijdslot wordt eerst vastgezet en daarna wordt het oude vrijgegeven, zodat niemand het
  tussendoor kan pakken. Vink **Nieuwe tijd naar de klant e-mailen** aan om de e-mail *Boekingstijd gewijzigd* te versturen, en **Als wijziging meetellen**
  wanneer de klant erom heeft gevraagd: dat verbruikt een van de online wijzigingen van de klant.
- **Als voltooid markeren** of **Als niet verschenen markeren** na de afspraak.
- **Afspraak annuleren…** — het tijdslot komt weer vrij (een *Conflict*-afspraak heeft nooit een tijdslot vastgehouden, dus er komt niets vrij).
- Voor een bestelling met bankoverschrijving die op betaling wacht, **het betaalvenster verlengen**.
- **Antwoorden van de klant** op je [boekingsvragen](../02-configuration/booking-questions.md), als de dienst die heeft.

Als een klant zijn eigen afspraak verplaatst of annuleert (zie [Wijzigingen door klanten](../02-configuration/customer-changes.md)), staat in de geschiedenis *door de klant* en ontvang je een e-mail. Dat een klant annuleert, wijzigt de WooCommerce-bestelling niet.

Na een annulering staat in de bestelnotitie hoe het met de betaling zit: de klant heeft betaald, zou ter plaatse betalen of heeft niets betaald. Heeft de klant geannuleerd, dan staat hetzelfde in de e-mail aan de winkel. Bij een betaalde afspraak noemen ze ook het aandeel in de bestelling (na kortingen, inclusief btw) als dat te berekenen is, en de pagina van de afspraak toont de tekst met de link **Bestelling openen** totdat je terugbetaalt. Temzilo verplaatst nooit geld: gebruik de terugbetaalknop in de WooCommerce-bestelling. De hele bestelling terugbetalen annuleert alle afspraken ervan.

## Handmatig een afspraak toevoegen

Voor telefonische boekingen of klanten die zonder afspraak binnenlopen, klik je op **+ Afspraak toevoegen**, kies je de dienst en een vrij tijdslot en vul je de naam van de klant
(verplicht), het telefoonnummer en het e-mailadres in.
De afspraak wordt aangemaakt zonder WooCommerce-bestelling en gemarkeerd als **Handmatig**.

## Exporteren

**CSV exporteren** downloadt de lijst. Het bestand opent correct in Excel met Turkse instellingen (UTF-8, scheidingsteken `;`) en cellen worden
beveiligd tegen spreadsheetformules.

De antwoorden op boekingsvragen staan in het CSV-bestand in de kolom **Antwoorden**.

## Importeren uit een CSV-bestand {#import}

Stap je over van een ander boekingsprogramma of een spreadsheet? Klik naast **CSV exporteren** op **CSV importeren** en neem je komende afspraken in drie stappen over.

1. **Bestand en kolommen.** Kies een CSV-bestand (hoogstens 2 MB en 2.000 rijen, kolomnamen in de eerste rij). Heb je een Excel-bestand, sla het dan eerst op als CSV. Het bestand heeft een datum, begintijd, dienst en naam van de klant nodig; telefoon, e-mail, eindtijd en status zijn optioneel. Controleer wat elke kolom bevat, bij welke van je diensten elke naam in het bestand hoort en wat er met statussen moet gebeuren die Temzilo niet kent.
2. **Controle.** Er wordt nog niets toegevoegd. Je ziet hoeveel rijen worden toegevoegd en bij de andere de reden: buiten de werktijden, tijdslot bezet, datum niet leesbaar, enzovoort.
3. **Resultaat.** Download de rijen die niet zijn toegevoegd, corrigeer wat je nodig hebt en importeer dat bestand. Afspraken die al in de agenda staan, worden niet dubbel toegevoegd.

Goed om te weten:

- Alleen komende afspraken worden toegevoegd; afspraken uit het verleden worden overgeslagen.
- Er worden geen bevestigingsmails verzonden. Een vakje in de tweede stap bepaalt of klanten de herinnering en e-mails over latere wijzigingen krijgen.
- Klanten komen alleen mee met hun afspraak: er worden geen accounts en geen klantenlijst aangemaakt.
- Het bestand wordt in je browser gelezen en niet op de server bewaard.

**Import ongedaan maken** verwijdert de toegevoegde afspraken en geeft hun tijdsloten weer vrij. Afspraken die sindsdien zijn gewijzigd of al zijn begonnen, blijven staan. De laatste import kan 30 dagen lang ongedaan worden gemaakt door degene die hem heeft gedaan.

## Late betalingen en conflicten {#conflicts}

Soms komt een betaling binnen nadat de tijdelijke blokkering is verlopen. Als het tijdslot nog vrij is, boekt Temzilo het opnieuw. Als iemand anders het
intussen heeft genomen, wordt de afspraak gemarkeerd als conflict en ontvangt de winkel de e-mail **Boekingsconflict**: betaal de bestelling terug of stel
handmatig een nieuwe tijd in.

Hetzelfde gebeurt als een volledig terugbetaalde bestelling weer actief wordt: de tijd wordt niet vanzelf opnieuw geboekt. Heeft de klant opnieuw betaald, stel dan een tijd in; annuleer anders de afspraak. Na een gedeeltelijke terugbetaling vraagt Temzilo het je alleen als niet duidelijk is welke tijden de klant houdt.
