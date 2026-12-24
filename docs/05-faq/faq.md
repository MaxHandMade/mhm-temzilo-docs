---
sidebar_position: 1
title: Frequently asked questions
description: Classic checkout, time zone warnings, payment methods, capacity, holds, emails and uninstalling.
---

# Frequently asked questions

## The time picker does not appear at checkout {#picker-missing}

Check two things:

1. **The checkout page uses the Checkout block.** The classic checkout (`[woocommerce_checkout]` shortcode) cannot sell bookable
   services; Temzilo shows a warning in WordPress admin when it is used. Open the checkout page in the editor, select the Classic
   Checkout block and choose **Transform into blocks**.
2. **The product in the cart is bookable:** **Bookable product** is ticked on its Temzilo tab.

## A customer sees no free times {#no-free-times}

The picker only offers times that are inside the service's working hours, not closed for that date, not already fully booked, and within the
booking window: from **Earliest booking** (default 24 hours ahead) to **Latest booking** (default 14 days ahead). A long product
length also needs a range long enough to fit it. Check **Temzilo → Working hours** and the product's Temzilo tab (the service may have [its own hours](../02-configuration/working-hours.md#service-hours)).

## Can several customers book the same time? {#capacity}

Yes. By default one customer books a time, but you can allow up to 50: set **Capacity (seats per time)** on the product's
Temzilo tab. Customers then see how many seats are left, and the appointments list shows booked and total seats. See
[Capacity](../02-configuration/bookable-product.md#capacity).

## Can two services be booked at the same time? {#two-services}

No. Two different services cannot be booked for the same moment, also when each has its own working hours.

## Can a service have its own working hours? {#service-hours}

Yes. On the product's Temzilo tab, under **Working hours**, choose **Own hours for this service**. See [Services with their own hours](../02-configuration/working-hours.md#service-hours).

## The wizard says the time zone should be checked {#time-zone}

Your site uses a fixed UTC offset (for example UTC+3) instead of a city. A fixed offset does not follow daylight saving changes.
Choose your city in **Settings → General → Timezone**.

## The wizard says no payment method is enabled {#no-payment-method}

Customers cannot pay without one. Enable at least one payment method in **WooCommerce → Settings → Payments**. Bank transfer, card
payments and pay on site all work with Temzilo.

## What is the difference between "held" and "confirmed"? {#held-vs-confirmed}

**Held** means the customer has placed the order and is paying: nobody else can take the time (or, with a capacity above one,
their seat), but the appointment is not booked yet. When the payment arrives it becomes **Confirmed**. If it does not arrive within the hold time, the time opens again. See
[What your customers see](../03-daily-use/customer-checkout.md#while-paying).

## A customer says they cannot book: "too many bookings awaiting payment" {#too-many-holds}

To stop one visitor from holding many times without paying, Temzilo limits how many unpaid bookings can wait at once. The customer
should complete their earlier unpaid orders, or try again after those holds have run out.

## Customers do not receive the emails {#emails}

Temzilo's emails are WooCommerce emails. Check that each one is enabled in **WooCommerce → Settings → Emails** and that your site
can send email at all (WooCommerce's own order emails arrive). Many hosts need an SMTP plugin for reliable delivery.

## What happens to my data if I delete the plugin? {#uninstall}

By default it is **kept**: appointments, working hours and settings stay in the database, and you find them again if you install
Temzilo later. To remove everything when deleting the plugin, tick **Delete all Temzilo data when the plugin is deleted** on
**Temzilo → Settings** first. WooCommerce orders are never deleted.

## Can customers change or cancel their appointment? {#customer-changes}

Only if you allow it. Turn on customer changes in **Temzilo → Settings**, then set the cut-off hours and the number of changes.
Logged-in customers use the buttons on their order page; guests press **Send me a link** and get a one-time link by email, valid for
30 minutes. A customer cancelling frees the time but never changes the WooCommerce order and refunds nothing: refund it in
WooCommerce if you want to. See [Customer changes](../02-configuration/customer-changes.md).

## Does Temzilo work with coupons? {#coupons}

Yes, for the cases listed on the [coupons page](../02-configuration/coupons-taxes-invoices.md): percentage coupons and fixed-amount-per-product coupons are applied by WooCommerce on top of the price. A fixed-amount-per-product coupon follows WooCommerce's rule: the discount is multiplied by the quantity, here the number of chosen times, so it applies once per time and not once per order. A 100 % coupon makes the order free and the appointment is confirmed at once. See [Coupons, taxes and invoices](../02-configuration/coupons-taxes-invoices.md).

## I changed the email templates in my theme. Do the booking answers show up? {#email-templates}

Not until you copy the new template. Your overridden templates keep working, but the answers are printed by the updated
`mhmtemzilo-booking-details.php` (HTML and plain text) in the plugin's `templates/emails/` folder. Copy it to your theme's
`woocommerce/emails/` folder again and re-apply your changes.

## Where do I ask for help? {#help}

In the [MHM Temzilo support forum](https://wordpress.org/support/plugin/mhm-temzilo/) on WordPress.org. See
[Getting help](../04-support/support.md) for what to include.
