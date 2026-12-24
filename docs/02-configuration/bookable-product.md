---
sidebar_position: 2
title: Bookable product
description: Make a WooCommerce product bookable and set its length, times per order, capacity, pricing, working hours and booking window.
---

# Bookable product

Any **simple** or **variable** WooCommerce product can be sold as appointments. The setup wizard creates or prepares one for you;
for more products, or to fine-tune one, open the product and go to **Product data → Temzilo**.

![The Temzilo tab in Product data](/img/docs/admin/product-tab-en.webp)

## Fields

| Field | What it does |
|---|---|
| **Bookable product** | Turns booking on for this product. The time picker appears at checkout when it is in the cart. |
| **Slot length (minutes)** | How long one appointment lasts. A multiple of 15, from 15 to 480 (8 hours). |
| **Minimum slots** / **Maximum slots** | How many times a customer can book in one order, from 1 to 10 (minimum ≤ maximum). For 2–3 hour sessions set the maximum to 3 and use *Per slot* pricing. |
| **Capacity (seats per time)** | How many customers can book the same time, from 1 to 50. Empty means 1. See [Capacity](#capacity). |
| **Pricing** | **Per slot** — the product price is for one time; the cart quantity follows the number of times chosen. **Fixed (single slot)** — one price for one appointment. |
| **Location** | Optional. Shown with the appointment (for example an address or "Online"). |
| **Earliest booking (hours ahead)** | Optional. Leave empty to use the general rule on Temzilo → Working hours. |
| **Latest booking (days ahead)** | Optional, 1 to 62. Leave empty to use the general rule. |
| **Working hours** | **General working hours** (default) or **Own hours for this service**. See [Services with their own hours](./working-hours.md#service-hours). |
| **Customer changes** | Optional. Allow or forbid online changes for this service and set its own cut-off hours. See [Customer changes](./customer-changes.md). |
| **Questions for the customer** | Optional. Up to 10 short questions at checkout. See [Booking questions](./booking-questions.md). |
| **Cancellation and change policy** | Optional. Leave empty to use the general policy from Temzilo → Settings. |

If a value is not valid (for example a length of 50 or 600 minutes), WooCommerce shows an error at the top of the product page — for
the length: *Temzilo: the slot length must be a multiple of 15 minutes (15 to 480).* — and none of the Temzilo fields are saved, so
the product keeps its previous settings.

## Capacity {#capacity}

By default a time belongs to one customer: once it is booked, nobody else can choose it. For a group lesson, a class or a
workshop, set **Capacity (seats per time)** to the number of customers who can book the same time — up to 50.

![The capacity field on the Temzilo tab, set to 3](/img/docs/admin/product-capacity-en.webp)

With more than one seat:

- the time picker at checkout shows how many seats are left under each time (for example **2 seats left**). A time whose seats
  are all taken is no longer offered. See [What your customers see](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Appointments** shows a **Booked** column with the booked and total seats of each time (for example **1 / 3**). See
  [Managing appointments](../03-daily-use/appointments.md#seats).

**Changing the capacity later:**

- **Lowering it never cancels existing bookings.** If an upcoming time already has more bookings than the new capacity, a warning
  on the product page tells you after saving: the existing bookings are kept, and that time takes no new bookings until seats free
  up.
- **Raising it applies to times that have no bookings yet.** A time that already has bookings keeps the number of seats it was
  booked with.

A capacity outside 1 to 50 (or not a whole number) is not saved: WooCommerce shows *Temzilo: the capacity must be a whole number
from 1 to 50.* and none of the Temzilo fields are saved.

## Price

The price is the product's normal WooCommerce price. With **Per slot** pricing it is the price of one time: a customer who books
three times pays three times the price. A price of 0 is allowed (for example a free first consultation).

## All bookable products at a glance

**Temzilo → Settings → Bookable products** lists every bookable product with its length, hours per order and pricing, and links
to each product's Temzilo tab.
