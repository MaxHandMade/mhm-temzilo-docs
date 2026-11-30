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

De kiezer biedt alleen tijdsloten aan die binnen je werktijden vallen, niet gesloten zijn voor die datum, nog niet volgeboekt zijn en binnen de
boekingsperiode vallen: van **Vroegste boeking** (standaard 24 uur vooruit) tot **Laatste boeking** (standaard 14 dagen vooruit). Een lange productduur
vereist ook een tijdsbereik dat lang genoeg is om erin te passen. Controleer **Temzilo → Werktijden** en het Temzilo-tabblad van het product.

## Kunnen meerdere klanten hetzelfde tijdslot boeken? {#capacity}

Ja. Standaard boekt één klant een tijdslot, maar je kunt er maximaal 50 toestaan: stel **Capaciteit (plaatsen per tijdslot)** in op het
Temzilo-tabblad van het product. Klanten zien dan hoeveel plaatsen er nog over zijn, en de afsprakenlijst toont geboekte en totale plaatsen. Zie
[Capaciteit](../02-configuration/bookable-product.md#capacity).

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

## Waar kan ik hulp vragen? {#help}

Op het [MHM Temzilo-supportforum](https://wordpress.org/support/plugin/mhm-temzilo/) op WordPress.org. Zie
[Hulp krijgen](../04-support/support.md) voor wat je moet vermelden.
