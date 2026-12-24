---
sidebar_position: 1
title: Installation
description: Requirements, installing from WordPress.org (or a ZIP), and what happens on activation.
---

# Installation

## Requirements

| | Minimum |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Database | MySQL or MariaDB with InnoDB |
| Checkout page | Must use the WooCommerce **Checkout block** |

Temzilo is tested up to WordPress 7.2 and WooCommerce 11.4.

Since Temzilo 1.6.0, PHP 8.2 or newer is required. A site on PHP 8.1 sees the update but cannot install it, and stays on 1.5.2 until PHP is updated. Your host can tell you how to change the PHP version.

:::warning The checkout page must use the Checkout block
The time picker lives inside the WooCommerce **Checkout block**. The classic checkout (the `[woocommerce_checkout]` shortcode)
cannot sell bookable services. If your checkout page is still classic, Temzilo shows a warning in WordPress admin, and the setup
wizard offers a button that opens the page so you can convert it to blocks.
:::

## Install the plugin

Temzilo is a free plugin from the WordPress.org plugin directory. Install and activate WooCommerce first, then:

1. In WordPress go to **Plugins → Add Plugin** and search for **MHM Temzilo**.
2. Click **Install Now**, then **Activate**.

### Install from a ZIP file

If you cannot reach the directory from your site (for example on a locked-down host), download the plugin ZIP from its
[WordPress.org page](https://wordpress.org/plugins/mhm-temzilo/) and upload it:

1. Go to **Plugins → Add Plugin → Upload Plugin**, choose the ZIP and click **Install Now**.
2. Click **Activate**.

## What happens on activation

Right after you activate it, Temzilo opens the **setup wizard**. It walks you through your service, your working hours, your
bookable product and a check of your checkout page. Continue with [the setup wizard](./setup-wizard.md).

You can also choose **Skip for now, I'll finish later**. Until the setup is complete, a checklist on **Temzilo → Appointments**
shows what is still missing, and you can open the wizard again at any time from **Temzilo → Settings**.

## Updating

Updates come through WordPress.org like any other plugin from the directory. When a new version is out, the **Plugins** screen
(and **Dashboard → Updates**) shows it: click **Update now**. If you turned on automatic updates for Temzilo, WordPress does it
for you.

Your appointments, working hours and settings are kept. Updating does not open the setup wizard again.

If you installed Temzilo from a ZIP file, it is still the same plugin and updates arrive the same way.

:::note Coming from an earlier version
Versions before 1.2.0 were distributed privately under a different name. MHM Temzilo 1.2.0 installs fresh: it does not read the
data of those versions.
:::
