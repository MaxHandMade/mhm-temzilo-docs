---
sidebar_position: 4
title: "Modifications par le client"
description: "Permettez à vos clients de modifier l’horaire d’un rendez-vous confirmé ou de l’annuler depuis la page de leur commande, avec un lien à usage unique par e-mail pour les invités."
---

# Modifications par le client

Par défaut, un client qui a besoin d’un autre horaire doit vous contacter. Lorsque les **modifications par le client** sont activées, un client peut **changer l’horaire** d’un rendez-vous confirmé
ou l’**annuler** lui-même, depuis la page de sa commande et dans les limites que vous fixez. Vous êtes prévenu par e-mail à chaque fois.

Cette option est **désactivée par défaut** : en mettant à jour depuis une version antérieure, rien ne change tant que vous ne l’activez pas.

## L’activer

Ouvrez **Temzilo → Réglages**. Dans la carte **Modifications par le client** :

| Réglage | Par défaut | Ce qu’il fait |
|---|---|---|
| **Permettre aux clients de modifier ou d’annuler leur rendez-vous en ligne** | Désactivé | L’interrupteur principal. |
| **Autoriser l’annulation en ligne** | Activé | Décochez-le si les clients ne peuvent que déplacer leur rendez-vous. |
| **Annulation possible jusqu’à** | 24 heures avant le rendez-vous | Passé ce moment, le client ne peut plus annuler en ligne. |
| **Changement d’horaire possible jusqu’à** | 24 heures avant le rendez-vous | Passé ce moment, le client ne peut plus déplacer le rendez-vous en ligne. |
| **Modifications par rendez-vous** | 1 | Combien de fois un client peut déplacer un même rendez-vous. Avec **0**, les clients ne peuvent qu’annuler. |

Les heures sont un nombre entier de 0 à 720. Un client qui a épuisé ses modifications ou dépassé la limite voit *Les modifications ne sont plus possibles en ligne. Veuillez contacter la boutique.*

### Des règles différentes pour un service

Dans l’onglet **Temzilo** du produit, la section **Modifications par le client** propose **Modifications en ligne** : utiliser le réglage général, **Autorisé pour ce service** ou
**Non autorisé pour ce service**, ainsi que **Annulation possible jusqu’à (heures)** et **Changement d’horaire possible jusqu’à (heures)** pour ce service. Les champs vides utilisent le réglage général. Le choix du produit
l’emporte dans les deux sens : vous pouvez autoriser les modifications pour un service alors que les autres restent désactivés, ou l’inverse.

## Ce que voit le client

Seul un rendez-vous **confirmé** d’une commande non annulée, non remboursée et non échouée peut être modifié. Sur la page de la commande, y compris la vue de la commande que vous ouvrez depuis **Mon compte → Commandes**, sa carte indique
*Vous pouvez modifier ou annuler ce rendez-vous jusqu’au …* avec l’échéance, et propose **Modifier le créneau** et **Annuler le rendez-vous**.

- **Modifier le créneau** ouvre la bande des jours et les horaires libres, comme au paiement. Le nouvel horaire est d’abord verrouillé, puis l’ancien est libéré : le client ne se retrouve jamais sans
  horaire. Un horaire pris entre-temps est refusé et le client choisit à nouveau. Avec plusieurs horaires dans une commande, chaque rendez-vous est déplacé séparément.
  Le sélecteur s’ouvre sur le premier jour réservable (horaires de travail et délai minimal de réservation), et non sur aujourd’hui.
- **Annuler le rendez-vous** demande une confirmation qui affiche l’échéance, votre politique d’annulation et de modification, et une note précisant que **l’annulation ne rembourse pas automatiquement le paiement**.
  L’horaire redevient libre pour les autres clients.

Les e-mails de rendez-vous disent *Consulter ou modifier votre réservation* plutôt que *Consulter votre réservation* tant que le client peut encore la modifier.

### Membres et invités

| | Comment ils modifient un rendez-vous |
|---|---|
| **Client connecté** | Utilise les boutons de la page de la commande dans son compte. Rien d’autre n’est nécessaire. |
| **Invité** (a commandé sans compte) | Appuie sur **Envoyez-moi un lien** sur la page de la commande. Nous envoyons un lien à l’**adresse e-mail de facturation de la commande** ; il fonctionne **une seule fois** et pendant **30 minutes**. Le lien ouvre la page de la commande avec les boutons. |

