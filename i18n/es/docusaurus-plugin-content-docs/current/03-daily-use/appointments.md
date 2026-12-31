---
sidebar_position: 2
title: "Gestión de citas"
description: "La lista de citas, el detalle de una cita, cómo añadir citas a mano, cambiar horas, cancelar y exportar."
---

# Gestión de citas

## La lista de citas

**Temzilo → Citas** se abre con cuatro contadores (**Hoy**, **Esta semana**, **Esperando transferencia** y **Pago en el establecimiento**) y la
lista en cuatro pestañas: **Hoy**, **Próximas**, **Pasadas** y **Cancelada**.

![Temzilo → Citas](/img/docs/admin/appointments-en.webp)

Cada fila muestra la fecha y la hora, el cliente y su teléfono, el servicio, el estado de la cita, el estado del pago y el pedido.
Desde la fila puedes **Abrir** la cita, **Cambiar hora** o **Cancelar**. Todas las horas están en la zona horaria de tu sitio (se muestra debajo
de la lista).

### Plazas reservadas {#seats}

En los productos con una [capacidad](../02-configuration/bookable-product.md#capacity) de más de una plaza, la lista muestra una
columna **Reservadas**: las plazas reservadas y totales de esa franja horaria, por ejemplo **1 / 3**. La columna aparece en cuanto una cita
de la lista pertenece a una franja horaria con más de una plaza; si la capacidad es uno en todas partes, la lista se ve como arriba. Cada cliente que reserva una plaza
tiene su propia fila de cita.

![La columna Reservadas en la lista de citas](/img/docs/admin/appointments-capacity-en.webp)

### Estados

- **Bloqueada provisionalmente**: el cliente está pagando; la franja horaria (o su plaza) se le reserva.
- **Confirmada**: reservada.
- **Completada** / **No se presentó**: las marcas tú después de la cita.
- **Cancelada**.
- **Caducada**: el pago no llegó dentro del tiempo de bloqueo provisional; la franja horaria ha vuelto a quedar libre.
- **Conflicto**: llegó un pago tardío, pero la franja horaria ya estaba ocupada (consulta [más abajo](#conflicts)).

## El detalle de la cita

Haz clic en **Abrir** para ver el cliente, el servicio, la ubicación, el pedido, el número de cambios utilizados y el **Historial** completo de la
cita.

![Detalle de una cita](/img/docs/admin/appointment-detail-en.webp)

Desde aquí puedes:

- **Cambiar hora**: elige un nuevo día y una nueva hora. Primero se bloquea la nueva franja horaria y después se libera la antigua, para que nadie pueda ocuparla
  entretanto. Marca **Enviar la nueva hora al cliente por correo electrónico** para enviar el correo electrónico *Hora de la reserva cambiada*, y **Contar como cambio**
  cuando sea el cliente quien lo haya pedido: gasta uno de sus cambios en línea.
- **Marcar como completada** o **Marcar como «no se presentó»** después de la cita.
- **Cancelar cita…**: la franja horaria vuelve a quedar libre (una cita en *Conflicto* nunca ha ocupado ninguna franja horaria, así que no se libera nada).
- En un pedido por transferencia bancaria pendiente de pago, **ampliar el plazo de pago**.
- **Respuestas del cliente** a tus [preguntas de la reserva](../02-configuration/booking-questions.md), si el servicio las tiene.

Cuando un cliente mueve o cancela su propia cita (consulta [Cambios del cliente](../02-configuration/customer-changes.md)), el historial dice *por el cliente* y recibes un correo. Que el cliente cancele no cambia el pedido de WooCommerce.

Después de una cancelación, la nota del pedido indica cómo está el pago: el cliente pagó, iba a pagar en el local o no pagó nada. Si canceló el cliente, el correo a la tienda dice lo mismo. En una cita pagada también indican la parte del pedido que le corresponde (con descuentos e impuestos incluidos) cuando se puede calcular, y la página de la cita muestra el texto con el enlace **Abrir el pedido** hasta que la reembolses. Temzilo nunca mueve dinero: usa el botón de reembolso del pedido de WooCommerce. Reembolsar el pedido completo cancela todas sus citas.

## Añadir una cita a mano

Para reservas por teléfono o presenciales, haz clic en **+ Añadir cita**, elige el servicio y una franja horaria libre, e introduce el nombre del cliente
(obligatorio), su teléfono y su correo electrónico.
La cita se crea sin un pedido de WooCommerce y se marca como **Manual**.

## Exportar

**Exportar en formato CSV** descarga la lista. El archivo se abre correctamente en Excel con la configuración turca (UTF-8, separador `;`) y las celdas
se protegen frente a fórmulas de hoja de cálculo.

Las respuestas a las preguntas de la reserva aparecen en el archivo CSV, en la columna **Respuestas**.

## Importar desde un archivo CSV {#import}

¿Vienes de otro programa de reservas o de una hoja de cálculo? Haz clic en **Importar en formato CSV**, junto a **Exportar en formato CSV**, y trae tus próximas citas en tres pasos.

1. **Archivo y columnas.** Elige un archivo CSV (hasta 2 MB y 2000 filas, con los nombres de las columnas en la primera). Si tienes un archivo de Excel, guárdalo primero como CSV. El archivo necesita la fecha, la hora de inicio, el servicio y el nombre del cliente; el teléfono, el correo electrónico, la hora de fin y el estado son opcionales. Comprueba qué es cada columna, a cuál de tus servicios corresponde cada nombre del archivo y qué hacer con los estados que Temzilo no conoce.
2. **Comprobación.** Todavía no se añade nada. Ves cuántas filas se añadirán y, en las demás, el motivo: fuera del horario de trabajo, hora ocupada, fecha ilegible, etc.
3. **Resultado.** Descarga las filas no añadidas, corrige las que necesites e importa ese archivo. Las citas que ya están en el calendario no se añaden dos veces.

Conviene saber:

- Solo se añaden las citas futuras; las pasadas se omiten.
- No se envían correos de confirmación. Una casilla del segundo paso decide si los clientes reciben el recordatorio y los correos sobre cambios posteriores.
- Los clientes llegan solo con su cita: no se crean cuentas ni una lista de clientes.
- El archivo se lee en tu navegador y no se guarda en el servidor.

**Deshacer la importación** elimina las citas que añadió y libera sus horas. Las citas modificadas desde entonces o ya empezadas se conservan. La última importación la puede deshacer durante 30 días la persona que la hizo.

## Pagos tardíos y conflictos {#conflicts}

A veces un pago llega después de que su bloqueo provisional haya caducado. Si la franja horaria sigue libre, Temzilo la vuelve a reservar. Si otra persona la ha ocupado
entretanto, la cita se marca como conflicto y la tienda recibe el correo electrónico **Conflicto de reserva**: reembolsa el pedido o asigna
una nueva hora a mano.

Lo mismo ocurre cuando un pedido reembolsado por completo vuelve a estar activo: su hora no se reserva de nuevo por sí sola. Si el cliente ha pagado de nuevo, asigna una hora; de lo contrario, cancela la cita. Tras un reembolso parcial, Temzilo solo te pregunta cuando no está claro qué horas conserva el cliente.
