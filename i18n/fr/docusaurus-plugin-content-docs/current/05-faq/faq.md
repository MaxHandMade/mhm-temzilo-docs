---
sidebar_position: 1
title: "Foire aux questions"
description: "Validation de commande classique, avertissements de fuseau horaire, moyens de paiement, capacité, blocages provisoires, e-mails et désinstallation."
---

# Foire aux questions

## Le sélecteur de créneau n’apparaît pas lors de la validation de commande {#picker-missing}

Vérifiez deux points :

1. **La page de validation de commande utilise le bloc Validation de commande.** La validation de commande classique (code court `[woocommerce_checkout]`) ne permet pas de vendre des services
   réservables ; Temzilo affiche un avertissement dans l’administration de WordPress lorsqu’elle est utilisée. Ouvrez la page de validation de commande dans l’éditeur, sélectionnez le bloc Validation de commande
   classique et choisissez **Convertir en blocs**.
2. **Le produit dans le panier est réservable :** la case **Produit réservable** est cochée dans son onglet Temzilo.

## Un client ne voit aucun créneau libre {#no-free-times}

Le sélecteur ne propose que les créneaux situés dans vos horaires de travail, non fermés à cette date, pas déjà complets, et compris dans la
fenêtre de réservation : de **Réservation au plus tôt** (par défaut 24 heures à l’avance) à **Réservation au plus tard** (par défaut 14 jours à l’avance). Une durée de produit
longue nécessite également une plage suffisamment longue pour la contenir. Vérifiez **Temzilo → Horaires de travail** et l’onglet Temzilo du produit.

## Plusieurs clients peuvent-ils réserver le même créneau ? {#capacity}

Oui. Par défaut, un seul client réserve un créneau, mais vous pouvez en autoriser jusqu’à 50 : définissez **Capacité (places par créneau)** dans l’onglet
Temzilo du produit. Les clients voient alors combien de places il reste, et la liste des rendez-vous affiche les places réservées et le nombre total de places. Consultez
[Capacité](../02-configuration/bookable-product.md#capacity).

## L’assistant indique que le fuseau horaire doit être vérifié {#time-zone}

Votre site utilise un décalage UTC fixe (par exemple UTC+3) au lieu d’une ville. Un décalage fixe ne suit pas les changements d’heure été/hiver.
Choisissez votre ville dans **Réglages → Général → Fuseau horaire**.

## L’assistant indique qu’aucun moyen de paiement n’est activé {#no-payment-method}

Les clients ne peuvent pas payer sans moyen de paiement. Activez-en au moins un dans **WooCommerce → Réglages → Paiements**. Le virement bancaire, le paiement
par carte et le paiement sur place fonctionnent tous avec Temzilo.

## Quelle est la différence entre « bloqué provisoirement » et « confirmé » ? {#held-vs-confirmed}

**Bloqué provisoirement** signifie que le client a passé la commande et est en train de payer : personne d’autre ne peut prendre le créneau (ou, avec une capacité supérieure à un,
sa place), mais le rendez-vous n’est pas encore réservé. Lorsque le paiement arrive, il devient **Confirmé**. S’il n’arrive pas dans le délai du blocage provisoire, le créneau redevient disponible. Consultez
[Ce que voient vos clients](../03-daily-use/customer-checkout.md#while-paying).

## Un client indique qu’il ne peut pas réserver : « trop de réservations en attente de paiement » {#too-many-holds}

Pour empêcher un visiteur de bloquer de nombreux créneaux sans payer, Temzilo limite le nombre de réservations impayées pouvant être en attente simultanément. Le client
doit finaliser ses commandes impayées précédentes, ou réessayer une fois ces blocages provisoires expirés.

## Les clients ne reçoivent pas les e-mails {#emails}

Les e-mails de Temzilo sont des e-mails WooCommerce. Vérifiez que chacun d’eux est activé dans **WooCommerce → Réglages → E-mails** et que votre site
peut bien envoyer des e-mails (les e-mails de commande de WooCommerce lui-même arrivent). De nombreux hébergeurs nécessitent une extension SMTP pour un envoi fiable.

## Que deviennent mes données si je supprime l’extension ? {#uninstall}

Par défaut, elles sont **conservées** : les rendez-vous, les horaires de travail et les réglages restent dans la base de données, et vous les retrouvez si vous réinstallez
Temzilo plus tard. Pour tout supprimer lors de la suppression de l’extension, cochez d’abord **Supprimer toutes les données de Temzilo lors de la suppression de l’extension** dans
**Temzilo → Réglages**. Les commandes WooCommerce ne sont jamais supprimées.

## Où demander de l’aide ? {#help}

Sur le [forum d’assistance de MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) sur WordPress.org. Consultez
[Obtenir de l’aide](../04-support/support.md) pour savoir quelles informations fournir.
