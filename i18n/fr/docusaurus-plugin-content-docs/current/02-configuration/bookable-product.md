---
sidebar_position: 2
title: "Produit réservable"
description: "Rendez un produit WooCommerce réservable et définissez sa durée, le nombre de créneaux par commande, sa capacité, sa tarification, ses horaires de travail et sa fenêtre de réservation."
---

# Produit réservable

Tout produit WooCommerce **simple** ou **variable** peut être vendu sous forme de rendez-vous. L’assistant de configuration en crée ou en prépare un pour vous ;
pour d’autres produits, ou pour en affiner un, ouvrez le produit et allez dans **Données produit → Temzilo**.

![L’onglet Temzilo dans Données produit](/img/docs/admin/product-tab-en.webp)

## Champs

| Champ | Rôle |
|---|---|
| **Produit réservable** | Active la réservation pour ce produit. Le sélecteur de créneau apparaît à la validation de la commande lorsque le produit est dans le panier. |
| **Durée du créneau (minutes)** | Durée d’un rendez-vous. Un multiple de 15, de 15 à 480 (8 heures). |
| **Créneaux minimum** / **Créneaux maximum** | Nombre de créneaux qu’un client peut réserver dans une même commande, de 1 à 10 (minimum ≤ maximum). Pour des séances de 2 à 3 heures, définissez le maximum à 3 et utilisez la tarification *Par créneau*. |
| **Capacité (places par créneau)** | Nombre de clients pouvant réserver le même créneau, de 1 à 50. Vide signifie 1. Voir [Capacité](#capacity). |
| **Tarification** | **Par créneau** — le prix du produit correspond à un créneau ; la quantité dans le panier suit le nombre de créneaux choisis. **Fixe (créneau unique)** — un prix pour un rendez-vous. |
| **Localisation** | Facultatif. Affiché avec le rendez-vous (par exemple une adresse ou « En ligne »). |
| **Réservation au plus tôt (heures à l’avance)** | Facultatif. Laissez vide pour utiliser la règle générale de Temzilo → Horaires de travail. |
| **Réservation au plus tard (jours à l’avance)** | Facultatif, de 1 à 62. Laissez vide pour utiliser la règle générale. |
| **Politique d’annulation et de modification** | Facultatif. Laissez vide pour utiliser la politique générale de Temzilo → Réglages. |
| **Horaires de travail** | **Horaires de travail généraux** (par défaut) ou **Horaires propres à ce service**. Voir [Services avec leurs propres horaires](./working-hours.md#service-hours). |
| **Modifications par le client** | Facultatif. Autorisez ou interdisez les modifications en ligne pour ce service et fixez ses propres heures limites. Voir [Modifications par le client](./customer-changes.md). |
| **Questions pour le client** | Facultatif. Jusqu’à 10 questions courtes au paiement. Voir [Questions de réservation](./booking-questions.md). |

Si une valeur n’est pas valide (par exemple une durée de 50 ou 600 minutes), WooCommerce affiche une erreur en haut de la page du produit — pour
la durée : *Temzilo : la durée du créneau doit être un multiple de 15 minutes (de 15 à 480).* — et aucun des champs Temzilo n’est enregistré ;
le produit conserve donc ses réglages précédents.

## Capacité {#capacity}

Par défaut, un créneau appartient à un seul client : une fois réservé, personne d’autre ne peut le choisir. Pour un cours collectif, une séance de groupe ou un
atelier, définissez **Capacité (places par créneau)** sur le nombre de clients pouvant réserver le même créneau — jusqu’à 50.

![Le champ de capacité de l’onglet Temzilo, réglé sur 3](/img/docs/admin/product-capacity-en.webp)

Avec plus d’une place :

- le sélecteur de créneau à la validation de la commande affiche le nombre de places restantes sous chaque créneau (par exemple **2 places restantes**). Un créneau dont toutes les places
  sont prises n’est plus proposé. Voir [Ce que voient vos clients](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Rendez-vous** affiche une colonne **Réservées** indiquant les places réservées et le total des places de chaque créneau (par exemple **1 / 3**). Voir
  [Gérer les rendez-vous](../03-daily-use/appointments.md#seats).

**Modifier la capacité ultérieurement :**

- **La réduire n’annule jamais les réservations existantes.** Si un créneau à venir compte déjà plus de réservations que la nouvelle capacité, un avertissement
  sur la page du produit vous le signale après l’enregistrement : les réservations existantes sont conservées, et ce créneau n’accepte plus de nouvelles réservations jusqu’à ce que des places se
  libèrent.
- **L’augmenter s’applique aux créneaux qui n’ont encore aucune réservation.** Un créneau ayant déjà des réservations conserve le nombre de places avec lequel il a été
  réservé.

Une capacité hors de l’intervalle 1 à 50 (ou qui n’est pas un nombre entier) n’est pas enregistrée : WooCommerce affiche *Temzilo : la capacité doit être un nombre entier
compris entre 1 et 50.* et aucun des champs Temzilo n’est enregistré.

## Prix

Le prix est le prix normal du produit dans WooCommerce. Avec la tarification **Par créneau**, il s’agit du prix d’un créneau : un client qui réserve
trois créneaux paie trois fois le prix. Un prix de 0 est autorisé (par exemple pour une première consultation gratuite).

## Tous les produits réservables en un coup d’œil

**Temzilo → Réglages → Produits réservables** liste tous les produits réservables avec leur durée, leurs heures par commande et leur tarification, et propose un lien
vers l’onglet Temzilo de chaque produit.
