---
sidebar_position: 1
title: "Qu’est-ce que MHM Temzilo ?"
description: "Vendez des rendez-vous de services dans votre propre boutique WooCommerce. Les clients choisissent leur créneau directement sur la page de validation de commande."
---

# Qu’est-ce que MHM Temzilo ?

MHM Temzilo transforme un produit WooCommerce en **service réservable** : une consultation, un cours particulier, une séance de thérapie, un
appel de coaching, un cours collectif. Votre client choisit un jour et un ou plusieurs créneaux **directement sur la page de validation de commande WooCommerce** et
règle la commande en une seule étape. Tant que le paiement est en attente, le créneau fait l’objet d’un blocage provisoire à son nom : un créneau n’est donc jamais réservé par plus de
clients que le produit ne l’autorise — un par défaut, ou jusqu’à 50 lorsque vous définissez une [capacité](./02-configuration/bookable-product.md#capacity).

![Le sélecteur de créneaux sur la page de validation de commande WooCommerce, avec deux heures choisies](/img/docs/checkout/picker-two-hours-en.webp)

## Déroulement d’une réservation

1. **Le client ajoute votre service au panier** et passe à la validation de la commande.
2. **Sur la page de validation de commande, il choisit un jour et un ou plusieurs créneaux.** Les créneaux peuvent tomber sur des jours différents. Avec la tarification par créneau, la
   quantité dans le panier correspond au nombre de créneaux choisis.
3. **Il passe la commande.** Temzilo applique un blocage provisoire sur les créneaux choisis le temps que le paiement soit finalisé :
   - **Paiement par carte :** le créneau est bloqué pendant le délai de paiement par carte (45 minutes par défaut).
   - **Virement bancaire :** le créneau est bloqué jusqu’à l’échéance du virement (24 heures par défaut). Si aucun paiement n’est reçu, la commande est
     annulée et le créneau redevient disponible.
   - **Paiement sur place** et commandes gratuites : le rendez-vous est confirmé immédiatement.
4. **Le rendez-vous est confirmé** et le client reçoit un e-mail avec un fichier de calendrier. Il voit également ses rendez-vous sur
   la page de la commande et dans *Mon compte*.
5. **Vous le gérez dans WordPress :** Temzilo → Rendez-vous affiche les rendez-vous du jour, à venir, passés et annulés. Vous pouvez
   modifier le créneau, annuler ou ajouter des rendez-vous manuellement.

## À qui s’adresse-t-il ?

À tous ceux qui vendent leur temps : consultants, tuteurs et enseignants, cliniques et thérapeutes, coachs. Une même boutique peut proposer plusieurs produits
réservables, chacun avec sa propre durée, son prix, son nombre de créneaux par commande et sa capacité — un client par créneau pour une séance
individuelle, plusieurs pour un cours collectif ou une classe.

## Étapes suivantes

- [Installez Temzilo](./01-getting-started/installation.md) et vérifiez la configuration requise.
- [Lancez l’assistant de configuration](./01-getting-started/setup-wizard.md) — cela ne prend que quelques minutes.
