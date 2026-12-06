---
sidebar_position: 5
title: "Preguntas de la reserva"
description: "Haz hasta 10 preguntas breves por servicio al pagar, y cómo se muestran, exportan, borran y conservan las respuestas."
---

# Preguntas de la reserva

Algunos servicios necesitan un poco de información de antemano: *¿Qué habitación?*, *¿Hay ascensor?*, *¿Algo que debamos saber?* Las **preguntas de la reserva** te permiten hacer hasta **10 preguntas breves por servicio**.
Los clientes las responden al pagar, justo debajo del selector de horas, en una sección llamada **Unas preguntas**.

## Añadir preguntas a un servicio

Abre el producto reservable y ve a su pestaña **Temzilo**. En **Preguntas para el cliente**, pulsa **Añadir pregunta** y elige un tipo:

| Tipo | Lo que ve el cliente | Límites |
|---|---|---|
| **Texto corto** | Un campo de una línea | Hasta 1000 caracteres (500 por defecto). |
| **Texto largo** | Un campo de varias líneas | Hasta 2000 caracteres (1000 por defecto). |
| **Opción** | Una lista de la que elegir una respuesta | De 2 a 20 opciones, una por línea, de hasta 100 caracteres cada una. |
| **Casilla de verificación** | Una única casilla | Si es *obligatoria*, debe estar marcada (por ejemplo, para aceptar una condición). |

Cada pregunta tiene su texto (hasta 190 caracteres), un **Texto de ayuda** opcional (hasta 300 caracteres) y la marca **Obligatoria**. Usa las flechas para reordenar y **Eliminar** para borrar una.
Guarda el producto como de costumbre.

Ten en cuenta:

- Un servicio tiene hasta **10** preguntas, y la suma de los **Máx. de caracteres** de sus preguntas de texto puede ser como mucho 8000.
- Los ajustes no válidos se rechazan al guardar el producto y no se cambia nada.
- Un cliente que deja vacía una pregunta obligatoria, o envía una respuesta demasiado larga, se detiene al pagar con un mensaje.
- Las preguntas se hacen una vez por pedido, aunque el pedido tenga varias horas. Si un cliente paga el pedido más tarde desde la página de pago, se usan las respuestas que ya dio.
- Si una pregunta cambia después, las respuestas ya dadas no cambian: cada respuesta se guarda junto con el texto de la pregunta que vio el cliente.

## No pidas información sensible

Las respuestas son **datos personales**. Pregunta solo lo que necesites para prestar el servicio. En particular, **no pidas datos de salud ni otros datos de categorías especiales**
(por ejemplo alergias, enfermedades, religión u opiniones políticas), ni datos de pago o números de identificación. Las preguntas de la reserva son para detalles prácticos. Si tu servicio
necesita de verdad información sensible, recógela por un canal pensado para ello y que tengas permitido usar.

## Dónde aparecen las respuestas

- En **Temzilo → Citas**, en el detalle de la cita, bajo **Respuestas del cliente**.
- En el cuadro de Temzilo de la pantalla del **pedido**.
- En los correos de la cita para la tienda y para el cliente (no en los correos de pedido ni en las facturas propios de WooCommerce).
- En la **tarjeta de la cita** del cliente, bajo **Tus respuestas**.
- En el archivo de **Exportar en formato CSV**, en una columna **Respuestas** al final, con el formato `Pregunta: respuesta | Pregunta: respuesta`.

:::note
Si cambiaste las plantillas de correo en tu tema, tu copia de `mhmtemzilo-booking-details.php` debe actualizarse para mostrar las respuestas. Las plantillas sobrescritas siguen funcionando, pero no imprimen
las líneas nuevas hasta que vuelvas a copiar el archivo actualizado del plugin y apliques de nuevo tus cambios.
:::

## Privacidad: almacenamiento, exportación, borrado y conservación {#privacy}

- **Se almacenan** en el pedido y en cada cita del pedido, de la misma forma. No se guardan en ninguna caché.
- **Se exportan** con la exportación de datos personales de WordPress (**Herramientas → Exportar datos personales**). También se incluyen las respuestas de pedidos sin cita.
- **Se borran** con la herramienta de borrado de WordPress (**Herramientas → Borrar datos personales**) y cuando un pedido se borra con las herramientas de privacidad propias de WooCommerce. Ambas quitan las
  respuestas de la cita y del pedido.
- **Se conservan** el mismo tiempo que los datos personales de la cita: tras **Conservar los datos personales durante** (**Temzilo → Ajustes**, 24 meses por defecto) las respuestas se eliminan junto con el nombre,
  el correo y el teléfono. La fecha, el servicio y el estado se quedan para las estadísticas.
- **Borrar todos los datos de Temzilo al borrar el plugin** también elimina las respuestas guardadas en los pedidos. La línea de la cita en el pedido (fecha y hora) se queda como historial del pedido. Borra el plugin
  con WooCommerce activo para que las respuestas se eliminen a través de WooCommerce.

:::caution
Los 24 meses son un valor por defecto del plugin, no asesoramiento jurídico. **Comprueba las obligaciones de conservación de tu país** (por ejemplo, para ventas a distancia o registros fiscales) y ajusta el periodo
en consecuencia. Temzilo no añade ningún texto legal por ti.
:::
