---
sidebar_position: 6
title: "Cupones, impuestos y facturas"
description: "Cómo funcionan los cupones de WooCommerce con las citas y qué ocurre cuando reembolsas un pedido."
---

# Cupones, impuestos y facturas

Temzilo vende la hora como un producto normal de WooCommerce, así que los precios, los cupones y los reembolsos son de WooCommerce. Esta página recoge lo que se comprobó y cómo se comporta.

## Cupones

| Cupón | Qué ocurre |
|---|---|
| **Descuento porcentual** (carrito) | Se aplica al precio de las horas elegidas. Con un precio de 100 por hora, tres horas y un cupón del 20 %, el total es 3 × 100 × 0,8 = 240. Las tres horas se reservan como siempre. |
| **Descuento fijo por producto** | WooCommerce lo multiplica por la cantidad. Con el precio *Por franja*, la cantidad es el número de horas elegidas, así que el descuento se aplica **una vez por hora, no una vez por pedido**: 10 de descuento con tres horas son 30 de descuento (total 270 con un precio de 100). |
| **Descuento del 100 %** | El pedido es gratuito y la cita se **confirma de inmediato**. |

Si el cliente añade o quita una hora mientras hay un cupón en el carrito, el descuento se recalcula y se libera la hora reservada antes.

## Impuestos y facturas

Temzilo no calcula impuestos ni crea facturas: el precio, el impuesto y la factura provienen de WooCommerce y del plugin de facturas que uses. Haz una reserva de prueba y comprueba la factura que genera tu plugin antes de empezar a vender.

## Reembolsos {#refunds}

Cuando **reembolsas por completo** un pedido en WooCommerce, la cita se cancela, la hora vuelve a estar libre y el cliente recibe un único correo de cancelación del pedido. La cancelación del propio cliente nunca reembolsa ni cambia el pedido, consulta
[Cambios del cliente](./customer-changes.md#cancelling-does-not-touch-the-order).
