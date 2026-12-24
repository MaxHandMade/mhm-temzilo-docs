---
sidebar_position: 2
title: "Assistant de configuration"
description: "Les cinq étapes de l’assistant de configuration de Temzilo et ce que chacune enregistre."
---

# Assistant de configuration

L’assistant s’ouvre juste après l’activation de Temzilo. Il prend environ trois minutes et chaque réponse peut être modifiée ultérieurement. Vous pouvez
le quitter à tout moment avec **Terminer ultérieurement**ʼ; votre progression est enregistrée étape par étape.

![L’écran d’accueil de l’assistant](/img/docs/wizard/step-0-en.webp)

## Étape 1 — Service {#step-1}

Choisissez ce que vous vendez : **Conseil**, **Cours / formation**, **Rendez-vous / séance** ou **Autre service**. Temzilo utilise votre
choix pour suggérer des durées et une formulation adaptées. Choisissez ensuite la durée d’un rendez-vous : 30, 45, 60, 90 ou 120 minutes, ou **Autre…** pour tout multiple de
15 minutes compris entre 15 et 480 (8 heures).

La durée que vous choisissez ici correspond à une « heure » réservée par votre client. Les clients qui souhaitent des séances plus longues peuvent en réserver plusieurs à la suite — vous
l’autorisez à l’étape 3.

![Étape 1 : type de service et durée du rendez-vous](/img/docs/wizard/step-1-en.webp)

## Étape 2 — Horaires de travail {#step-2}

Partez d’un modèle prêt à l’emploi — **En semaine 9h–18h**, **Soirées 16h–22h, lun.–sam.**, **Tous les jours 10h–20h** ou **En semaine avec une pause
déjeuner** — puis ajustez les jours. Le panneau de droite montre ce que vos clients verront lors de la validation de commande et combien de rendez-vous
tiennent dans une journée et dans une semaine.

Au moins un jour doit être ouvert pour continuer : une boutique sans horaires d’ouverture n’a rien à vendre.

Ce sont vos horaires de travail généraux. Plus tard, un service peut recevoir [ses propres horaires](../02-configuration/working-hours.md#service-hours).

![Étape 2 : horaires de travail avec l’aperçu client](/img/docs/wizard/step-2-en.webp)

## Étape 3 — Produit {#step-3}

Décidez ce que le client achète :

- **Créer un nouveau produit** — saisissez un nom et le prix d’une heure. Temzilo crée un produit WooCommerce virtuel et publié.
- **Utiliser un produit existant** — choisissez l’un de vos produits et définissez son prix pour une heure. Si le produit est un brouillon ou privé,
  l’assistant vous indique qu’il sera publié.

Le prix doit être un nombre valide ; 0 est autorisé (par exemple pour une première consultation gratuite). Sinon, l’assistant affiche **Saisissez un prix
valide.**

Si le produit choisi est **déjà réservable**, il conserve sa propre durée, son nombre minimum d’heures (jamais supérieur au maximum que vous choisissez) et sa tarification — relancer l’assistant ne les
réinitialise pas (seule la réponse **Oui** ci-dessous fait passer un produit à prix fixe à un prix par heure). Lorsque sa durée diffère de celle de l’étape 1, l’étape affiche **Ce produit conserve sa propre durée (… min). Modifiez-la
dans l’onglet Temzilo du produit.**, et l’aperçu client ainsi que le récapitulatif de l’étape 5 utilisent la durée du produit.

Répondez ensuite à la question **Un client peut-il réserver plus d’une heure à la fois ?**

- **Non, une heure** — un rendez-vous par commande, prix fixe.
- **Oui** — le prix est multiplié par le nombre d’heures. Définissez **Maximum par commande** (de 2 à 10) ; le tableau ci-dessous indique le prix pour
  chaque nombre d’heures.

![Étape 3 : produit, prix et heures par commande](/img/docs/wizard/step-3-en.webp)

## Étape 4 — Vérification de la validation de commande {#step-4}

Temzilo vérifie trois éléments à chaque ouverture de cette étape :

- **Fuseau horaire** — un fuseau horaire basé sur une ville (par exemple Europe/Istanbul) convient. Un décalage UTC fixe (tel que +03:00) est signalé
  **À vérifier**, car il ne suit pas les changements d’heure d’été. Modifiez-le dans **Réglages → Général**.
- **Moyen de paiement** — au moins un moyen de paiement doit être activé dans WooCommerce. Si aucun ne l’est, la ligne indique **Activez-en un dans
  WooCommerce → Réglages → Paiements.**
- **Bloc Validation de commande** — la page de validation de commande doit utiliser le bloc Validation de commande. Si ce n’est pas le cas, le bouton **Convertir la page de validation de commande en
  blocs** ouvre l’éditeur de page : sélectionnez le bloc Validation de commande classique et choisissez **Transformer en blocs**.

Chaque ligne qui nécessite votre attention comporte un lien **Comment corriger** vers la réponse correspondante dans la [FAQ](../05-faq/faq.md) (s’ouvre dans un nouvel
onglet). Les éléments signalés **À vérifier** ne vous bloquent pas ; vous pouvez continuer ou choisir **Je le ferai plus tard**.

![Étape 4 : la vérification de la validation de commande](/img/docs/wizard/step-4-en.webp)

## Étape 5 — Terminé {#step-5}

Un récapitulatif de votre service, de vos horaires de travail, de votre produit et de votre page de validation de commande. **Modifier** vous ramène à l’étape correspondante (la ligne de validation de commande ne
l’affiche que si quelque chose nécessite votre attention). Avant votre
premier client, utilisez **Tester une réservation** (ouvre la page de votre produit dans un nouvel onglet) pour réserver vous-même un rendez-vous de test : constatez que le créneau
se ferme et que les e-mails arrivent.

En bas, **Guide de première configuration** ouvre cette page dans un nouvel onglet.

![Étape 5 : récapitulatif](/img/docs/wizard/step-5-en.webp)

## La liste de contrôle de configuration

Tant que les trois éléments requis — horaires de travail, page de validation de commande et un produit réservable — ne sont pas finalisés, **Temzilo → Rendez-vous**
affiche une liste de contrôle au-dessus de la liste. Elle disparaît d’elle-même une fois la configuration terminée, mais vous pouvez aussi la masquer.

Les horaires de travail comptent aussi comme faits quand les horaires généraux sont vides mais qu’un produit réservable publié a ses propres horaires. La ligne affiche alors **Définis par service**.

![La liste de contrôle de configuration sur la page Rendez-vous](/img/docs/checklist/checklist-en.webp)

## Relancer l’assistant

Rendez-vous dans **Temzilo → Réglages** et cliquez sur **Ouvrir l’assistant de configuration**. Il démarre avec vos réglages actuels et votre produit
réservable existant sélectionné. Un produit réservable existant conserve sa propre durée, son nombre minimum d’heures et sa tarification (voir
[l’étape 3](#step-3)).
