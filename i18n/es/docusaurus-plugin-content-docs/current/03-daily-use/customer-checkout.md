---
sidebar_position: 1
title: "Lo que ven tus clientes"
description: "El selector de horas en la página de finalizar compra de WooCommerce, los bloqueos provisionales durante el pago, la tarjeta de la cita y los correos electrónicos."
---

# Lo que ven tus clientes

Temzilo no añade ninguna página de reservas propia: tu cliente reserva en la **página de finalizar compra de WooCommerce**, en el mismo paso en que paga.

## Elegir horas al finalizar la compra

Cuando hay un producto reservable en el carrito, la página de finalizar compra muestra **Elige tus horas** (o **Elige tu hora** cuando el producto permite
una sola hora por pedido):

- una **franja de días** con cuántas horas libres hay cada día; los días cerrados aparecen marcados;
- las **horas libres** del día seleccionado;
- **Tu selección**, con el precio y un botón para quitar cada hora.

Las horas se muestran en el formato de hora de tu sitio, que se ajusta en **Ajustes → Generales** (por ejemplo *2:00 pm* o *14:00*).

![El selector de horas al finalizar la compra, sin nada elegido todavía](/img/docs/checkout/picker-empty-en.webp)

Los clientes pueden elegir una o varias horas, también en **días distintos**, hasta el máximo del producto. Con precio por franja horaria, la cantidad
del carrito sigue el número de horas elegidas: el cliente no cambia la cantidad por sí mismo.

![Dos horas elegidas](/img/docs/checkout/picker-two-hours-en.webp)

Si el cliente pulsa **Realizar el pedido** sin elegir una hora, el selector muestra **Elige un día y una hora para tu reserva.**,
se desplaza hasta quedar visible y recibe el foco.

![El mensaje cuando no se ha elegido ninguna hora](/img/docs/checkout/picker-error-en.webp)

### Plazas restantes {#seats}

Cuando el producto tiene una [capacidad](../02-configuration/bookable-product.md#capacity) de más de una plaza, cada hora muestra cuántas
plazas quedan libres, por ejemplo **Quedan 2 plazas**. Una hora con todas sus plazas ocupadas deja de ofrecerse. Con la capacidad
predeterminada de una, el selector se ve como se ha descrito arriba.

![Una hora con 2 plazas restantes junto a horas con 3 plazas restantes](/img/docs/checkout/picker-seats-en.webp)

### Cuando alguien ocupa una hora mientras tanto

Dos clientes pueden estar viendo la misma hora libre (o la última plaza libre de una hora). El primero en realizar el pedido se la queda; el
segundo ve que una de sus horas acaba de ocuparse, las horas libres se actualizan y **sus datos siguen rellenados**, así que
solo tiene que volver a elegir.

### Preguntas

Si el servicio tiene [preguntas de la reserva](../02-configuration/booking-questions.md), debajo del selector de horas aparece una sección llamada **Unas preguntas**.
Las preguntas obligatorias deben responderse antes de poder hacer el pedido.

## Mientras el cliente paga {#while-paying}

| Pago | Qué pasa con la hora |
|---|---|
| Tarjeta (por ejemplo, PayTR) | Bloqueada provisionalmente durante el plazo de pago con tarjeta (Temzilo → Horario de trabajo, 45 minutos por defecto). Un pago fallido mantiene el bloqueo provisional, así que el cliente puede volver a intentarlo desde la página de pago del pedido. Los pedidos con tarjeta nunca se cancelan automáticamente. |
| Transferencia bancaria | Bloqueada provisionalmente hasta el plazo de la transferencia (24 horas por defecto). Si el dinero no llega, el pedido se cancela y la hora vuelve a quedar libre. |
| Pago en el local, pedidos gratuitos | Confirmada al instante. |

A un cliente que ya tiene varios pedidos pendientes de pago se le pide que los complete antes de reservar más.

## Después del pedido

La página de confirmación del pedido y **Mi cuenta → Pedidos** muestran una **tarjeta de cita** por cada hora reservada, con la fecha, la hora,
la zona horaria, el servicio y su estado (por ejemplo, *Pendiente de pago, tu franja horaria está bloqueada provisionalmente*). Las citas confirmadas ofrecen un
**archivo de calendario (.ics)** y un enlace de **Google Calendar**.

![Las tarjetas de cita en la página de confirmación del pedido](/img/docs/checkout/order-received-en.webp)

Si permites los [cambios del cliente](../02-configuration/customer-changes.md), la tarjeta también ofrece **Cambiar hora** y **Cancelar cita** hasta el límite; los invitados pulsan primero **Enviarme un enlace**.

El cliente también recibe correos electrónicos: reserva confirmada, un recordatorio antes de la cita, hora cambiada y reserva cancelada; consulta
[Ajustes y correos electrónicos](../02-configuration/settings.md#emails).
