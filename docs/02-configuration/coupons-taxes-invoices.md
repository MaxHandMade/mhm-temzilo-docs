---
sidebar_position: 6
title: Coupons, taxes and invoices
description: How WooCommerce coupons work with bookings, and what happens when you refund an order.
---

# Coupons, taxes and invoices

Temzilo sells the time as a normal WooCommerce product, so prices, coupons and refunds are WooCommerce's. This page lists what was
checked and how it behaves.

## Coupons

| Coupon | What happens |
|---|---|
| **Percentage discount** (cart) | Applied to the price of the chosen times. With a price of 100 per time, three times and a 20 % coupon, the total is 3 × 100 × 0.8 = 240. The three times are held as usual. |
| **Fixed product discount** | WooCommerce multiplies it by the quantity. With *Per slot* pricing the quantity is the number of chosen times, so the discount applies **once per time, not once per order**: 10 off with three times is 30 off (a total of 270 at a price of 100). |
| **100 % discount** | The order is free and the appointment is **confirmed at once**; its payment state shows **Free**. |

If the customer adds or removes a time while a coupon is in the cart, the discount is recalculated and the time held before is
released.

## Taxes and invoices

Temzilo does not calculate taxes and does not create invoices: the price, the tax and the invoice come from WooCommerce and from
the invoice plugin you use. Make a test booking and check the invoice your plugin produces before you start selling.

## Refunds {#refunds}

When you **fully refund** an order in WooCommerce, the appointment is cancelled, the time opens again and the customer receives one
cancellation email for the order. A customer's own cancellation never refunds or changes the order, see
[Customer changes](./customer-changes.md#cancelling-does-not-touch-the-order).
