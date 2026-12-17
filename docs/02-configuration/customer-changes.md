---
sidebar_position: 4
title: Customer changes
description: Let customers move or cancel a confirmed appointment on their order page, with a one-time email link for guests.
---

# Customer changes

By default a customer who needs another time has to contact you. With **customer changes** switched on, a customer can **change the
time** of a confirmed appointment or **cancel** it on their own order page, within rules you set. You are told by email each time.

It is **off by default**, so updating from an earlier version changes nothing until you turn it on.

## Turn it on

Open **Temzilo → Settings**. In the **Customer changes** card:

| Setting | Default | What it does |
|---|---|---|
| **Let customers change or cancel their booking online** | Off | The main switch. |
| **Allow cancelling online** | On | Untick it if customers may only move their appointment. |
| **Cancel up to** | 24 hours before the appointment | After this moment the customer can no longer cancel online. |
| **Change time up to** | 24 hours before the appointment | After this moment the customer can no longer move the appointment online. |
| **Changes per booking** | 1 | How many times one appointment may be moved by the customer. **0** means customers can only cancel. |

The hours are a whole number from 0 to 720. A customer who has used up the changes, or is past the cut-off, sees *Changes are no
longer possible online. Please contact the shop.*

### Different rules for one service

On the product's **Temzilo** tab, the **Customer changes** section has **Online changes**: use the general setting, **Allowed for
this service** or **Not allowed for this service**, plus **Cancel up to (hours)** and **Change time up to (hours)** for that
service. Empty fields use the general setting. The product's choice wins in both directions, so you can allow changes for one
service while the rest stay off, or the other way round.

## What the customer sees

Only a **confirmed** appointment of an order that is not cancelled, refunded or failed can be changed. On the order page, including the order view you open from **My account → Orders**, its card says *You can change or cancel this appointment until …* with the deadline, and offers
**Change time** and **Cancel appointment**.

- **Change time** opens the day strip and the free times, the same as at checkout. The new time is locked first and the old one is
  released afterwards, so the customer is never left without a time. A time that was taken in the meantime is refused and the
  customer chooses again. With several times in one order, each appointment is moved on its own.
  The picker opens on the first bookable day (working hours and earliest booking), not on today.
- **Cancel appointment** asks for a confirmation that shows the deadline, your cancellation and change policy and a note that
  **cancelling does not refund the payment automatically**. The time opens again for other customers.

The booking emails then say *View or change your booking* instead of *View your booking* whenever the customer can still change it.

### Members and guests

| | How they change a booking |
|---|---|
| **Logged-in customer** | Uses the buttons on the order page in their account. Nothing else is needed. |
| **Guest** (ordered without an account) | Presses **Send me a link** on the order page. We email a link to the **billing email address of the order**; it works **once** and for **30 minutes**. The link opens the order page with the buttons. |

The extra step for guests is on purpose: the address on the order page can end up in browser history or in a forwarded email, so a
guest proves they can read the order's mailbox *now*. If the link has expired the page says so and the guest can request a new one.
A link opens every appointment of that order.

:::note
WooCommerce itself asks a guest to confirm the billing email before it shows an order that is older than 10 minutes. The **Send me
a link** button appears whenever WooCommerce shows the order page: right after ordering, or after the guest has confirmed the
address on WooCommerce's own form. Temzilo does not weaken that check.
:::

### If the "Booking manage link" email is turned off

The link is sent by a WooCommerce email called **Booking manage link** (**WooCommerce → Settings → Emails**). If you turn it off,
**guests cannot change or cancel online**: their card says *Please contact the shop* instead, and the Customer changes card in
Temzilo → Settings shows a warning. Logged-in customers are not affected. Keep the email on if you want guests to use customer
changes.

## The cut-off and the earliest booking

Two rules apply when a customer moves an appointment, and they protect different things:

- **Change time up to** decides *whether* the customer may still move the appointment.
- **Earliest booking** (Temzilo → Working hours, default 24 hours) decides *which new times* are offered. The new time follows the same
  rule as a new booking.

For example, with a 48-hour change window and a 24-hour earliest booking, a customer 50 hours before the appointment may still move
it, but the new time can only be one that starts at least 24 hours from now. A customer 47 hours before the appointment can no
longer move it at all.

## Cancelling does not touch the order {#cancelling-does-not-touch-the-order}

A customer's cancellation frees the time and nothing else. **The WooCommerce order stays as it is and nothing is refunded
automatically.** The customer is told in the confirmation and in the cancellation email to contact the shop about any refund.

You get an email (**Customer changed booking**) with the old and new time or the cancellation, and a note on the order. If
the order was paid, refund it in WooCommerce yourself when you want to; a full refund then also closes the appointment
(see [Coupons, taxes and invoices](./coupons-taxes-invoices.md#refunds)). In **Temzilo → Appointments**, the appointment's history
says *by the customer*, and the changes used count includes the customer's moves.

## If you run the site behind a proxy

To prevent guessing and abuse, Temzilo limits failed attempts to open a booking with a wrong key or login (20 in 10 minutes for one visitor address), link requests (3 per order per hour and 10 per hour for one visitor address) and the loading of free times when changing a time (60 per minute for one visitor address). Temzilo reads the visitor's address from the server and does not trust forwarded headers.

On a site behind a reverse proxy or CDN that does not pass the real address on to the server, all visitors can look like one address. Then a burst of requests from anyone can use up these limits for everybody for a while: further failed attempts, link requests and time lookups are refused until the window passes. If you see this, ask your host to pass the real visitor address to WordPress.
