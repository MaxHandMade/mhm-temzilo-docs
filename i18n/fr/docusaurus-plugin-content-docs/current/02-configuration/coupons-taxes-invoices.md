---
sidebar_position: 6
title: "Coupons, taxes et factures"
description: "Comment les coupons WooCommerce fonctionnent avec les rendez-vous, et ce qui se passe quand vous remboursez une commande."
---

# Coupons, taxes et factures

Temzilo vend l’horaire comme un produit WooCommerce ordinaire ; les prix, les coupons et les remboursements relèvent donc de WooCommerce. Cette page indique ce qui a été vérifié et comment cela se comporte.

## Coupons

| Coupon | Ce qui se passe |
|---|---|
| **Remise en pourcentage** (panier) | Appliquée au prix des horaires choisis. Avec un prix de 100 par horaire, trois horaires et un coupon de 20 %, le total est 3 × 100 × 0,8 = 240. Les trois horaires sont retenus comme d’habitude. |
| **Remise fixe par produit** | WooCommerce la multiplie par la quantité. Avec la tarification *Par créneau*, la quantité est le nombre d’horaires choisis ; la remise s’applique donc **une fois par horaire, et non une fois par commande** : 10 de remise avec trois horaires font 30 de remise (total 270 pour un prix de 100). |
| **Remise de 100 %** | La commande est gratuite et le rendez-vous est **confirmé immédiatement**. |

Si le client ajoute ou retire un horaire alors qu’un coupon est dans le panier, la remise est recalculée et l’horaire retenu précédemment est libéré.

## Taxes et factures

Temzilo ne calcule pas les taxes et ne crée pas de factures : le prix, la taxe et la facture viennent de WooCommerce et de l’extension de facturation que vous utilisez. Faites une réservation de test et vérifiez la facture produite par votre extension avant de commencer à vendre.

## Remboursements {#refunds}

Lorsque vous **remboursez entièrement** une commande dans WooCommerce, le rendez-vous est annulé, l’horaire redevient libre et le client reçoit un seul e-mail d’annulation pour la commande. L’annulation par le client lui-même ne rembourse ni ne modifie jamais la commande, voir
[Modifications par le client](./customer-changes.md#cancelling-does-not-touch-the-order).
