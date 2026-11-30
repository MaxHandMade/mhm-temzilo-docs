---
sidebar_position: 1
title: "¿Qué es MHM Temzilo?"
description: "Vende citas para servicios en tu propia tienda WooCommerce. Los clientes eligen su franja horaria directamente en la página de finalizar compra."
---

# ¿Qué es MHM Temzilo?

MHM Temzilo convierte un producto de WooCommerce en un **servicio reservable**: una consulta, una clase particular, una sesión de terapia, una
llamada de coaching, una clase en grupo. Tu cliente elige un día y una o varias franjas horarias **dentro de la página de finalizar compra de WooCommerce** y
paga el pedido en un solo paso. Mientras el pago está pendiente, la franja horaria queda bloqueada provisionalmente para él, de modo que nunca la reservan más
clientes de los que permite el producto: uno por defecto, o hasta 50 si estableces una [capacidad](./02-configuration/bookable-product.md#capacity).

![El selector de franjas horarias dentro de la página de finalizar compra de WooCommerce, con dos horas elegidas](/img/docs/checkout/picker-two-hours-en.webp)

## Cómo funciona una reserva

1. **El cliente añade tu servicio al carrito** y va a finalizar la compra.
2. **En la página de finalizar compra elige un día y una o varias franjas horarias.** Las franjas pueden ser de días distintos. Con el precio por franja, la
   cantidad del carrito se ajusta al número de franjas que elija.
3. **Realiza el pedido.** Temzilo bloquea provisionalmente las franjas elegidas mientras se completa el pago:
   - **Pago con tarjeta:** la franja queda bloqueada durante el plazo del pago con tarjeta (45 minutos por defecto).
   - **Transferencia bancaria:** la franja queda bloqueada hasta que vence el plazo de la transferencia (24 horas por defecto). Si no llega ningún pago, el pedido se
     cancela y la franja vuelve a quedar libre.
   - **Pago en el establecimiento** y pedidos gratuitos: la cita se confirma al instante.
4. **La cita se confirma** y el cliente recibe un correo electrónico con un archivo de calendario. También ve sus citas en
   la página del pedido y en *Mi cuenta*.
5. **La gestionas en WordPress:** Temzilo → Citas muestra las citas de hoy, las próximas, las pasadas y las canceladas. Puedes
   cambiar la hora, cancelar o añadir citas manualmente.

## Para quién es

Para cualquiera que venda su tiempo: consultores, tutores y profesores, clínicas y terapeutas, coaches. Una tienda puede tener varios productos
reservables, cada uno con su propia duración, precio, número de franjas por pedido y capacidad: un cliente por franja para una sesión
privada, varios para una clase en grupo o un curso.

## Próximos pasos

- [Instala Temzilo](./01-getting-started/installation.md) y comprueba los requisitos.
- [Ejecuta el asistente de configuración](./01-getting-started/setup-wizard.md): solo te llevará unos minutos.
