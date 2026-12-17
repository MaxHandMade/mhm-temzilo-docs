---
sidebar_position: 4
title: "Cambios del cliente"
description: "Permite que los clientes cambien la hora de una cita confirmada o la cancelen desde la página de su pedido, con un enlace de un solo uso por correo para los invitados."
---

# Cambios del cliente

Por defecto, un cliente que necesita otra hora tiene que ponerse en contacto contigo. Con los **cambios del cliente** activados, un cliente puede **cambiar la hora** de una cita
confirmada o **cancelarla** él mismo, desde la página de su pedido y dentro de las reglas que tú fijes. Recibes un correo cada vez.

Está **desactivado por defecto**, así que al actualizar desde una versión anterior no cambia nada hasta que lo actives.

## Activarlo

Abre **Temzilo → Ajustes**. En la tarjeta **Cambios del cliente**:

| Ajuste | Por defecto | Qué hace |
|---|---|---|
| **Permitir que los clientes cambien o cancelen su cita en línea** | Desactivado | El interruptor principal. |
| **Permitir cancelar en línea** | Activado | Quita la marca si los clientes solo pueden mover su cita. |
| **Cancelar hasta** | 24 horas antes de la cita | Pasado ese momento, el cliente ya no puede cancelar en línea. |
| **Cambiar la hora hasta** | 24 horas antes de la cita | Pasado ese momento, el cliente ya no puede mover la cita en línea. |
| **Cambios por cita** | 1 | Cuántas veces puede mover el cliente una misma cita. Con **0**, los clientes solo pueden cancelar. |

Las horas son un número entero de 0 a 720. Un cliente que ha agotado sus cambios o ha pasado el límite ve *Ya no es posible hacer cambios en línea. Ponte en contacto con la tienda.*

### Reglas distintas para un servicio

En la pestaña **Temzilo** del producto, la sección **Cambios del cliente** tiene **Cambios en línea**: usar el ajuste general, **Permitido para este servicio** o
**No permitido para este servicio**, además de **Cancelar hasta (horas)** y **Cambiar la hora hasta (horas)** para ese servicio. Los campos vacíos usan el ajuste general.
La elección del producto prevalece en ambos sentidos: puedes permitir los cambios para un servicio mientras el resto sigue desactivado, o al revés.

## Qué ve el cliente

Solo se puede cambiar una cita **confirmada** de un pedido que no esté cancelado, reembolsado ni fallido. En la página del pedido, incluida la vista del pedido que abres desde **Mi cuenta → Pedidos**, su tarjeta dice
*Puedes cambiar o cancelar esta cita hasta …* con el plazo, y ofrece **Cambiar hora** y **Cancelar cita**.

- **Cambiar hora** abre la tira de días y las horas libres, igual que al pagar. La nueva hora se bloquea primero y la anterior se libera después, así que el cliente nunca se queda
  sin hora. Si alguien se ha quedado entretanto con esa hora, se rechaza y el cliente elige de nuevo. Con varias horas en un pedido, cada cita se mueve por separado.
  El selector se abre en el primer día reservable (horario de trabajo y antelación mínima), no en el día de hoy.
- **Cancelar cita** pide una confirmación que muestra el plazo, tu política de cancelación y cambios, y una nota de que **cancelar no reembolsa el pago automáticamente**. La hora
  vuelve a estar libre para otros clientes.

Los correos de la cita dicen *Ver o cambiar tu reserva* en lugar de *Ver tu reserva* mientras el cliente aún pueda cambiarla.

### Miembros e invitados

| | Cómo cambian una cita |
|---|---|
| **Cliente con sesión iniciada** | Usa los botones de la página del pedido en su cuenta. No necesita nada más. |
| **Invitado** (pidió sin cuenta) | Pulsa **Enviarme un enlace** en la página del pedido. Enviamos un enlace a la **dirección de correo de facturación del pedido**; funciona **una sola vez** y durante **30 minutos**. El enlace abre la página del pedido con los botones. |