Cette étape supplémentaire pour les invités est voulue : l’adresse de la page de la commande peut rester dans l’historique du navigateur ou dans un e-mail transféré ; l’invité prouve donc qu’il peut lire la boîte
de réception de la commande *maintenant*. Si le lien a expiré, la page l’indique et l’invité peut en demander un nouveau. Un lien ouvre tous les rendez-vous de cette commande.

:::note
WooCommerce demande lui-même à un invité de confirmer son e-mail de facturation avant d’afficher une commande de plus de 10 minutes. Le bouton **Envoyez-moi un lien** apparaît chaque fois que WooCommerce affiche la page
de la commande : juste après la commande, ou une fois que l’invité a confirmé son adresse dans le formulaire propre à WooCommerce. Temzilo n’affaiblit pas cette vérification.
:::

### Si l’e-mail « Lien de gestion du rendez-vous » est désactivé

Le lien est envoyé par un e-mail WooCommerce nommé **Lien de gestion du rendez-vous** (**WooCommerce → Réglages → E-mails**). Si vous le désactivez, **les invités ne peuvent plus modifier ni annuler en ligne** :
leur carte affiche à la place *Veuillez contacter la boutique*, et la carte Modifications par le client de Temzilo → Réglages affiche un avertissement. Les clients connectés ne sont pas concernés. Laissez l’e-mail activé
si vous voulez que les invités utilisent les modifications par le client.

## L’échéance et la réservation au plus tôt

Deux règles s’appliquent quand un client déplace un rendez-vous, et elles protègent des choses différentes :

- **Changement d’horaire possible jusqu’à** détermine *si* le client peut encore déplacer le rendez-vous.
- **Réservation au plus tôt** (Temzilo → Horaires de travail, 24 heures par défaut) détermine *quels nouveaux horaires* sont proposés. Le nouvel horaire suit la même règle qu’une nouvelle réservation.

Par exemple, avec une fenêtre de modification de 48 heures et une réservation au plus tôt de 24 heures, un client qui se trouve à 50 heures du rendez-vous peut encore le déplacer, mais le nouvel horaire doit commencer
dans au moins 24 heures. Un client à 47 heures du rendez-vous ne peut plus du tout le déplacer.

## L’annulation ne touche pas à la commande {#cancelling-does-not-touch-the-order}

L’annulation par un client libère l’horaire et rien d’autre. **La commande WooCommerce reste telle quelle et rien n’est remboursé automatiquement.** Le client est invité, dans la confirmation et dans l’e-mail d’annulation,
à contacter la boutique pour tout remboursement.

Vous recevez un e-mail (**Le client a modifié un rendez-vous**) avec l’ancien et le nouvel horaire ou l’annulation, et une note est ajoutée à la commande. Si la commande était payée, remboursez-la vous-même dans WooCommerce
quand vous le souhaitez ; un remboursement total clôt aussi le rendez-vous (voir [Coupons, taxes et factures](./coupons-taxes-invoices.md#refunds)). Dans **Temzilo → Rendez-vous**, l’historique du rendez-vous indique
*par le client*, et le nombre de modifications utilisées inclut les déplacements du client.

## Si votre site est derrière un proxy

Pour empêcher les essais au hasard et les abus, Temzilo limite les tentatives échouées d’ouvrir un rendez-vous avec une mauvaise clé ou une mauvaise connexion (20 en 10 minutes par adresse de visiteur), les demandes de lien (3 par commande et par heure, et 10 par heure pour une adresse de visiteur) et le chargement des horaires libres lors d’un changement d’horaire (60 par minute pour une adresse de visiteur). Temzilo lit l’adresse du visiteur sur le serveur et ne se fie pas aux en-têtes transférés.

Sur un site derrière un proxy inverse ou un CDN qui ne transmet pas l’adresse réelle au serveur, tous les visiteurs peuvent sembler n’avoir qu’une seule adresse. Une rafale de requêtes de n’importe qui peut alors épuiser ces limites pour tout le monde pendant un moment : les nouvelles tentatives échouées, demandes de lien et consultations d’horaires sont refusées jusqu’à la fin de la fenêtre. Si vous le constatez, demandez à votre hébergeur de transmettre l’adresse réelle du visiteur à WordPress.
