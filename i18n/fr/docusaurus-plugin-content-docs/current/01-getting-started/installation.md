---
sidebar_position: 1
title: "Installation"
description: "Prérequis, installation depuis WordPress.org (ou à partir d’un fichier ZIP) et ce qui se passe à l’activation."
---

# Installation

## Prérequis

| | Minimum |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Base de données | MySQL ou MariaDB avec InnoDB |
| Page de validation de la commande | Doit utiliser le **bloc Validation de la commande** de WooCommerce |

Temzilo est testé jusqu’à WordPress 7.2 et WooCommerce 11.4.

Depuis Temzilo 1.6.0, PHP 8.2 ou une version plus récente est requis. Un site en PHP 8.1 voit la mise à jour mais ne peut pas l’installer ; il reste en 1.5.2 tant que PHP n’est pas mis à jour. Votre hébergeur peut vous indiquer comment changer la version de PHP.

:::warning La page de validation de la commande doit utiliser le bloc Validation de la commande
Le sélecteur d’horaire se trouve dans le **bloc Validation de la commande** de WooCommerce. La validation de commande classique (le code court `[woocommerce_checkout]`)
ne permet pas de vendre des services réservables. Si votre page de validation de la commande est encore classique, Temzilo affiche un avertissement dans l’administration de WordPress, et l’assistant
de configuration propose un bouton qui ouvre la page afin que vous puissiez la convertir en blocs.
:::

## Installer l’extension

Temzilo est une extension gratuite du répertoire des extensions WordPress.org. Installez et activez d’abord WooCommerce, puis :

1. Dans WordPress, allez dans **Extensions → Ajouter une extension** et recherchez **MHM Temzilo**.
2. Cliquez sur **Installer maintenant**, puis sur **Activer**.

### Installer à partir d’un fichier ZIP

Si vous ne pouvez pas accéder au répertoire depuis votre site (par exemple chez un hébergeur très restrictif), téléchargez le fichier ZIP de l’extension depuis sa
[page WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) et téléversez-le :

1. Allez dans **Extensions → Ajouter une extension → Téléverser une extension**, choisissez le fichier ZIP et cliquez sur **Installer maintenant**.
2. Cliquez sur **Activer**.

## Ce qui se passe à l’activation

Juste après l’activation, Temzilo ouvre l’**assistant de configuration**. Il vous guide à travers votre service, vos horaires de travail, votre
produit réservable et une vérification de votre page de validation de la commande. Poursuivez avec [l’assistant de configuration](./setup-wizard.md).

Vous pouvez aussi choisir **Ignorer pour l’instant, je terminerai plus tard**. Tant que la configuration n’est pas terminée, une liste de vérification sur **Temzilo → Rendez-vous**
indique ce qui manque encore, et vous pouvez rouvrir l’assistant à tout moment depuis **Temzilo → Réglages**.

## Mise à jour

Les mises à jour arrivent via WordPress.org, comme pour toute autre extension du répertoire. Lorsqu’une nouvelle version est disponible, l’écran **Extensions**
(et **Tableau de bord → Mises à jour**) l’indique : cliquez sur **Mettre à jour maintenant**. Si vous avez activé les mises à jour automatiques pour Temzilo, WordPress s’en charge
pour vous.

Vos rendez-vous, vos horaires de travail et vos réglages sont conservés. La mise à jour ne rouvre pas l’assistant de configuration.

Si vous avez installé Temzilo à partir d’un fichier ZIP, il s’agit toujours de la même extension et les mises à jour arrivent de la même manière.

:::note Si vous venez d’une version antérieure
Les versions antérieures à 1.2.0 étaient distribuées de manière privée sous un autre nom. MHM Temzilo 1.2.0 s’installe comme une nouvelle extension : il ne lit pas les
données de ces versions.
:::
