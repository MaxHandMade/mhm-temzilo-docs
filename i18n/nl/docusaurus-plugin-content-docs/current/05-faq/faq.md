---
sidebar_position: 1
title: "Veelgestelde vragen"
description: "Klassieke afrekenpagina, tijdzonewaarschuwingen, betaalmethoden, capaciteit, tijdelijke blokkeringen, e-mails en verwijderen."
---

# Veelgestelde vragen

## De tijdkiezer verschijnt niet bij het afrekenen {#picker-missing}

Controleer twee dingen:

1. **De afrekenpagina gebruikt het afrekenblok.** De klassieke afrekenpagina (shortcode `[woocommerce_checkout]`) kan geen boekbare
   diensten verkopen; Temzilo toont een waarschuwing in de WordPress-beheeromgeving als deze wordt gebruikt. Open de afrekenpagina in de editor, selecteer het blok Klassieke
   afrekenpagina en kies **Omzetten naar blokken**.
2. **Het product in de winkelwagen is boekbaar:** **Boekbaar product** is aangevinkt op het Temzilo-tabblad van het product.

## Een klant ziet geen vrije tijdsloten {#no-free-times}

De kiezer biedt alleen tijdsloten aan die binnen de werktijden van de dienst vallen, niet gesloten zijn voor die datum, nog niet volgeboekt zijn en binnen de
boekingsperiode vallen: van **Vroegste boeking** (standaard 24 uur vooruit) tot **Laatste boeking** (standaard 14 dagen vooruit). Een lange productduur
vereist ook een tijdsbereik dat lang genoeg is om erin te passen. Controleer **Temzilo → Werktijden** en het Temzilo-tabblad van het product (de dienst kan [eigen tijden](../02-configuration/working-hours.md#service-hours) hebben).

## Kunnen meerdere klanten hetzelfde tijdslot boeken? {#capacity}

Ja. Standaard boekt één klant een tijdslot, maar je kunt er maximaal 50 toestaan: stel **Capaciteit (plaatsen per tijdslot)** in op het
Temzilo-tabblad van het product. Klanten zien dan hoeveel plaatsen er nog over zijn, en de afsprakenlijst toont geboekte en totale plaatsen. Zie
[Capaciteit](../02-configuration/bookable-product.md#capacity).

## Kunnen twee diensten op hetzelfde moment worden geboekt? {#two-services}

Nee. Twee verschillende diensten kunnen niet voor hetzelfde moment worden geboekt, ook niet als elk eigen werktijden heeft.

## Kan een dienst eigen werktijden hebben? {#service-hours}

Ja. Kies op de tab Temzilo van het product onder **Werktijden** voor **Eigen tijden voor deze dienst**. Zie [Diensten met eigen tijden](../02-configuration/working-hours.md#service-hours).

## De wizard zegt dat de tijdzone gecontroleerd moet worden {#time-zone}

Je site gebruikt een vaste UTC-afwijking (bijvoorbeeld UTC+3) in plaats van een stad. Een vaste afwijking houdt geen rekening met de overgang naar zomer- of wintertijd.
Kies je stad bij **Instellingen → Algemeen → Tijdzone**.

## De wizard zegt dat er geen betaalmethode is ingeschakeld {#no-payment-method}

Zonder betaalmethode kunnen klanten niet betalen. Schakel minstens één betaalmethode in bij **WooCommerce → Instellingen → Betalingen**. Bankoverschrijving, kaartbetalingen
en betalen ter plaatse werken allemaal met Temzilo.

## Wat is het verschil tussen "tijdelijk geblokkeerd" en "bevestigd"? {#held-vs-confirmed}

**Tijdelijk geblokkeerd** betekent dat de klant de bestelling heeft geplaatst en aan het betalen is: niemand anders kan het tijdslot nemen (of, bij een capaciteit groter dan één,
zijn of haar plaats), maar de afspraak is nog niet geboekt. Zodra de betaling binnenkomt, wordt deze **Bevestigd**. Komt de betaling niet binnen de blokkeringstijd binnen, dan komt het tijdslot weer vrij. Zie
[Wat je klanten zien](../03-daily-use/customer-checkout.md#while-paying).

## Een klant zegt niet te kunnen boeken: "te veel boekingen wachten op betaling" {#too-many-holds}

Om te voorkomen dat één bezoeker veel tijdsloten blokkeert zonder te betalen, beperkt Temzilo hoeveel onbetaalde boekingen tegelijk kunnen wachten. De klant
moet eerst zijn of haar eerdere onbetaalde bestellingen afronden, of het opnieuw proberen nadat die tijdelijke blokkeringen zijn verlopen.

## Klanten ontvangen de e-mails niet {#emails}

De e-mails van Temzilo zijn WooCommerce-e-mails. Controleer of elke e-mail is ingeschakeld bij **WooCommerce → Instellingen → E-mails** en of je site
überhaupt e-mail kan versturen (komen de eigen bestellingsmails van WooCommerce aan?). Veel hostingproviders vereisen een SMTP-plugin voor betrouwbare bezorging.

## Wat gebeurt er met mijn gegevens als ik de plugin verwijder? {#uninstall}

Standaard worden ze **bewaard**: afspraken, werktijden en instellingen blijven in de database staan, en je vindt ze terug als je
Temzilo later opnieuw installeert. Wil je alles verwijderen wanneer je de plugin verwijdert, vink dan eerst **Alle Temzilo-gegevens verwijderen wanneer de plugin wordt verwijderd** aan op
**Temzilo → Instellingen**. WooCommerce-bestellingen worden nooit verwijderd.

## Kunnen klanten hun afspraak wijzigen of annuleren? {#customer-changes}

Alleen als jij het toestaat. Schakel de wijzigingen door klanten in onder **Temzilo → Instellingen** en stel dan de grensuren en het aantal wijzigingen in. Ingelogde klanten gebruiken de knoppen op hun bestelpagina; gasten drukken op
**Stuur me een link** en krijgen per e-mail een eenmalige link die 30 minuten geldig is. Een annulering door een klant geeft de tijd vrij, maar wijzigt nooit de WooCommerce-bestelling en betaalt niets terug: betaal haar terug in WooCommerce als je wilt.
Zie [Wijzigingen door klanten](../02-configuration/customer-changes.md).

## Werkt Temzilo met kortingsbonnen? {#coupons}

Ja, voor de gevallen die op de [pagina over kortingsbonnen](../02-configuration/coupons-taxes-invoices.md) staan: percentagebonnen en bonnen met een vast bedrag per product worden door WooCommerce op de prijs toegepast. Een bon met een vast bedrag per product volgt de regel van WooCommerce: de korting wordt met de hoeveelheid vermenigvuldigd, hier het aantal gekozen tijden, en geldt dus één keer per tijd en niet één keer per bestelling. Een bon van 100 % maakt de bestelling gratis en de afspraak wordt meteen bevestigd. Zie [Kortingsbonnen, belastingen en facturen](../02-configuration/coupons-taxes-invoices.md).

## Ik heb de e-mailsjablonen in mijn thema aangepast. Verschijnen de boekingsantwoorden? {#email-templates}

Pas als je het nieuwe sjabloon kopieert. Je overschreven sjablonen blijven werken, maar de antwoorden worden afgedrukt door het bijgewerkte bestand `mhmtemzilo-booking-details.php` (HTML en platte tekst) in de map
`templates/emails/` van de plugin. Kopieer het opnieuw naar de map `woocommerce/emails/` van je thema en pas je wijzigingen opnieuw toe.

## Waar kan ik hulp vragen? {#help}

Op het [MHM Temzilo-supportforum](https://wordpress.org/support/plugin/mhm-temzilo/) op WordPress.org. Zie
[Hulp krijgen](../04-support/support.md) voor wat je moet vermelden.
