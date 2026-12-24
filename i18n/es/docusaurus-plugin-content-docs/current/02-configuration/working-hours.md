---
sidebar_position: 1
title: "Horario de trabajo y reglas de reserva"
description: "Horario semanal, días cerrados y horas adicionales, y las reglas que deciden qué franjas horarias pueden reservar los clientes."
---

# Horario de trabajo y reglas de reserva

Todo lo de esta página está en **Temzilo → Horario de trabajo**. Los cambios se aplican a las nuevas reservas en cuanto haces clic en **Guardar
cambios**; las citas existentes no se mueven.

Una excepción: un servicio concreto puede tener su propio horario. Se define en el producto; consulta [Servicios con horario propio](#service-hours).

![Temzilo → Horario de trabajo](/img/docs/admin/working-hours-en.webp)

## Horario semanal

Marca los días que trabajas y establece el horario. Un día puede tener **más de un tramo**: haz clic en **+ tramo** para añadir uno. El hueco
entre dos tramos es una pausa (por ejemplo, una pausa para comer: 09:00–12:00 y 13:00–18:00). Los días sin marcar están cerrados.

Los clientes solo pueden elegir franjas horarias que quepan completamente dentro de un tramo.

Este es el **horario de trabajo general**. Todos los servicios lo siguen mientras no les des uno propio.

## Días cerrados y horas adicionales

Usa **Añadir horario cerrado o apertura adicional** para una fecha concreta:

- **Cerrado**: un festivo, un día libre o solo unas horas.
- **Apertura adicional**: abrir un día o en unas horas en las que normalmente no trabajas.

Cada entrada puede llevar una nota breve para ti. Las entradas aparecen en una lista con un enlace **Borrar**.

Los días cerrados se aplican a todos los servicios. Las aperturas adicionales no se aplican a los servicios con horario propio.

## Servicios con horario propio {#service-hours}

Algunos servicios solo se ofrecen ciertos días o a ciertas horas. A un servicio así puedes darle su propio horario semanal:

1. Abre el producto y ve a **Datos del producto → Temzilo**.
2. En **Horario de trabajo**, elige **Horario propio para este servicio**. Empieza como una copia de tu horario general. Si está vacío, empieza de lunes a viernes, de 09:00 a 17:00.
3. Cambia los días y las horas. Al menos un día tiene que estar abierto.
4. Guarda el producto.

Con **Horario de trabajo general** (el valor por defecto), el servicio sigue esta página.

En un servicio con horario propio:

- Su horario **sustituye** al horario semanal. Cambiar el horario semanal no le afecta.
- Los días cerrados se siguen aplicando. Las aperturas adicionales, no.
- Las reglas de reserva de abajo no cambian.

Todas las variaciones de un producto variable comparten este horario. Dos servicios distintos no se pueden reservar para el mismo momento, aunque cada uno tenga su propio horario.

Cuando al menos un servicio tiene horario propio, **Temzilo → Horario de trabajo** muestra la lista **Servicios con horario propio**, con los días abiertos de cada uno. Haz clic en un nombre para abrir la pestaña Temzilo de ese producto.

**Citas reservadas fuera del nuevo horario.** Si guardas un horario nuevo para un servicio y algunas de sus citas reservadas ya no caben, un aviso en la página del producto te dice cuántas son y muestra las primeras horas. No se cancela nada. Haz clic en **Abrir las citas** y decide qué hacer con cada una.

Para volver atrás, elige **Horario de trabajo general** en la pestaña Temzilo y guarda el producto.

## Reglas de reserva

| Regla | Valor predeterminado | Qué hace |
|---|---|---|
| Duración de la cita | 30 minutos | Duración predeterminada de una cita. Un producto puede establecer su propia duración en su pestaña Temzilo. Un múltiplo de 15 minutos, como máximo 480 (8 horas). |
| Reserva más temprana | 24 horas de antelación | Con cuánta antelación mínima puede reservar un cliente. Con 24, un cliente no puede reservar una franja horaria que empiece en las próximas 24 horas. |
| Reserva más lejana | 14 días de antelación | Con cuánta antelación máxima pueden reservar los clientes (de 1 a 62 días). |
| Tiempo de margen entre citas | 0 minutos | Tiempo libre que se reserva después de cada cita. En las horas seguidas de un pedido, solo una vez, después de la última. |
| Plazo de pago para transferencias bancarias | 24 horas | La franja horaria se mantiene en bloqueo provisional durante este tiempo para un pedido con transferencia bancaria. Cuando se agota, el pedido se cancela y la franja horaria vuelve a quedar libre. |
| Duración del bloqueo provisional para pagos con tarjeta | 45 minutos | La franja horaria se mantiene en bloqueo provisional durante este tiempo mientras se completa un pago con tarjeta (como mínimo 15). Si el pago no llega, la franja horaria vuelve a quedar libre; el pedido en sí no se cancela. Con PayTR, Temzilo usa automáticamente el mayor entre este valor y el límite de tiempo propio de PayTR + 15 minutos; con otros proveedores de pago con tarjeta, configúralo tú mismo con un valor superior al límite de tiempo del proveedor. |
| Correo electrónico de recordatorio | Activado, 24 horas antes | Envía al cliente un recordatorio antes de la cita. Un ajuste nuevo también se aplica a las citas ya reservadas. |

Los productos pueden sobrescribir **Reserva más temprana** y **Reserva más lejana** en su propia pestaña Temzilo; consulta
[Producto reservable](./bookable-product.md).

## Zona horaria

Temzilo muestra y reserva todas las horas en la zona horaria de tu sitio, configurada en **Ajustes → Generales**. Elige una **ciudad** (por ejemplo,
Europe/Istanbul) en lugar de un desfase fijo como UTC+3: una ciudad sigue los cambios de horario de verano, un desfase fijo no. El
asistente de configuración (paso 4) te avisa cuando se usa un desfase fijo.

Temzilo libera por sí solo los bloqueos provisionales caducados; no necesitas configurar nada para ello.
