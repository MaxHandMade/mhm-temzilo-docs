---
sidebar_position: 1
title: What your customers see
description: The time picker in the WooCommerce checkout, holds while paying, the appointment card and emails.
---

# What your customers see

Temzilo adds no booking page of its own: your customer books on the **WooCommerce checkout page**, in the same step as paying.

## Choosing times at checkout

When a bookable product is in the cart, the checkout shows **Choose your times** (or **Choose your time** when the product allows
one time per order):

- a **day strip** with how many times are free on each day — closed days are marked;
- the **free times** of the selected day;
- **Your selection**, with the price and a button to remove each time.

Times are shown in your site's time format, set in **Settings → General** (for example *2:00 pm* or *14:00*).

![The time picker at checkout, nothing chosen yet](/img/docs/checkout/picker-empty-en.webp)

Customers can choose one or more times, also on **different days**, up to the product's maximum. With per-slot pricing the cart
quantity follows the number of times chosen — the customer does not change the quantity themselves.

![Two hours chosen](/img/docs/checkout/picker-two-hours-en.webp)

If the customer presses **Place order** without choosing a time, the picker shows **Choose a day and time for your booking.**,
scrolls into view and takes the focus.

![The message when no time is chosen](/img/docs/checkout/picker-error-en.webp)

### Seats left {#seats}

When the product has a [capacity](../02-configuration/bookable-product.md#capacity) of more than one seat, every time shows how
many seats are still free, for example **2 seats left**. A time whose seats are all taken is no longer offered. With the default
capacity of one, the picker looks as described above.

![A time with 2 seats left next to times with 3 seats left](/img/docs/checkout/picker-seats-en.webp)

### When a time is taken in the meantime

Two customers can look at the same free time (or the last free seat of a time). The first one to place the order gets it; the
second sees that one of their times was just taken, the free times are refreshed and **their details stay filled in**, so they
only choose again.

### Questions

If the service has [booking questions](../02-configuration/booking-questions.md), a section called **A few questions** appears under the
time picker. Required questions must be answered before the order can be placed.

## While the customer pays {#while-paying}

| Payment | What happens to the time |
|---|---|
| Card (for example PayTR) | Held for the card payment window (Temzilo → Working hours, default 45 minutes). A failed payment keeps the hold, so the customer can retry from the order's payment page. Card orders are never cancelled automatically. |
| Bank transfer | Held until the transfer deadline (default 24 hours). If the money does not arrive, the order is cancelled and the time opens again. |
| Pay on site, free orders | Confirmed at once. |

A customer who already has several orders awaiting payment is asked to complete them before booking more.

## After the order

The order confirmation page and **My account → Orders** show an **appointment card** for each booked time, with the date, time,
time zone, service and its status (for example *Awaiting payment, your time slot is being held*). Confirmed appointments offer a
**calendar file (.ics)** and a **Google Calendar** link.

![The appointment cards on the order confirmation page](/img/docs/checkout/order-received-en.webp)

If you allow [customer changes](../02-configuration/customer-changes.md), the card also offers **Change time** and **Cancel
appointment** until the cut-off; guests first press **Send me a link**.

The customer also receives emails: booking confirmed, a reminder before the appointment, time changed and booking cancelled — see
[Settings and emails](../02-configuration/settings.md#emails).
