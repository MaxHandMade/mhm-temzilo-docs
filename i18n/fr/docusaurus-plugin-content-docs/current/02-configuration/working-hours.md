---
sidebar_position: 1
title: "Horaires de travail et règles de réservation"
description: "Horaires hebdomadaires, jours de fermeture et horaires supplémentaires, ainsi que les règles qui déterminent les créneaux que les clients peuvent réserver."
---

# Horaires de travail et règles de réservation

Tout ce qui est décrit sur cette page se trouve dans **Temzilo → Horaires de travail**. Les modifications s’appliquent aux nouvelles réservations dès que vous cliquez sur **Enregistrer
les modifications**ont ; les rendez-vous existants ne sont pas déplacés.

Une exception : un service peut avoir ses propres horaires. Vous les définissez sur le produit ; voir [Services avec leurs propres horaires](#service-hours).

![Temzilo → Horaires de travail](/img/docs/admin/working-hours-en.webp)

## Planning hebdomadaire

Cochez les jours où vous travaillez et définissez les horaires. Une journée peut comporter **plusieurs plages** — cliquez sur **+ plage** pour en ajouter une. L’intervalle
entre deux plages constitue une pause (par exemple une pause déjeuner : 09:00–12:00 et 13:00–18:00). Les jours non cochés sont fermés.

Les clients ne peuvent choisir que des créneaux entièrement compris dans une plage.

Ce sont les **horaires de travail généraux**. Chaque service les suit tant que vous ne lui en donnez pas d’autres.

## Jours de fermeture et horaires supplémentaires

Utilisez **Ajouter une fermeture ou une ouverture supplémentaire** pour une date donnée :

- **Fermé** — un jour férié, un jour de congé ou simplement quelques heures.
- **Ouverture supplémentaire** — ouvert un jour ou à des heures où vous ne travaillez habituellement pas.

Chaque entrée peut comporter une courte note pour vous-même. Les entrées sont listées avec un lien **Supprimer**.

Les jours de fermeture s’appliquent à tous les services. Les ouvertures supplémentaires ne s’appliquent pas aux services avec leurs propres horaires.

## Services avec leurs propres horaires {#service-hours}

Certains services n’ont lieu que certains jours ou à certaines heures. Vous pouvez donner à un tel service ses propres horaires hebdomadaires :

1. Ouvrez le produit et allez dans **Données produit → Temzilo**.
2. Sous **Horaires de travail**, choisissez **Horaires propres à ce service**. Au départ, c’est une copie de vos horaires généraux. S’ils sont vides, elle commence du lundi au vendredi, de 09:00 à 17:00.
3. Modifiez les jours et les heures. Au moins un jour doit être ouvert.
4. Enregistrez le produit.

Avec **Horaires de travail généraux** (par défaut), le service continue de suivre cette page.

Pour un service avec ses propres horaires :

- Ses horaires **remplacent** le planning hebdomadaire. Modifier le planning hebdomadaire ne le concerne pas.
- Les jours de fermeture s’appliquent toujours. Les ouvertures supplémentaires, non.
- Les règles de réservation ci-dessous restent les mêmes.

Toutes les variations d’un produit variable partagent ces horaires. Deux services différents ne peuvent pas être réservés pour le même moment, même si chacun a ses propres horaires.

Dès qu’au moins un service a ses propres horaires, **Temzilo → Horaires de travail** affiche la liste **Services avec leurs propres horaires**, avec les jours d’ouverture de chacun. Cliquez sur un nom pour ouvrir l’onglet Temzilo du produit.

**Rendez-vous réservés en dehors des nouveaux horaires.** Si vous enregistrez de nouveaux horaires pour un service et que certains de ses rendez-vous réservés n’y entrent plus, un avertissement sur la page du produit indique combien et affiche les premiers créneaux. Rien n’est annulé. Cliquez sur **Ouvrir les rendez-vous** et décidez quoi faire pour chacun.

Pour revenir en arrière, choisissez **Horaires de travail généraux** dans l’onglet Temzilo et enregistrez le produit.

## Règles de réservation

| Règle | Valeur par défaut | Effet |
|---|---|---|
| Durée du rendez-vous | 30 minutes | Durée par défaut d’un rendez-vous. Un produit peut définir sa propre durée dans son onglet Temzilo. Un multiple de 15 minutes, au maximum 480 (8 heures). |
| Réservation au plus tôt | 24 heures à l’avance | Délai minimum avant lequel un client peut réserver. Avec 24, un client ne peut pas réserver un créneau qui commence dans les 24 prochaines heures. |
| Réservation au plus tard | 14 jours à l’avance | Jusqu’à quand à l’avance les clients peuvent réserver (de 1 à 62 jours). |
| Pause entre les rendez-vous | 0 minute | Temps libre conservé après chaque rendez-vous. Pour les créneaux consécutifs d'une commande, une seule fois, après le dernier. |
| Délai de paiement pour les virements bancaires | 24 heures | Durée du blocage provisoire du créneau pour une commande payée par virement bancaire. À l’expiration de ce délai, la commande est annulée et le créneau redevient disponible. |
| Durée du blocage provisoire pour les paiements par carte | 45 minutes | Durée du blocage provisoire du créneau pendant la finalisation d’un paiement par carte (au moins 15). Si le paiement n’arrive pas, le créneau redevient disponible ; la commande elle-même n’est pas annulée. Avec PayTR, Temzilo utilise automatiquement la plus longue des deux durées entre cette valeur et le délai propre à PayTR + 15 minutes ; avec les autres prestataires de paiement par carte, définissez vous-même une valeur supérieure au délai du prestataire. |
| E-mail de rappel | Activé, 24 heures avant | Envoie un rappel au client avant le rendez-vous. Un nouveau réglage s’applique aussi aux rendez-vous déjà réservés. |

Les produits peuvent remplacer **Réservation au plus tôt** et **Réservation au plus tard** dans leur propre onglet Temzilo — voir
[Produit réservable](./bookable-product.md).

## Fuseau horaire

Temzilo affiche et réserve tous les créneaux dans le fuseau horaire de votre site, défini dans **Réglages → Général**. Choisissez une **ville** (par exemple
Europe/Istanbul) plutôt qu’un décalage fixe comme UTC+3 : une ville suit les changements d’heure d’été, un décalage fixe non. L’assistant
de configuration (étape 4) vous avertit lorsqu’un décalage fixe est utilisé.

Temzilo libère de lui-même les blocages provisoires expirés ; vous n’avez rien à configurer pour cela.
