---
sidebar_position: 1
title: Working hours and booking rules
description: Weekly hours, closed days and extra hours, and the rules that decide which times customers can book.
---

# Working hours and booking rules

Everything on this page lives on **Temzilo → Working hours**. Changes take effect for new bookings as soon as you click **Save
changes**; existing appointments are not moved.

One exception: a single service can have its own hours. You set those on the product, see [Services with their own hours](#service-hours).

![Temzilo → Working hours](/img/docs/admin/working-hours-en.webp)

## Weekly schedule

Tick the days you work and set the hours. A day can have **more than one range** — click **+ range** to add one. The gap
between two ranges is a break (for example a lunch break: 09:00–12:00 and 13:00–18:00). Unticked days are closed.

Customers can only pick times that fit completely inside a range.

These are the **general working hours**. Every service follows them unless you give it its own.

## Closed days and extra hours

Use **Add closed or extra open time** for one date:

- **Closed** — a holiday, a day off, or just a few hours.
- **Extra open time** — open on a day or at hours you normally do not work.

Each entry can carry a short note for yourself. Entries are listed with a **Delete** link.

Closed days apply to every service. Extra open time does not apply to services with their own hours.

## Services with their own hours {#service-hours}

Some services run only on certain days or at certain times. You can give such a service its own weekly hours:

1. Open the product and go to **Product data → Temzilo**.
2. Under **Working hours**, choose **Own hours for this service**. It starts as a copy of your general hours. If those are empty, it starts with Monday to Friday, 09:00–17:00.
3. Change the days and times. At least one day must be open.
4. Save the product.

With **General working hours** (the default) the service keeps following this page.

For a service with its own hours:

- Its own hours **replace** the weekly schedule. Changing the weekly schedule does not affect this service.
- Closed days still apply. Extra open time does not.
- The booking rules below stay the same.

All variations of a variable product share these hours. Two different services cannot be booked for the same moment, also when each has its own hours.

Once at least one service has its own hours, **Temzilo → Working hours** shows the list **Services with their own hours**, with the open days of each. Click a name to open that product's Temzilo tab.

**Booked appointments outside the new hours.** When you save new hours for a service and some of its booked appointments no longer fit, a warning on the product page tells you how many and shows the first few times. Nothing is cancelled. Click **Open appointments** and decide what to do with each one.

To go back, choose **General working hours** on the Temzilo tab and save the product.

## Booking rules

| Rule | Default | What it does |
|---|---|---|
| Appointment length | 30 minutes | Default length of one appointment. A product can set its own length on its Temzilo tab. A multiple of 15 minutes, at most 480 (8 hours). |
| Earliest booking | 24 hours ahead | How soon a customer can book. With 24, a customer cannot book a time that starts in the next 24 hours. |
| Latest booking | 14 days ahead | How far ahead customers can book (1 to 62 days). |
| Break between appointments | 0 minutes | Free time kept after each appointment. Back-to-back times in one order get it once, after the last one. |
| Payment time for bank transfers | 24 hours | The time is held this long for a bank-transfer order. When it runs out, the order is cancelled and the time opens again. |
| Hold time for card payments | 45 minutes | The time is held this long while a card payment completes (at least 15). If the payment does not arrive, the time opens again; the order itself is not cancelled. With PayTR, Temzilo automatically uses the longer of this value and PayTR's own time limit + 15 minutes; with other card providers, set it longer than the provider's time limit yourself. |
| Reminder email | On, 24 hours before | Sends the customer a reminder before the appointment. A new setting also applies to appointments that are already booked. |

Products can override **Earliest booking** and **Latest booking** on their own Temzilo tab — see
[Bookable product](./bookable-product.md).

## Time zone

Temzilo shows and books every time in your site's time zone, set in **Settings → General**. Choose a **city** (for example
Europe/Istanbul) rather than a fixed offset like UTC+3: a city follows daylight saving changes, a fixed offset does not. The
setup wizard (step 4) warns you when a fixed offset is used.

Temzilo releases expired holds by itself; you do not need to set up anything for that.
