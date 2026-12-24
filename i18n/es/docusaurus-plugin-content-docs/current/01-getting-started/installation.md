---
sidebar_position: 1
title: "Instalación"
description: "Requisitos, instalación desde WordPress.org (o desde un ZIP) y qué ocurre al activarlo."
---

# Instalación

## Requisitos

| | Mínimo |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Base de datos | MySQL o MariaDB con InnoDB |
| Página de finalizar compra | Debe usar el **bloque de Finalizar compra** de WooCommerce |

Temzilo está probado hasta WordPress 7.2 y WooCommerce 11.4.

Desde Temzilo 1.6.0 se necesita PHP 8.2 o superior. Un sitio con PHP 8.1 ve la actualización, pero no puede instalarla y se queda en la 1.5.2 hasta que se actualice PHP. Tu proveedor de alojamiento puede decirte cómo cambiar la versión de PHP.

:::warning La página de finalizar compra debe usar el bloque de Finalizar compra
El selector de hora se encuentra dentro del **bloque de Finalizar compra** de WooCommerce. La página de finalizar compra clásica (el shortcode `[woocommerce_checkout]`)
no puede vender servicios reservables. Si tu página de finalizar compra sigue siendo clásica, Temzilo muestra un aviso en la administración de WordPress, y el asistente
de configuración ofrece un botón que abre la página para que puedas convertirla a bloques.
:::

## Instalar el plugin

Temzilo es un plugin gratuito del directorio de plugins de WordPress.org. Primero instala y activa WooCommerce y, después:

1. En WordPress, ve a **Plugins → Añadir plugin** y busca **MHM Temzilo**.
2. Haz clic en **Instalar ahora** y, después, en **Activar**.

### Instalar desde un archivo ZIP

Si no puedes acceder al directorio desde tu sitio (por ejemplo, en un alojamiento restringido), descarga el ZIP del plugin desde su
[página de WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) y súbelo:

1. Ve a **Plugins → Añadir plugin → Subir plugin**, elige el ZIP y haz clic en **Instalar ahora**.
2. Haz clic en **Activar**.

## Qué ocurre al activarlo

Nada más activarlo, Temzilo abre el **asistente de configuración**. Te guía por tu servicio, tu horario de trabajo, tu
producto reservable y una comprobación de tu página de finalizar compra. Continúa con [el asistente de configuración](./setup-wizard.md).

También puedes elegir **Omitir por ahora, lo terminaré más tarde**. Hasta que la configuración esté completa, una lista de comprobación en **Temzilo → Citas**
muestra lo que aún falta, y puedes volver a abrir el asistente en cualquier momento desde **Temzilo → Ajustes**.

## Actualización

Las actualizaciones llegan a través de WordPress.org como las de cualquier otro plugin del directorio. Cuando sale una nueva versión, la pantalla **Plugins**
(y **Escritorio → Actualizaciones**) la muestra: haz clic en **Actualizar ahora**. Si has activado las actualizaciones automáticas para Temzilo, WordPress lo hace
por ti.

Tus citas, tu horario de trabajo y tus ajustes se conservan. La actualización no vuelve a abrir el asistente de configuración.

Si instalaste Temzilo desde un archivo ZIP, sigue siendo el mismo plugin y las actualizaciones llegan de la misma forma.

:::note Si vienes de una versión anterior
Las versiones anteriores a la 1.2.0 se distribuían de forma privada con otro nombre. MHM Temzilo 1.2.0 se instala desde cero: no lee los
datos de esas versiones.
:::
