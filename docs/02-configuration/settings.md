---
sidebar_position: 3
title: Settings and emails
description: Bookable products overview, cancellation policy, personal data, and the appointment emails.
---

# Settings and emails

**Temzilo → Settings** collects what is not tied to working hours.

![Temzilo → Settings](/img/docs/admin/settings-en.webp)

## Bookable products

Every bookable product with its length, hours per order and pricing (**Fixed** or **Per slot**). **Open Temzilo tab** goes to the product's own settings;
**+ New bookable product** and **Open the setup wizard** start the wizard. See [Bookable product](./bookable-product.md).

## Policy

**Cancellation and change policy** — your text is shown to the customer under the time picker and with the appointment on the
order page. Leave it empty to show nothing. A product can replace it with its own text.

## Customer changes

Let customers move or cancel their own appointments, with cut-off hours and a number of changes. Off by default. See
[Customer changes](./customer-changes.md).

## Calendar subscription

See your confirmed appointments in Google Calendar, Thunderbird or another calendar app through a secret address. Off by default. See
[Calendar subscription](./calendar-subscription.md).

## Personal data

- **Keep personal details for** (default 24 months, 1 to 120) — after this, the name, email and phone of past appointments are
  anonymised. The appointment record (date, service, status) stays for statistics.
- **Delete all Temzilo data when the plugin is deleted** — off by default: deleting the plugin keeps appointments, working hours
  and settings. When on, deleting the plugin removes them for good. WooCommerce orders are never touched.

WordPress's own **personal data export and erasure** tools (Tools → Export / Erase Personal Data) include appointments and their
history, and the answers to [booking questions](./booking-questions.md#privacy). The answers follow the same retention
period. Check your country's retention obligations before you choose it.

When you erase a customer whose appointment is still ahead, the tool names the appointment. It stays booked and the customer gets no more emails about it; cancel it if it should not take place.

## Emails {#emails}

Appointment emails are WooCommerce emails. Turn each one on or off and edit its subject and text in **WooCommerce → Settings →
Emails** (the **Open WooCommerce email settings** button takes you there).

| Email | Sent to | When |
|---|---|---|
| Booking confirmed | Customer | Once per order, when every appointment of the order is confirmed. |
| Booking reminder | Customer | Before the appointment — set the time on Temzilo → Working hours (default 24 hours before). |
| Booking time changed | Customer | You moved the appointment and ticked *Email the new time to the customer*. |
| Booking cancelled | Customer | An appointment is cancelled, or a bank-transfer deadline passes. |
| New booking | Shop | Once per order, when a booking is confirmed. |
| Booking manage link | Customer | A guest pressed **Send me a link** to change or cancel a booking (see [Customer changes](./customer-changes.md)). Keep it on if guests should be able to. |
| Customer changed booking | Shop | A customer moved or cancelled their own booking. |
| Booking conflict | Shop | A paid order could not keep its time (see [Appointments](../03-daily-use/appointments.md#conflicts)). Refund or set a new time by hand. |

These emails carry a calendar file (.ics); the cancellation email carries a calendar cancellation, so the appointment disappears
from the customer's calendar app.
