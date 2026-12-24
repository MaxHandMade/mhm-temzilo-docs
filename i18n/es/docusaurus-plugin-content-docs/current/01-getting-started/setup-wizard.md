---
sidebar_position: 2
title: "Asistente de configuración"
description: "Los cinco pasos del asistente de configuración de Temzilo y lo que guarda cada uno."
---

# Asistente de configuración

El asistente se abre justo después de activar Temzilo. Se tarda unos tres minutos y puedes cambiar cada respuesta más adelante. Puedes
salir en cualquier momento con **Terminar más tarde**; tu progreso se guarda paso a paso.

![La pantalla de bienvenida del asistente](/img/docs/wizard/step-0-en.webp)

## Paso 1 — Servicio {#step-1}

Elige lo que vendes: **Consultoría**, **Clase / formación**, **Cita / sesión** u **Otro servicio**. Temzilo usa tu
elección para sugerir duraciones y textos. Después elige cuánto dura una cita: 30, 45, 60, 90 o 120 minutos, u **Otro…** para cualquier múltiplo de
15 minutos entre 15 y 480 (8 horas).

La duración que elijas aquí es una «hora» que reserva tu cliente. Los clientes que quieran sesiones más largas pueden reservar varias seguidas; esto
lo permites en el paso 3.

![Paso 1: tipo de servicio y duración de la cita](/img/docs/wizard/step-1-en.webp)

## Paso 2 — Horario de trabajo {#step-2}

Empieza con un patrón predefinido —**Entre semana 9–18**, **Tardes 16–22, lun–sáb**, **Todos los días 10–20** o **Entre semana con pausa
para comer**— y después ajusta los días. El panel de la derecha muestra lo que verán tus clientes al finalizar la compra y cuántas citas
caben en un día y en una semana.

Para continuar, al menos un día debe estar abierto: una tienda sin horario de apertura no tiene nada que vender.

Este es tu horario de trabajo general. Más adelante, un servicio concreto puede tener [su propio horario](../02-configuration/working-hours.md#service-hours).

![Paso 2: horario de trabajo con la vista previa del cliente](/img/docs/wizard/step-2-en.webp)

## Paso 3 — Producto {#step-3}

Decide qué compra el cliente:

- **Crear un producto nuevo**: introduce un nombre y el precio de una hora. Temzilo crea un producto de WooCommerce virtual y publicado.
- **Usar un producto existente**: elige uno de tus productos y fija su precio de una hora. Si el producto es un borrador o es privado,
  el asistente te avisa de que se publicará.

El precio debe ser un número válido; se permite 0 (por ejemplo, para una primera consulta gratuita). Si no, el asistente muestra **Introduce un precio
válido.**

Si el producto que eliges **ya es reservable**, conserva su propia duración, su mínimo de horas (nunca superior al máximo que elijas) y sus precios; volver a ejecutar el asistente no
los restablece (solo responder **Sí** a la pregunta de abajo cambia un producto de precio fijo a un precio por hora). Cuando su duración es distinta de la del paso 1, el paso muestra **Este producto conserva su propia duración (… min). Cámbiala
en la pestaña Temzilo del producto.**, y la vista previa del cliente y el resumen del paso 5 usan la duración del producto.

Después responde a **¿Puede un cliente reservar más de una hora a la vez?**

- **No, una hora**: una cita por pedido, precio fijo.
- **Sí**: el precio se multiplica por el número de horas. Fija el **Máximo por pedido** (de 2 a 10); la tabla de abajo muestra el precio para
  cada número de horas.

![Paso 3: producto, precio y horas por pedido](/img/docs/wizard/step-3-en.webp)

## Paso 4 — Comprobación de la página de finalizar compra {#step-4}

Temzilo comprueba tres cosas cada vez que se abre este paso:

- **Zona horaria**: una zona horaria de ciudad (por ejemplo, Europe/Istanbul) es correcta. Un desfase UTC fijo (como +03:00) se marca como
  **Comprobar**, porque no sigue los cambios de horario de verano. Cámbiala en **Ajustes → Generales**.
- **Método de pago**: debe haber al menos un método de pago activado en WooCommerce. Si no hay ninguno, la fila muestra **Activa uno en
  WooCommerce → Ajustes → Pagos.**
- **Bloque de finalizar compra**: la página de finalizar compra debe usar el bloque Finalizar compra. Si no lo usa, el botón **Convertir la página de finalizar compra en
  bloques** abre el editor de la página: selecciona el bloque Finalizar compra clásico y elige **Transformar en bloques**.

Cada fila que requiere atención tiene un enlace **Cómo corregirlo** a la respuesta correspondiente de las [preguntas frecuentes](../05-faq/faq.md) (se abre en una pestaña
nueva). Los elementos marcados como **Comprobar** no te impiden avanzar; puedes continuar o elegir **Lo haré más tarde**.

![Paso 4: la comprobación de la página de finalizar compra](/img/docs/wizard/step-4-en.webp)

## Paso 5 — Listo {#step-5}

Un resumen de tu servicio, tu horario de trabajo, tu producto y tu página de finalizar compra. **Cambiar** te lleva de vuelta a ese paso (la fila de finalizar compra solo
lo tiene cuando algo requiere atención). Antes de tu
primer cliente, usa **Probar una reserva** (abre la página de tu producto en una pestaña nueva) para reservar tú mismo una cita de prueba: comprueba que la franja horaria
se cierra y que llegan los correos electrónicos.

Abajo del todo, **Guía de configuración inicial** abre esta página en una pestaña nueva.

![Paso 5: resumen](/img/docs/wizard/step-5-en.webp)

## La lista de comprobación de la configuración

Hasta que estén completados los tres elementos obligatorios —horario de trabajo, página de finalizar compra y un producto reservable—, **Temzilo → Citas**
muestra una lista de comprobación encima del listado. Desaparece sola cuando se completa la configuración, o puedes ocultarla.

El horario de trabajo también cuenta como completado cuando el horario general está vacío pero un producto reservable publicado tiene horario propio. El elemento muestra entonces **Definido por servicio**.

![La lista de comprobación de la configuración en la página Citas](/img/docs/checklist/checklist-en.webp)

## Volver a ejecutar el asistente

Ve a **Temzilo → Ajustes** y haz clic en **Abrir el asistente de configuración**. Empieza con tus ajustes actuales y con tu producto reservable
existente seleccionado. Un producto reservable existente conserva su propia duración, su mínimo de horas y sus precios (consulta el
[paso 3](#step-3)).
