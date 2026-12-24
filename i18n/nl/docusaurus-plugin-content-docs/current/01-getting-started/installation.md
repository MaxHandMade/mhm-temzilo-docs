---
sidebar_position: 1
title: "Installatie"
description: "Vereisten, installeren vanaf WordPress.org (of via een ZIP-bestand) en wat er gebeurt bij activering."
---

# Installatie

## Vereisten

| | Minimum |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Database | MySQL of MariaDB met InnoDB |
| Afrekenpagina | Moet het WooCommerce-**Afrekenen-blok** gebruiken |

Temzilo is getest tot en met WordPress 7.2 en WooCommerce 11.4.

Sinds Temzilo 1.6.0 is PHP 8.2 of nieuwer vereist. Een site met PHP 8.1 ziet de update, maar kan hem niet installeren en blijft op 1.5.2 tot PHP is bijgewerkt. Je hostingprovider kan je vertellen hoe je de PHP-versie wijzigt.

:::warning De afrekenpagina moet het Afrekenen-blok gebruiken
De tijdkiezer zit in het WooCommerce-**Afrekenen-blok**. Met de klassieke afrekenpagina (de `[woocommerce_checkout]`-shortcode)
kun je geen boekbare diensten verkopen. Is je afrekenpagina nog klassiek, dan toont Temzilo een waarschuwing in de WordPress-beheeromgeving, en de installatiewizard biedt een knop die de pagina opent zodat je deze naar blokken kunt omzetten.
:::

## De plugin installeren

Temzilo is een gratis plugin uit de pluginmap van WordPress.org. Installeer en activeer eerst WooCommerce en dan:

1. Ga in WordPress naar **Plugins → Plugin toevoegen** en zoek naar **MHM Temzilo**.
2. Klik op **Nu installeren** en daarna op **Activeren**.

### Installeren vanaf een ZIP-bestand

Als je de pluginmap niet vanaf je site kunt bereiken (bijvoorbeeld bij een afgeschermde host), download dan het ZIP-bestand van de plugin van de
[WordPress.org-pagina](https://wordpress.org/plugins/mhm-temzilo/) en upload het:

1. Ga naar **Plugins → Plugin toevoegen → Plugin uploaden**, kies het ZIP-bestand en klik op **Nu installeren**.
2. Klik op **Activeren**.

## Wat er gebeurt bij activering

Direct nadat je Temzilo hebt geactiveerd, opent de **installatiewizard**. Die leidt je door je dienst, je werktijden, je
boekbare product en een controle van je afrekenpagina. Ga verder met [de installatiewizard](./setup-wizard.md).

Je kunt ook kiezen voor **Nu overslaan, ik maak het later af**. Zolang de installatie niet voltooid is, toont een checklist op **Temzilo → Afspraken**
wat er nog ontbreekt, en je kunt de wizard op elk moment opnieuw openen via **Temzilo → Instellingen**.

## Bijwerken

Updates komen via WordPress.org, net als bij elke andere plugin uit de pluginmap. Zodra er een nieuwe versie is, toont het scherm **Plugins**
(en **Dashboard → Updates**) deze: klik op **Nu bijwerken**. Als je automatische updates voor Temzilo hebt ingeschakeld, doet WordPress het
voor je.

Je afspraken, werktijden en instellingen blijven behouden. Bijwerken opent de installatiewizard niet opnieuw.

Als je Temzilo vanaf een ZIP-bestand hebt geïnstalleerd, is het nog steeds dezelfde plugin en komen updates op dezelfde manier binnen.

:::note Overstappen vanaf een eerdere versie
Versies vóór 1.2.0 werden privé verspreid onder een andere naam. MHM Temzilo 1.2.0 wordt als nieuwe installatie geïnstalleerd: het leest de
gegevens van die versies niet.
:::