El paso adicional para los invitados es intencionado: la dirección de la página del pedido puede quedar en el historial del navegador o en un correo reenviado, así que el invitado demuestra
que puede leer el buzón del pedido *ahora*. Si el enlace ha caducado, la página lo dice y el invitado puede pedir uno nuevo. Un enlace abre todas las citas de ese pedido.

:::note
WooCommerce pide por sí mismo al invitado que confirme su correo de facturación antes de mostrar un pedido de más de 10 minutos. El botón **Enviarme un enlace** aparece siempre que WooCommerce
muestra la página del pedido: justo después de pedir, o cuando el invitado ha confirmado su dirección en el formulario propio de WooCommerce. Temzilo no debilita esa comprobación.
:::

### Si el correo «Enlace para gestionar la cita» está desactivado

El enlace lo envía un correo de WooCommerce llamado **Enlace para gestionar la cita** (**WooCommerce → Ajustes → Correos electrónicos**). Si lo desactivas, los **invitados no podrán cambiar ni
cancelar en línea**: en su tarjeta aparecerá *Ponte en contacto con la tienda*, y la tarjeta Cambios del cliente de Temzilo → Ajustes mostrará un aviso. Los clientes con sesión iniciada no se ven afectados. Mantén
el correo activado si quieres que los invitados usen los cambios del cliente.

## El límite y la reserva más temprana

Al mover una cita se aplican dos reglas, que protegen cosas distintas:

- **Cambiar la hora hasta** decide *si* el cliente aún puede mover la cita.
- **Reserva más temprana** (Temzilo → Horario de trabajo, por defecto 24 horas) decide *qué horas nuevas* se ofrecen. La hora nueva sigue la misma regla que una reserva nueva.

Por ejemplo, con una ventana de cambio de 48 horas y una reserva más temprana de 24 horas, un cliente que está a 50 horas de la cita aún puede moverla, pero la hora nueva solo puede ser una que empiece
dentro de al menos 24 horas. Un cliente que llega a 47 horas de la cita ya no puede moverla.

## Cancelar no toca el pedido {#cancelling-does-not-touch-the-order}

La cancelación de un cliente libera la hora y nada más. **El pedido de WooCommerce se queda como está y no se reembolsa nada automáticamente.** Se le dice al cliente, en la confirmación y en el correo de cancelación,
que se ponga en contacto con la tienda para cualquier reembolso.

Recibes un correo (**El cliente cambió la cita**) con la hora anterior y la nueva, o con la cancelación, y se añade una nota al pedido. Si el pedido estaba pagado, reembólsalo tú en WooCommerce cuando quieras;
un reembolso total también cierra la cita (consulta [Cupones, impuestos y facturas](./coupons-taxes-invoices.md#refunds)). En **Temzilo → Citas**, el historial de la cita dice *por el cliente*, y el número de
cambios usados incluye los movimientos del cliente.

## Si tu sitio está detrás de un proxy

Para evitar que se adivinen claves y los abusos, Temzilo limita los intentos fallidos de abrir una cita con una clave o un inicio de sesión incorrectos (20 en 10 minutos por dirección de visitante), las solicitudes de enlace (3 por pedido y hora y 10 por hora para una dirección de visitante) y la carga de horas libres al cambiar una hora (60 por minuto para una dirección de visitante). Temzilo lee la dirección del visitante desde el servidor y no se fía de las cabeceras reenviadas.

En un sitio detrás de un proxy inverso o una CDN que no pasa la dirección real al servidor, todos los visitantes pueden parecer una sola dirección. Entonces una ráfaga de solicitudes de cualquiera puede agotar estos límites para todos durante un tiempo: los nuevos intentos fallidos, las solicitudes de enlace y las consultas de horas se rechazan hasta que pase la ventana. Si lo ves, pide a tu proveedor de alojamiento que pase la dirección real del visitante a WordPress.
