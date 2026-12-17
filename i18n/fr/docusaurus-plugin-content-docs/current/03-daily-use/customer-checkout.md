---
sidebar_position: 1
title: "Ce que voient vos clients"
description: "Le sélecteur de créneaux dans la page de validation de commande WooCommerce, les blocages provisoires pendant le paiement, la carte de rendez-vous et les e-mails."
---

# Ce que voient vos clients

Temzilo n’ajoute pas de page de réservation propre : votre client réserve sur la **page de validation de commande WooCommerce**, à la même étape que le paiement.

## Choisir des créneaux lors de la validation de commande

Lorsqu’un produit réservable se trouve dans le panier, la page de validation de commande affiche **Choisissez vos créneaux** (ou **Choisissez votre créneau** lorsque le produit autorise
un seul créneau par commande) :

- une **bande de jours** indiquant le nombre de créneaux libres pour chaque jour — les jours de fermeture sont signalés ;
- les **créneaux libres** du jour sélectionné ;
- **Votre sélection**, avec le prix et un bouton pour retirer chaque créneau.

Les horaires s’affichent dans le format d’heure de votre site, réglé dans **Réglages → Général** (par exemple *2:00 pm* ou *14:00*).

![Le sélecteur de créneaux lors de la validation de commande, aucun créneau choisi](/img/docs/checkout/picker-empty-en.webp)

Les clients peuvent choisir un ou plusieurs créneaux, y compris sur **des jours différents**, jusqu’au maximum défini pour le produit. Avec une tarification par créneau, la quantité
dans le panier suit le nombre de créneaux choisis — le client ne modifie pas lui-même la quantité.

![Deux heures choisies](/img/docs/checkout/picker-two-hours-en.webp)

Si le client clique sur **Commander** sans avoir choisi de créneau, le sélecteur affiche **Choisissez un jour et un créneau pour votre réservation.**,
défile jusqu’à devenir visible et prend le focus.

![Le message affiché lorsqu’aucun créneau n’est choisi](/img/docs/checkout/picker-error-en.webp)

### Places restantes {#seats}

Lorsque le produit a une [capacité](../02-configuration/bookable-product.md#capacity) supérieure à une place, chaque créneau indique combien
de places sont encore libres, par exemple **2 places restantes**. Un créneau dont toutes les places sont prises n’est plus proposé. Avec la capacité
par défaut d’une place, le sélecteur se présente comme décrit ci-dessus.

![Un créneau avec 2 places restantes à côté de créneaux avec 3 places restantes](/img/docs/checkout/picker-seats-en.webp)

### Lorsqu’un créneau est pris entre-temps

Deux clients peuvent consulter le même créneau libre (ou la dernière place libre d’un créneau). Le premier à passer commande l’obtient ; le
second voit que l’un de ses créneaux vient d’être pris, les créneaux libres sont actualisés et **ses informations restent remplies**, il lui suffit
donc de choisir à nouveau.

### Questions

Si le service a des [questions de réservation](../02-configuration/booking-questions.md), une section appelée **Quelques questions** apparaît sous le sélecteur d’horaires.
Les questions obligatoires doivent être remplies avant de pouvoir passer la commande.

## Pendant le paiement du client {#while-paying}

| Paiement | Ce qu’il advient du créneau |
|---|---|
| Carte (par exemple PayTR) | Bloqué provisoirement pendant le délai de paiement par carte (Temzilo → Horaires de travail, 45 minutes par défaut). Un paiement échoué conserve le blocage provisoire, le client peut donc réessayer depuis la page de paiement de la commande. Les commandes par carte ne sont jamais annulées automatiquement. |
| Virement bancaire | Bloqué provisoirement jusqu’à l’échéance du virement (24 heures par défaut). Si l’argent n’arrive pas, la commande est annulée et le créneau redevient disponible. |
| Paiement sur place, commandes gratuites | Confirmé immédiatement. |

Un client qui a déjà plusieurs commandes en attente de paiement est invité à les finaliser avant d’effectuer d’autres réservations.

## Après la commande

La page de confirmation de commande et **Mon compte → Commandes** affichent une **carte de rendez-vous** pour chaque créneau réservé, avec la date, l’heure,
le fuseau horaire, le service et son statut (par exemple *En attente de paiement, votre créneau est bloqué provisoirement*). Les rendez-vous confirmés proposent un
**fichier de calendrier (.ics)** et un lien **Google Agenda**.

![Les cartes de rendez-vous sur la page de confirmation de commande](/img/docs/checkout/order-received-en.webp)

Si vous autorisez les [modifications par le client](../02-configuration/customer-changes.md), la carte propose aussi **Modifier le créneau** et **Annuler le rendez-vous** jusqu’à l’échéance ; les invités appuient d’abord sur **Envoyez-moi un lien**.

Le client reçoit également des e-mails : réservation confirmée, rappel avant le rendez-vous, créneau modifié et réservation annulée — voir
[Réglages et e-mails](../02-configuration/settings.md#emails).
