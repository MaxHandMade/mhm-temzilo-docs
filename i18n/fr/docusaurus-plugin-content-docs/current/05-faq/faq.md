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

Le sélecteur ne propose que les créneaux situés dans les horaires de travail du service, non fermés à cette date, pas déjà complets, et compris dans la
fenêtre de réservation : de **Réservation au plus tôt** (par défaut 24 heures à l’avance) à **Réservation au plus tard** (par défaut 14 jours à l’avance). Une durée de produit
longue nécessite également une plage suffisamment longue pour la contenir. Vérifiez **Temzilo → Horaires de travail** et l’onglet Temzilo du produit (le service a peut-être [ses propres horaires](../02-configuration/working-hours.md#service-hours)).

## Plusieurs clients peuvent-ils réserver le même créneau ? {#capacity}

Oui. Par défaut, un seul client réserve un créneau, mais vous pouvez en autoriser jusqu’à 50 : définissez **Capacité (places par créneau)** dans l’onglet
Temzilo du produit. Les clients voient alors combien de places il reste, et la liste des rendez-vous affiche les places réservées et le nombre total de places. Consultez
[Capacité](../02-configuration/bookable-product.md#capacity).

## Deux services peuvent-ils être réservés en même temps ? {#two-services}

Non. Deux services différents ne peuvent pas être réservés pour le même moment, même si chacun a ses propres horaires de travail.

## Un service peut-il avoir ses propres horaires ? {#service-hours}

Oui. Dans l’onglet Temzilo du produit, sous **Horaires de travail**, choisissez **Horaires propres à ce service**. Voir [Services avec leurs propres horaires](../02-configuration/working-hours.md#service-hours).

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

## Les clients peuvent-ils modifier ou annuler leur rendez-vous ? {#customer-changes}

Seulement si vous l’autorisez. Activez les modifications par le client dans **Temzilo → Réglages**, puis fixez les heures limites et le nombre de modifications. Les clients connectés utilisent les boutons de la page de leur commande ; les invités appuient sur
**Envoyez-moi un lien** et reçoivent par e-mail un lien à usage unique, valable 30 minutes. L’annulation par un client libère l’horaire mais ne modifie jamais la commande WooCommerce et ne rembourse rien : remboursez-la dans WooCommerce si vous le souhaitez.
Voir [Modifications par le client](../02-configuration/customer-changes.md).

## Temzilo fonctionne-t-il avec les coupons ? {#coupons}

Oui, pour les cas listés sur la [page des coupons](../02-configuration/coupons-taxes-invoices.md) : les coupons en pourcentage et les coupons à montant fixe par produit sont appliqués par WooCommerce sur le prix. Un coupon à montant fixe par produit suit la règle de WooCommerce : la remise est multipliée par la quantité, ici le nombre d’horaires choisis, et s’applique donc une fois par horaire et non une fois par commande. Un coupon de 100 % rend la commande gratuite et le rendez-vous est confirmé immédiatement. Voir [Coupons, taxes et factures](../02-configuration/coupons-taxes-invoices.md).

## J’ai modifié les modèles d’e-mail dans mon thème. Les réponses de réservation s’afficheront-elles ? {#email-templates}

Pas tant que vous n’avez pas copié le nouveau modèle. Vos modèles surchargés continuent de fonctionner, mais les réponses sont imprimées par le fichier mis à jour `mhmtemzilo-booking-details.php` (HTML et texte brut) du dossier
`templates/emails/` de l’extension. Recopiez-le dans le dossier `woocommerce/emails/` de votre thème et réappliquez vos modifications.

## Où demander de l’aide ? {#help}

Sur le [forum d’assistance de MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) sur WordPress.org. Consultez
[Obtenir de l’aide](../04-support/support.md) pour savoir quelles informations fournir.
