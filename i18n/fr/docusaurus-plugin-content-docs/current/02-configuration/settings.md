---
sidebar_position: 3
title: "Réglages et e-mails"
description: "Vue d’ensemble des produits réservables, politique d’annulation, données personnelles et e-mails liés aux rendez-vous."
---

# Réglages et e-mails

**Temzilo → Réglages** regroupe tout ce qui n’est pas lié aux horaires de travail.

![Temzilo → Réglages](/img/docs/admin/settings-en.webp)

## Produits réservables

Chaque produit réservable avec sa durée, ses heures par commande et sa tarification (**Fixe** ou **Par créneau**). **Ouvrir l’onglet Temzilo** mène aux réglages propres au produit ;
**+ Nouveau produit réservable** et **Ouvrir l’assistant de configuration** lancent l’assistant. Consultez [Produit réservable](./bookable-product.md).

## Politique

**Politique d’annulation et de modification** — votre texte est affiché au client sous le sélecteur de créneau et avec le rendez-vous sur la
page de la commande. Laissez-le vide pour ne rien afficher. Un produit peut le remplacer par son propre texte.

## Modifications par le client

Permettez aux clients de déplacer ou d’annuler leurs propres rendez-vous, avec des heures limites et un nombre de modifications. Désactivé par défaut. Voir
[Modifications par le client](./customer-changes.md).

## Abonnement au calendrier

Consultez vos rendez-vous confirmés dans Google Agenda, Thunderbird ou une autre application de calendrier grâce à une adresse secrète. Désactivé par défaut. Voir
[Abonnement au calendrier](./calendar-subscription.md).

## Données personnelles

- **Conserver les données personnelles pendant** (24 mois par défaut, de 1 à 120) — passé ce délai, le nom, l’adresse e-mail et le téléphone des rendez-vous passés sont
  anonymisés. L’enregistrement du rendez-vous (date, service, statut) est conservé à des fins statistiques.
- **Supprimer toutes les données de Temzilo lors de la suppression de l’extension** — désactivé par défaut : la suppression de l’extension conserve les rendez-vous, les horaires de travail
  et les réglages. Lorsque cette option est activée, la suppression de l’extension les efface définitivement. Les commandes WooCommerce ne sont jamais modifiées.

Les outils d’**exportation et d’effacement des données personnelles** propres à WordPress (Outils → Exporter les données personnelles / Effacer les données personnelles) incluent les rendez-vous et leur
historique.

Les données personnelles incluent aussi les réponses aux [questions de réservation](./booking-questions.md#privacy), exportées et effacées avec les rendez-vous, et soumises à la même durée de conservation.
Vérifiez les obligations de conservation de votre pays avant de la choisir.

Si vous effacez les données d’un client dont le rendez-vous est encore à venir, l’outil vous indique ce rendez-vous. Il reste réservé et le client ne reçoit plus d’e-mails à ce sujet ; annulez-le s’il ne doit pas avoir lieu.

## E-mails {#emails}

Les e-mails de rendez-vous sont des e-mails WooCommerce. Activez ou désactivez chacun d’eux et modifiez son objet et son texte dans **WooCommerce → Réglages →
E-mails** (le bouton **Ouvrir les réglages des e-mails WooCommerce** vous y amène).

| E-mail | Envoyé à | Quand |
|---|---|---|
| Réservation confirmée | Client | Une fois par commande, lorsque tous les rendez-vous de la commande sont confirmés. |
| Rappel de réservation | Client | Avant le rendez-vous — définissez le délai dans Temzilo → Horaires de travail (24 heures avant par défaut). |
| Créneau de réservation modifié | Client | Vous avez déplacé le rendez-vous et coché *Envoyer le nouveau créneau au client par e-mail*. |
| Réservation annulée | Client | Un rendez-vous est annulé ou le délai d’un virement bancaire est dépassé. |
| Nouvelle réservation | Boutique | Une fois par commande, lorsqu’une réservation est confirmée. |
| Lien de gestion du rendez-vous | Client | Un invité a appuyé sur **Envoyez-moi un lien** pour modifier ou annuler une réservation (voir [Modifications par le client](./customer-changes.md)). Laissez-le activé si les invités doivent pouvoir le faire. |
| Le client a modifié un rendez-vous | Boutique | Un client a déplacé ou annulé sa propre réservation. |
| Conflit de réservation | Boutique | Une commande payée n’a pas pu conserver son créneau (voir [Rendez-vous](../03-daily-use/appointments.md#conflicts)). Remboursez ou définissez manuellement un nouveau créneau. |

Ces e-mails contiennent un fichier de calendrier (.ics) ; l’e-mail d’annulation contient une annulation de calendrier, de sorte que le rendez-vous disparaît
de l’application de calendrier du client.
