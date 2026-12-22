---
sidebar_position: 1
title: "Horaires de travail et règles de réservation"
description: "Horaires hebdomadaires, jours de fermeture et horaires supplémentaires, ainsi que les règles qui déterminent les créneaux que les clients peuvent réserver."
---

# Horaires de travail et règles de réservation

Tout ce qui est décrit sur cette page se trouve dans **Temzilo → Horaires de travail**. Les modifications s’appliquent aux nouvelles réservations dès que vous cliquez sur **Enregistrer
les modifications**ont ; les rendez-vous existants ne sont pas déplacés.

![Temzilo → Horaires de travail](/img/docs/admin/working-hours-en.webp)

## Planning hebdomadaire

Cochez les jours où vous travaillez et définissez les horaires. Une journée peut comporter **plusieurs plages** — cliquez sur **+ plage** pour en ajouter une. L’intervalle
entre deux plages constitue une pause (par exemple une pause déjeuner : 09:00–12:00 et 13:00–18:00). Les jours non cochés sont fermés.

Les clients ne peuvent choisir que des créneaux entièrement compris dans une plage.

## Jours de fermeture et horaires supplémentaires

Utilisez **Ajouter une fermeture ou une ouverture supplémentaire** pour une date donnée :

- **Fermé** — un jour férié, un jour de congé ou simplement quelques heures.
- **Ouverture supplémentaire** — ouvert un jour ou à des heures où vous ne travaillez habituellement pas.

Chaque entrée peut comporter une courte note pour vous-même. Les entrées sont listées avec un lien **Supprimer**.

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
