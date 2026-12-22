---
sidebar_position: 3
title: "Ajustes y correos electrónicos"
description: "Resumen de los productos reservables, política de cancelación, datos personales y los correos electrónicos de las citas."
---

# Ajustes y correos electrónicos

**Temzilo → Ajustes** reúne todo lo que no está ligado al horario de trabajo.

![Temzilo → Ajustes](/img/docs/admin/settings-en.webp)

## Productos reservables

Cada producto reservable con su duración, horas por pedido y precio (**Fijo** o **Por franja**). **Open Temzilo tab** lleva a los ajustes propios del producto;
**+ Nuevo producto reservable** y **Abrir el asistente de configuración** inician el asistente. Consulta [Producto reservable](./bookable-product.md).

## Política

**Política de cancelación y cambios**: tu texto se muestra al cliente debajo del selector de hora y junto a la cita en la
página del pedido. Déjalo vacío para no mostrar nada. Un producto puede sustituirlo por su propio texto.

## Cambios del cliente

Permite que los clientes muevan o cancelen sus propias citas, con horas límite y un número de cambios. Desactivado por defecto. Consulta
[Cambios del cliente](./customer-changes.md).

## Suscripción al calendario

Consulta tus citas confirmadas en Google Calendar, Thunderbird u otra aplicación de calendario mediante una dirección secreta. Desactivada por defecto. Consulta
[Suscripción al calendario](./calendar-subscription.md).

## Datos personales

- **Conservar los datos personales durante** (por defecto 24 meses, de 1 a 120): pasado este plazo, el nombre, el correo electrónico y el teléfono de las citas pasadas se
  anonimizan. El registro de la cita (fecha, servicio, estado) se conserva para las estadísticas.
- **Borrar todos los datos de Temzilo al borrar el plugin**: desactivado por defecto; al borrar el plugin se conservan las citas, el horario de trabajo
  y los ajustes. Si está activado, al borrar el plugin se eliminan definitivamente. Los pedidos de WooCommerce nunca se tocan.

Las herramientas propias de WordPress de **exportación y borrado de datos personales** (Herramientas → Exportar / Borrar datos personales) incluyen las citas y su
historial.

Los datos personales incluyen también las respuestas a las [preguntas de la reserva](./booking-questions.md#privacy), que se exportan y se borran junto con las citas y siguen el mismo periodo de conservación.
Comprueba las obligaciones de conservación de tu país antes de elegirlo.

Si borras los datos de un cliente cuya cita aún no ha llegado, la herramienta te indica la cita. Sigue reservada y el cliente ya no recibe correos sobre ella; cancélala si no debe celebrarse.

## Correos electrónicos {#emails}

Los correos electrónicos de las citas son correos electrónicos de WooCommerce. Activa o desactiva cada uno y edita su asunto y su texto en **WooCommerce → Ajustes →
Correos electrónicos** (el botón **Open WooCommerce email settings** te lleva allí).

| Correo electrónico | Se envía a | Cuándo |
|---|---|---|
| Reserva confirmada | Cliente | Una vez por pedido, cuando todas las citas del pedido están confirmadas. |
| Recordatorio de reserva | Cliente | Antes de la cita; configura la antelación en Temzilo → Horario de trabajo (por defecto, 24 horas antes). |
| Cambio de hora de la reserva | Cliente | Has movido la cita y has marcado *Email the new time to the customer*. |
| Reserva cancelada | Cliente | Se cancela una cita o vence el plazo de una transferencia bancaria. |
| Nueva reserva | Tienda | Una vez por pedido, cuando se confirma una reserva. |
| Enlace para gestionar la cita | Cliente | Un invitado pulsó **Enviarme un enlace** para cambiar o cancelar una reserva (consulta [Cambios del cliente](./customer-changes.md)). Mantenlo activado si quieres que los invitados puedan hacerlo. |
| El cliente cambió la cita | Tienda | Un cliente movió o canceló su propia reserva. |
| Conflicto de reserva | Tienda | Un pedido pagado no ha podido conservar su hora (consulta [Citas](../03-daily-use/appointments.md#conflicts)). Haz un reembolso o asigna una nueva hora manualmente. |

Estos correos electrónicos llevan un archivo de calendario (.ics); el correo de cancelación lleva una cancelación de calendario, de modo que la cita desaparece
de la aplicación de calendario del cliente.
