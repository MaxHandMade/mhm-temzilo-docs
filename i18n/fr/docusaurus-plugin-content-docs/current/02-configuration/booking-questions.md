---
sidebar_position: 5
title: "Questions de réservation"
description: "Posez jusqu’à 10 questions courtes par service au paiement, et comment les réponses sont affichées, exportées, effacées et conservées."
---

# Questions de réservation

Certains services demandent un peu d’information à l’avance : *Quelle pièce ?*, *Y a-t-il un ascenseur ?*, *Quelque chose à savoir ?* Les **questions de réservation** vous permettent de poser jusqu’à **10 questions courtes par service**.
Les clients y répondent au paiement, juste sous le sélecteur d’horaires, dans une section appelée **Quelques questions**.

## Ajouter des questions à un service

Ouvrez le produit réservable et allez à son onglet **Temzilo**. Dans **Questions pour le client**, appuyez sur **Ajouter une question** et choisissez un type :

| Type | Ce que voit le client | Limites |
|---|---|---|
| **Texte court** | Un champ d’une ligne | Jusqu’à 1000 caractères (500 par défaut). |
| **Texte long** | Un champ de plusieurs lignes | Jusqu’à 2000 caractères (1000 par défaut). |
| **Choix** | Une liste où choisir une réponse | De 2 à 20 options, une par ligne, de 100 caractères au plus chacune. |
| **Case à cocher** | Une seule case | Si elle est *obligatoire*, elle doit être cochée (par exemple pour confirmer une condition). |

Chaque question a son texte (jusqu’à 190 caractères), un **Texte d’aide** facultatif (jusqu’à 300 caractères) et la case **Obligatoire**. Utilisez les flèches pour réordonner et **Supprimer** pour en retirer une.
Enregistrez le produit comme d’habitude.

À retenir :

- Un service a jusqu’à **10** questions, et le **Nombre max. de caractères** de toutes ses questions texte additionnées ne peut pas dépasser 8000.
- Les réglages non valides sont refusés à l’enregistrement du produit et rien n’est modifié.
- Un client qui laisse vide une question obligatoire, ou envoie une réponse trop longue, est arrêté au paiement par un message.
- Les questions sont posées une fois par commande, même si la commande contient plusieurs horaires. Si un client règle la commande plus tard depuis la page de paiement, les réponses déjà données sont utilisées.
- Si une question change ensuite, les réponses déjà données ne changent pas : chaque réponse est enregistrée avec le texte de la question que le client a vu.

## Ne demandez pas d’informations sensibles

Les réponses sont des **données personnelles**. Ne demandez que ce dont vous avez besoin pour rendre le service. En particulier, **ne demandez pas d’informations de santé ni d’autres données de catégories particulières**
(par exemple allergies, maladies, religion ou opinions politiques), ni de coordonnées de paiement ou de numéros d’identité. Les questions de réservation servent aux détails pratiques. Si votre service
exige vraiment des informations sensibles, recueillez-les par un canal prévu pour cela et que vous avez le droit d’utiliser.

## Où apparaissent les réponses

- Dans **Temzilo → Rendez-vous**, dans le détail du rendez-vous, sous **Réponses du client**.
- Dans le bloc Temzilo de l’écran de la **commande**.
- Dans les e-mails de rendez-vous destinés à la boutique et au client (pas dans les e-mails de commande ni les factures propres à WooCommerce).
- Sur la **carte du rendez-vous** du client, sous **Vos réponses**.
- Dans le fichier **Exporter CSV**, dans une colonne **Réponses** à la fin, au format `Question : réponse | Question : réponse`.

:::note
Si vous avez modifié les modèles d’e-mail dans votre thème, votre copie de `mhmtemzilo-booking-details.php` doit être mise à jour pour afficher les réponses. Les modèles surchargés continuent de fonctionner, mais
n’impriment pas les nouvelles lignes tant que vous n’avez pas recopié le fichier mis à jour de l’extension et réappliqué vos modifications.
:::

## Confidentialité : stockage, export, effacement et conservation {#privacy}

- **Stockées** sur la commande et avec chaque rendez-vous de la commande, de la même manière. Elles ne sont dans aucun cache.
- **Exportées** avec l’export de données personnelles de WordPress (**Outils → Exporter les données personnelles**). Les réponses des commandes sans rendez-vous sont incluses aussi.
- **Effacées** avec l’outil d’effacement de WordPress (**Outils → Effacer les données personnelles**) et lorsqu’une commande est effacée par les outils de confidentialité propres à WooCommerce. Les deux retirent les réponses du rendez-vous et
  de la commande.
- **Conservées** aussi longtemps que les informations personnelles du rendez-vous : après **Conserver les données personnelles pendant** (**Temzilo → Réglages**, 24 mois par défaut), les réponses sont supprimées avec le nom,
  l’e-mail et le téléphone. La date, le service et le statut restent pour les statistiques.
- **Supprimer toutes les données de Temzilo lors de la suppression de l’extension** supprime aussi les réponses stockées sur les commandes. La ligne de rendez-vous de la commande (date et heure) reste comme historique de la commande. Supprimez
  l’extension pendant que WooCommerce est actif afin que les réponses soient retirées via WooCommerce.

:::caution
Les 24 mois sont une valeur par défaut de l’extension, pas un conseil juridique. **Vérifiez les obligations de conservation de votre pays** (par exemple pour la vente à distance ou les pièces fiscales) et réglez la durée en conséquence.
Temzilo n’ajoute aucun texte juridique à votre place.
:::
