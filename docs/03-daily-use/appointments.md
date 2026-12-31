---
sidebar_position: 2
title: Managing appointments
description: The appointments list, the appointment detail, adding appointments by hand, changing times, cancelling and exporting.
---

# Managing appointments

## The appointments list

**Temzilo → Appointments** opens with four counters — **Today**, **This week**, **Awaiting transfer** and **Pay on site** — and the
list in four tabs: **Today**, **Upcoming**, **Past** and **Cancelled**.

![Temzilo → Appointments](/img/docs/admin/appointments-en.webp)

Each row shows the date and time, the customer and phone, the service, the appointment status, the payment status and the order.
From the row you can **Open** the appointment, **Change time** or **Cancel**. All times are in your site's time zone (shown under
the list).

### Booked seats {#seats}

For products with a [capacity](../02-configuration/bookable-product.md#capacity) of more than one seat, the list shows a
**Booked** column: the booked and total seats of that time, for example **1 / 3**. The column appears as soon as a listed
appointment belongs to a time with more than one seat; with capacity one everywhere, the list looks as above. Every customer who books a seat
has an appointment row of their own.

![The Booked column in the appointments list](/img/docs/admin/appointments-capacity-en.webp)

### Statuses

- **Held** — the customer is paying; the time (or their seat) is kept for them.
- **Confirmed** — booked.
- **Completed** / **No-show** — marked by you after the appointment.
- **Cancelled**.
- **Expired** — the payment did not arrive within the hold time; the time opened again.
- **Conflict** — a late payment arrived but the time was already taken (see [below](#conflicts)).

## The appointment detail

Click **Open** to see the customer, service, location, order, the number of changes used and the full **History** of the
appointment.

![An appointment's detail](/img/docs/admin/appointment-detail-en.webp)

From here you can:

- **Change time** — pick a new day and time. The new time is locked first, then the old one is released, so nobody can take it in
  between. Tick **Email the new time to the customer** to send the *Booking time changed* email, and **Count this as a change**
  when the customer asked for it: it uses up one of the customer's online changes.
- **Customer answers** to your [booking questions](../02-configuration/booking-questions.md), when the service has any.
- **Mark completed** or **Mark no-show** after the appointment.
- **Cancel appointment…** — the time opens again (a *Conflict* appointment never held a time, so nothing opens).
- For a bank-transfer order that is awaiting payment, **extend the payment window**.

When a customer moves or cancels their own appointment (see [Customer changes](../02-configuration/customer-changes.md)), the history
says *by the customer* and you receive an email. A customer cancelling does not change the WooCommerce order.

After a cancellation, the order note says where the payment stands: the customer paid, was going to pay on site, or paid nothing. When the customer cancelled, the email to the shop says the same. For a paid appointment they also name its share of the order (after discounts, tax included) when it can be worked out, and the appointment's page shows the text with an **Open the order** link until you refund it. Temzilo never moves money: use the refund button in the WooCommerce order. Refunding the whole order cancels all of its appointments.

## Adding an appointment by hand

For phone or walk-in bookings, click **+ Add appointment**, choose the service and a free time, and enter the customer's name
(required), phone and email.
The appointment is created without a WooCommerce order and marked **Manual**.

## Exporting

**Export CSV** downloads the list, including the answers to booking questions in an **Answers** column. The file opens correctly in Excel with Turkish settings (UTF-8, `;` separator) and cells are
made safe against spreadsheet formulas.

## Importing from a CSV file {#import}

Moving over from another booking program or a spreadsheet? Click **Import CSV** next to **Export CSV** and bring your upcoming appointments in three steps.

1. **File and columns.** Choose a CSV file (up to 2 MB and 2,000 rows, column names in the first row). If you have an Excel file, save it as CSV first. The file needs a date, a start time, a service and a customer name; phone, email, end time and status are optional. Check which column is which, which of your services each name in the file stands for, and what to do with statuses Temzilo does not know.
2. **Check.** Nothing is added yet. You see how many rows will be added, and for every other row the reason: outside working hours, that time is taken, the date could not be read and so on.
3. **Result.** Download the rows that were not added, correct the ones you need and import that file. Appointments that are already in the calendar are not added twice.

Good to know:

- Only upcoming appointments are added; past ones are skipped.
- No confirmation emails are sent. A box in the second step decides whether customers get the reminder and emails about later changes.
- Customers come only with their appointment: no accounts and no customer list are created.
- The file is read in your browser and is not stored on the server.

**Undo the import** deletes the appointments it added and opens their times again. Appointments that were changed since then, or have already started, stay. The last import can be undone for 30 days by the person who made it.

## Late payments and conflicts {#conflicts}

Sometimes a payment arrives after its hold has run out. If the time is still free, Temzilo books it again. If someone else has taken
it meanwhile, the appointment is marked as a conflict and the shop receives the **Booking conflict** email: refund the order or set
a new time by hand.

The same happens when a fully refunded order becomes active again: its time is not booked again by itself. If the customer has paid again, set a time; otherwise cancel the appointment. After a partial refund, Temzilo asks you only when it is not clear which times the customer keeps.
