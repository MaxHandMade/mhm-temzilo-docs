---
sidebar_position: 5
title: Booking questions
description: Ask up to 10 short questions per service at checkout, and how the answers are shown, exported, erased and kept.
---

# Booking questions

Some services need a little information up front: *Which room?*, *Is there a lift?*, *Anything we should know?* **Booking
questions** let you ask up to **10 short questions per service**. Customers answer them at checkout, right under the time picker, in
a section called **A few questions**.

## Add questions to a service

Open the bookable product and go to its **Temzilo** tab. In **Questions for the customer**, press **Add question** and choose a type:

| Type | What the customer sees | Limits |
|---|---|---|
| **Short text** | A one-line field | Up to 1000 characters (default 500). |
| **Long text** | A multi-line field | Up to 2000 characters (default 1000). |
| **Choice** | A list to pick one answer from | 2 to 20 options, one per line, each up to 100 characters. |
| **Checkbox** | A single tick box | If *required*, it must be ticked (for example to confirm a condition). |

Every question has the question text (up to 190 characters), an optional **Help text** (up to 300 characters) and a **Required**
tick. Use the arrows to reorder and **Remove** to delete one. Save the product as usual.

Remember:

- A service has up to **10** questions, and the **Max characters** of all its text questions together can be at most 8000.
- Invalid settings are refused when you save the product and nothing is changed.
- A customer who leaves a required question empty, or sends an answer that is too long, is stopped at checkout with a message.
- Questions are asked once per order, even when the order has several times. If a customer pays the order later from the payment
  page, the answers they already gave are used.
- A question that changes later does not change the answers already given: each answer is saved together with the question text
  the customer saw.

## Do not ask for sensitive information

Answers are **personal data**. Ask only what you need to deliver the service. In particular **do not ask for health information or
other special-category data** (for example allergies, medical conditions, religion, or political views), and do not ask for
payment details or ID numbers. Booking questions are meant for practical details. If your service really needs sensitive
information, collect it by a channel that is designed for it and that you are allowed to use.

## Where the answers appear

- In **Temzilo → Appointments**, in the appointment detail under **Customer answers**.
- In the **order** screen's Temzilo box.
- In the booking emails to the shop and to the customer (not in WooCommerce's own order emails or invoices).
- On the customer's **appointment card** under **Your answers**.
- In the **Export CSV** file, in an **Answers** column at the end, as `Question: answer | Question: answer`.

:::note
If you changed the email templates in your theme, your copy of `mhmtemzilo-booking-details.php` has to be updated to show the
answers. Overridden templates keep working, but they do not print the new lines until you copy the plugin's updated file again and
re-apply your changes.
:::

## Privacy: storage, export, erasure and retention {#privacy}

- **Stored** on the order and with each appointment of the order, in the same way. They are not kept in any cache.
- **Exported** with the WordPress personal data export (**Tools → Export Personal Data**). Answers of orders that have no
  appointment are included too.
- **Erased** with the WordPress erase tool (**Tools → Erase Personal Data**), and when an order is erased through WooCommerce's own
  privacy tools. Both remove the answers from the appointment and from the order.
- **Retained** as long as the personal details of the appointment: after **Keep personal details for** (**Temzilo → Settings**,
  default 24 months) the answers are removed with the name, email and phone. The date, service and status stay for statistics.
- **Delete all Temzilo data when the plugin is deleted** also removes the answers stored on orders. The booking line on the order (date
  and time) stays as order history. Delete the plugin while WooCommerce is active so the answers can be removed through
  WooCommerce.

:::caution
The 24-month default is a plugin default, not legal advice. **Check your country's retention obligations** (for example for
distance sales or tax records) and set the period to suit them. Temzilo does not add any legal text for you.
:::
