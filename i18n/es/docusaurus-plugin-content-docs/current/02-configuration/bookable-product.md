---
sidebar_position: 2
title: "Producto reservable"
description: "Haz que un producto de WooCommerce sea reservable y define su duración, las franjas por pedido, la capacidad, los precios, el horario de trabajo y el periodo de reserva."
---

# Producto reservable

Cualquier producto **simple** o **variable** de WooCommerce puede venderse como citas. El asistente de configuración crea o prepara uno por ti;
para más productos, o para ajustar uno con más detalle, abre el producto y ve a **Datos del producto → Temzilo**.

![La pestaña Temzilo en Datos del producto](/img/docs/admin/product-tab-en.webp)

## Campos

| Campo | Qué hace |
|---|---|
| **Producto reservable** | Activa las reservas para este producto. El selector de horas aparece al finalizar compra cuando el producto está en el carrito. |
| **Duración de la franja (minutos)** | Cuánto dura una cita. Un múltiplo de 15, de 15 a 480 (8 horas). |
| **Mínimo de franjas** / **Máximo de franjas** | Cuántas franjas puede reservar un cliente en un pedido, de 1 a 10 (mínimo ≤ máximo). Para sesiones de 2–3 horas, establece el máximo en 3 y usa el precio *Por franja*. |
| **Capacidad (plazas por franja)** | Cuántos clientes pueden reservar la misma franja, de 1 a 50. Si se deja vacío, es 1. Consulta [Capacidad](#capacity). |
| **Precios** | **Por franja**: el precio del producto corresponde a una franja; la cantidad del carrito sigue el número de franjas elegidas. **Fijo (una sola franja)**: un único precio para una cita. |
| **Ubicación** | Opcional. Se muestra con la cita (por ejemplo, una dirección u «Online»). |
| **Reserva más temprana (horas de antelación)** | Opcional. Déjalo vacío para usar la regla general de Temzilo → Horario de trabajo. |
| **Reserva más tardía (días de antelación)** | Opcional, de 1 a 62. Déjalo vacío para usar la regla general. |
| **Política de cancelación y cambios** | Opcional. Déjalo vacío para usar la política general de Temzilo → Ajustes. |
| **Horario de trabajo** | **Horario de trabajo general** (por defecto) u **Horario propio para este servicio**. Consulta [Servicios con horario propio](./working-hours.md#service-hours). |
| **Cambios del cliente** | Opcional. Permite o prohíbe los cambios en línea para este servicio y fija sus propias horas límite. Consulta [Cambios del cliente](./customer-changes.md). |
| **Preguntas para el cliente** | Opcional. Hasta 10 preguntas breves al pagar. Consulta [Preguntas de la reserva](./booking-questions.md). |

Si un valor no es válido (por ejemplo, una duración de 50 o 600 minutos), WooCommerce muestra un error en la parte superior de la página del producto —para
la duración: *Temzilo: la duración de la franja debe ser un múltiplo de 15 minutos (de 15 a 480).*— y no se guarda ninguno de los campos de Temzilo, de modo que
el producto conserva sus ajustes anteriores.

## Capacidad {#capacity}

De forma predeterminada, una franja pertenece a un solo cliente: una vez reservada, nadie más puede elegirla. Para una clase en grupo, una lección o un
taller, establece **Capacidad (plazas por franja)** en el número de clientes que pueden reservar la misma franja, hasta 50.

![El campo de capacidad en la pestaña Temzilo, establecido en 3](/img/docs/admin/product-capacity-en.webp)

Con más de una plaza:

- el selector de horas al finalizar compra muestra cuántas plazas quedan bajo cada franja (por ejemplo, **quedan 2 plazas**). Una franja cuyas plazas
  estén todas ocupadas deja de ofrecerse. Consulta [Lo que ven tus clientes](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Citas** muestra una columna **Reservadas** con las plazas reservadas y totales de cada franja (por ejemplo, **1 / 3**). Consulta
  [Gestionar las citas](../03-daily-use/appointments.md#seats).

**Cambiar la capacidad más adelante:**

- **Reducirla nunca cancela las reservas existentes.** Si una franja próxima ya tiene más reservas que la nueva capacidad, un aviso
  en la página del producto te lo indica después de guardar: las reservas existentes se mantienen y esa franja no admite nuevas reservas hasta que se liberen
  plazas.
- **Aumentarla se aplica a las franjas que aún no tienen reservas.** Una franja que ya tiene reservas conserva el número de plazas con el que se
  reservó.

Una capacidad fuera del rango de 1 a 50 (o que no sea un número entero) no se guarda: WooCommerce muestra *Temzilo: la capacidad debe ser un número entero
de 1 a 50.* y no se guarda ninguno de los campos de Temzilo.

## Precio

El precio es el precio normal del producto en WooCommerce. Con el precio **Por franja**, es el precio de una franja: un cliente que reserva
tres franjas paga tres veces el precio. Se permite un precio de 0 (por ejemplo, para una primera consulta gratuita).

## Todos los productos reservables de un vistazo

**Temzilo → Ajustes → Productos reservables** muestra todos los productos reservables con su duración, horas por pedido y precios, y enlaza
a la pestaña Temzilo de cada producto.
