---
sidebar_position: 3
title: "Instellingen en e-mails"
description: "Overzicht van boekbare producten, annuleringsbeleid, persoonsgegevens en de afspraak-e-mails."
---

# Instellingen en e-mails

**Temzilo → Instellingen** verzamelt alles wat niet aan werktijden gebonden is.

![Temzilo → Instellingen](/img/docs/admin/settings-en.webp)

## Boekbare producten

Elk boekbaar product met zijn duur, uren per bestelling en prijsstelling (**Vast** of **Per tijdslot**). **Open Temzilo tab** gaat naar de eigen instellingen van het product;
**+ Nieuw boekbaar product** en **Setup-wizard openen** starten de wizard. Zie [Boekbaar product](./bookable-product.md).

## Beleid

**Annulerings- en wijzigingsbeleid** — je tekst wordt aan de klant getoond onder de tijdkiezer en bij de afspraak op de
bestelpagina. Laat het leeg om niets te tonen. Een product kan het vervangen door een eigen tekst.

## Wijzigingen door klanten

Laat klanten hun eigen afspraken verplaatsen of annuleren, met grensuren en een aantal wijzigingen. Standaard uit. Zie
[Wijzigingen door klanten](./customer-changes.md).

## Agenda-abonnement

Bekijk je bevestigde afspraken in Google Agenda, Thunderbird of een andere agenda-app via een geheim adres. Standaard uit. Zie
[Agenda-abonnement](./calendar-subscription.md).

## Persoonsgegevens

- **Persoonsgegevens bewaren gedurende** (standaard 24 maanden, 1 tot 120) — daarna worden de naam, het e-mailadres en het telefoonnummer van eerdere afspraken
  geanonimiseerd. Het afspraakrecord (datum, dienst, status) blijft bewaard voor statistieken.
- **Alle Temzilo-gegevens verwijderen wanneer de plugin wordt verwijderd** — standaard uit: bij het verwijderen van de plugin blijven afspraken, werktijden
  en instellingen bewaard. Als deze optie aan staat, worden ze bij het verwijderen van de plugin definitief verwijderd. WooCommerce-bestellingen worden nooit aangeraakt.

De eigen tools van WordPress voor **het exporteren en wissen van persoonsgegevens** (Gereedschap → Persoonsgegevens exporteren / wissen) omvatten afspraken en hun
geschiedenis.

Persoonsgegevens omvatten ook de antwoorden op [boekingsvragen](./booking-questions.md#privacy); die worden samen met de afspraken geëxporteerd en gewist en volgen dezelfde bewaartermijn.
Controleer de bewaarplichten in jouw land voordat je de termijn kiest.

Wis je de gegevens van een klant met een afspraak die nog moet plaatsvinden, dan noemt de tool die afspraak. De afspraak blijft geboekt en de klant krijgt er geen e-mails meer over; annuleer de afspraak als deze niet moet doorgaan.

## E-mails {#emails}

Afspraak-e-mails zijn WooCommerce-e-mails. Zet ze elk afzonderlijk aan of uit en bewerk het onderwerp en de tekst in **WooCommerce → Instellingen →
E-mails** (de knop **Open WooCommerce email settings** brengt je daarheen).

| E-mail | Verzonden naar | Wanneer |
|---|---|---|
| Boeking bevestigd | Klant | Eén keer per bestelling, wanneer elke afspraak van de bestelling is bevestigd. |
| Herinnering boeking | Klant | Vóór de afspraak — stel het tijdstip in bij Temzilo → Werktijden (standaard 24 uur vooraf). |
| Tijd van boeking gewijzigd | Klant | Je hebt de afspraak verplaatst en *Email the new time to the customer* aangevinkt. |
| Boeking geannuleerd | Klant | Een afspraak wordt geannuleerd, of een termijn voor een bankoverschrijving verstrijkt. |
| Nieuwe boeking | Winkel | Eén keer per bestelling, wanneer een boeking is bevestigd. |
| Link om de afspraak te beheren | Klant | Een gast drukte op **Stuur me een link** om een boeking te wijzigen of te annuleren (zie [Wijzigingen door klanten](./customer-changes.md)). Laat de e-mail aan staan als gasten dit moeten kunnen. |
| Klant heeft afspraak gewijzigd | Winkel | Een klant heeft zijn eigen boeking verplaatst of geannuleerd. |
| Boekingsconflict | Winkel | Een betaalde bestelling kon haar tijdslot niet behouden (zie [Afspraken](../03-daily-use/appointments.md#conflicts)). Betaal handmatig terug of stel handmatig een nieuw tijdstip in. |

Deze e-mails bevatten een kalenderbestand (.ics); de annuleringsmail bevat een kalenderannulering, zodat de afspraak verdwijnt
uit de kalender-app van de klant.
