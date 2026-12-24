---
sidebar_position: 1
title: "Preguntas frecuentes"
description: "Finalizar compra clásico, avisos de zona horaria, métodos de pago, capacidad, bloqueos provisionales, correos electrónicos y desinstalación."
---

# Preguntas frecuentes

## El selector de horas no aparece al finalizar la compra {#picker-missing}

Comprueba dos cosas:

1. **La página de finalizar compra usa el bloque Finalizar compra.** La página de finalizar compra clásica (shortcode `[woocommerce_checkout]`) no puede vender servicios
   reservables; Temzilo muestra un aviso en la administración de WordPress cuando se usa. Abre la página de finalizar compra en el editor, selecciona el bloque
   Finalizar compra clásico y elige **Transformar en bloques**.
2. **El producto del carrito es reservable:** **Producto reservable** está marcado en su pestaña Temzilo.

## Un cliente no ve ninguna franja horaria libre {#no-free-times}

El selector solo ofrece franjas horarias que están dentro del horario de trabajo del servicio, que no están cerradas para esa fecha, que no están ya completas y que están dentro del
periodo de reserva: desde **Reserva más temprana** (por defecto, 24 horas de antelación) hasta **Reserva más lejana** (por defecto, 14 días de antelación). Si el producto tiene una
duración larga, también necesita un tramo lo bastante largo para que quepa. Revisa **Temzilo → Horario de trabajo** y la pestaña Temzilo del producto (el servicio puede tener [su propio horario](../02-configuration/working-hours.md#service-hours)).

## ¿Pueden varios clientes reservar la misma franja horaria? {#capacity}

Sí. Por defecto, un solo cliente reserva cada franja horaria, pero puedes permitir hasta 50: configura **Capacidad (plazas por franja)** en la pestaña
Temzilo del producto. Así, los clientes ven cuántas plazas quedan y la lista de citas muestra las plazas reservadas y totales. Consulta
[Capacidad](../02-configuration/bookable-product.md#capacity).

## ¿Se pueden reservar dos servicios a la misma hora? {#two-services}

No. Dos servicios distintos no se pueden reservar para el mismo momento, aunque cada uno tenga su propio horario de trabajo.

## ¿Puede un servicio tener su propio horario? {#service-hours}

Sí. En la pestaña Temzilo del producto, en **Horario de trabajo**, elige **Horario propio para este servicio**. Consulta [Servicios con horario propio](../02-configuration/working-hours.md#service-hours).

## El asistente dice que hay que revisar la zona horaria {#time-zone}

Tu sitio usa un desfase UTC fijo (por ejemplo, UTC+3) en lugar de una ciudad. Un desfase fijo no sigue los cambios del horario de verano.
Elige tu ciudad en **Ajustes → Generales → Zona horaria**.

## El asistente dice que no hay ningún método de pago activado {#no-payment-method}

Sin uno, los clientes no pueden pagar. Activa al menos un método de pago en **WooCommerce → Ajustes → Pagos**. La transferencia bancaria, los pagos
con tarjeta y el pago en el establecimiento funcionan con Temzilo.

## ¿Qué diferencia hay entre «bloqueada provisionalmente» y «confirmada»? {#held-vs-confirmed}

**Bloqueada provisionalmente** significa que el cliente ha realizado el pedido y está pagando: nadie más puede ocupar la franja horaria (o, con una capacidad superior a uno,
su plaza), pero la cita aún no está reservada. Cuando llega el pago, pasa a **Confirmada**. Si no llega dentro del tiempo de bloqueo provisional, la franja horaria vuelve a quedar libre. Consulta
[Lo que ven tus clientes](../03-daily-use/customer-checkout.md#while-paying).

## Un cliente dice que no puede reservar: «demasiadas reservas pendientes de pago» {#too-many-holds}

Para evitar que un visitante bloquee muchas franjas horarias sin pagar, Temzilo limita cuántas reservas sin pagar pueden estar pendientes a la vez. El cliente
debe completar sus pedidos anteriores sin pagar o volver a intentarlo cuando hayan caducado esos bloqueos provisionales.

## Los clientes no reciben los correos electrónicos {#emails}

Los correos electrónicos de Temzilo son correos electrónicos de WooCommerce. Comprueba que cada uno esté activado en **WooCommerce → Ajustes → Correos electrónicos** y que tu sitio
pueda enviar correos electrónicos (que lleguen los propios correos de pedidos de WooCommerce). Muchos alojamientos necesitan un plugin SMTP para una entrega fiable.

## ¿Qué pasa con mis datos si borro el plugin? {#uninstall}

Por defecto se **conservan**: las citas, el horario de trabajo y los ajustes se quedan en la base de datos y los vuelves a encontrar si instalas
Temzilo más adelante. Para eliminarlo todo al borrar el plugin, marca antes **Borrar todos los datos de Temzilo al borrar el plugin** en
**Temzilo → Ajustes**. Los pedidos de WooCommerce nunca se borran.

## ¿Pueden los clientes cambiar o cancelar su cita? {#customer-changes}

Solo si tú lo permites. Activa los cambios del cliente en **Temzilo → Ajustes** y fija las horas límite y el número de cambios. Los clientes con sesión iniciada usan los botones de la página de su pedido; los invitados pulsan **Enviarme un enlace**
y reciben por correo un enlace de un solo uso, válido durante 30 minutos. Que un cliente cancele libera la hora, pero nunca cambia el pedido de WooCommerce ni reembolsa nada: reembólsalo en WooCommerce si quieres.
Consulta [Cambios del cliente](../02-configuration/customer-changes.md).

## ¿Funciona Temzilo con cupones? {#coupons}

Sí, en los casos que se enumeran en la [página de cupones](../02-configuration/coupons-taxes-invoices.md): WooCommerce aplica los cupones de porcentaje y los de importe fijo por producto sobre el precio. Un cupón de importe fijo por producto sigue la regla de WooCommerce: el descuento se multiplica por la cantidad, aquí el número de horas elegidas, así que se aplica una vez por hora y no una vez por pedido. Un cupón del 100 % hace gratuito el pedido y la cita se confirma de inmediato. Consulta [Cupones, impuestos y facturas](../02-configuration/coupons-taxes-invoices.md).

## Cambié las plantillas de correo en mi tema. ¿Aparecerán las respuestas de la reserva? {#email-templates}

No hasta que copies la plantilla nueva. Tus plantillas sobrescritas siguen funcionando, pero las respuestas las imprime el archivo actualizado `mhmtemzilo-booking-details.php` (HTML y texto plano) de la carpeta
`templates/emails/` del plugin. Cópialo de nuevo en la carpeta `woocommerce/emails/` de tu tema y aplica otra vez tus cambios.

## ¿Dónde puedo pedir ayuda? {#help}

En el [foro de soporte de MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) en WordPress.org. Consulta
[Obtener ayuda](../04-support/support.md) para saber qué información incluir.
