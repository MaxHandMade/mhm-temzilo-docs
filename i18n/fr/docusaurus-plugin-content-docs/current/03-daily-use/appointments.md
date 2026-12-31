---
sidebar_position: 2
title: "Gérer les rendez-vous"
description: "La liste des rendez-vous, le détail d'un rendez-vous, l'ajout manuel de rendez-vous, la modification des créneaux, l'annulation et l'export."
---

# Gérer les rendez-vous

## La liste des rendez-vous

**Temzilo → Rendez-vous** s'ouvre sur quatre compteurs — **Aujourd’hui**, **Cette semaine**, **Virement en attente** et **Paiement sur place** — et la
liste répartie en quatre onglets : **Aujourd’hui**, **À venir**, **Passés** et **Annulé**.

![Temzilo → Rendez-vous](/img/docs/admin/appointments-en.webp)

Chaque ligne affiche la date et l'heure, le client et son téléphone, le service, le statut du rendez-vous, le statut du paiement et la commande.
Depuis la ligne, vous pouvez **Ouvrir** le rendez-vous, **Modifier le créneau** ou **Annuler**. Toutes les heures sont exprimées dans le fuseau horaire de votre site (indiqué sous
la liste).

### Places réservées {#seats}

Pour les produits dont la [capacité](../02-configuration/bookable-product.md#capacity) est supérieure à une place, la liste affiche une
colonne **Réservées** : le nombre de places réservées et le nombre total de places de ce créneau, par exemple **1 / 3**. La colonne apparaît dès qu'un rendez-vous de la liste
appartient à un créneau de plus d'une place ; si la capacité est d'une place partout, la liste se présente comme ci-dessus. Chaque client qui réserve une place
dispose de sa propre ligne de rendez-vous.

![La colonne Réservées dans la liste des rendez-vous](/img/docs/admin/appointments-capacity-en.webp)

### Statuts

- **Bloqué provisoirement** — le client est en train de payer ; le créneau (ou sa place) lui est réservé.
- **Confirmé** — réservé.
- **Terminé** / **Absent** — défini par vous après le rendez-vous.
- **Annulé**.
- **Expiré** — le paiement n'est pas arrivé dans la durée du blocage provisoire ; le créneau a été libéré.
- **Conflit** — un paiement tardif est arrivé mais le créneau était déjà pris (voir [ci-dessous](#conflicts)).

## Le détail d'un rendez-vous

Cliquez sur **Ouvrir** pour voir le client, le service, le lieu, la commande, le nombre de modifications utilisées et l'**Historique** complet du
rendez-vous.

![Le détail d'un rendez-vous](/img/docs/admin/appointment-detail-en.webp)

Depuis cet écran, vous pouvez :

- **Modifier le créneau** — choisissez un nouveau jour et un nouveau créneau. Le nouveau créneau est d'abord verrouillé, puis l'ancien est libéré, afin que personne ne puisse le prendre
  entre-temps. Cochez **Envoyer le nouveau créneau au client par e-mail** pour envoyer l'e-mail *Créneau de réservation modifié*, et **Compter comme une modification**
  lorsque c'est le client qui l'a demandé : cela utilise une de ses modifications en ligne.
- **Marquer comme terminé** ou **Marquer comme absent** après le rendez-vous.
- **Annuler le rendez-vous…** — le créneau est libéré (un rendez-vous en *Conflit* n'a jamais bloqué de créneau, donc rien n'est libéré).
- Pour une commande par virement bancaire en attente de paiement, **prolonger le délai de paiement**.
- **Réponses du client** à vos [questions de réservation](../02-configuration/booking-questions.md), si le service en a.

Lorsqu’un client déplace ou annule son propre rendez-vous (voir [Modifications par le client](../02-configuration/customer-changes.md)), l’historique indique *par le client* et vous recevez un e-mail. L’annulation par le client ne modifie pas la commande WooCommerce.

Après une annulation, la note de commande indique où en est le paiement : le client a payé, devait payer sur place ou n’a rien payé. Si le client a annulé, l’e-mail à la boutique dit la même chose. Pour un rendez-vous payé, ils indiquent aussi sa part dans la commande (après remises, taxes comprises) lorsqu’elle peut être calculée, et la page du rendez-vous affiche ce texte avec le lien **Ouvrir la commande** jusqu’au remboursement. Temzilo ne déplace jamais d’argent : utilisez le bouton de remboursement de la commande WooCommerce. Rembourser toute la commande annule tous ses rendez-vous.

## Ajouter un rendez-vous manuellement

Pour les réservations par téléphone ou sur place, cliquez sur **+ Ajouter un rendez-vous**, choisissez le service et un créneau libre, puis saisissez le nom du client
(obligatoire), son téléphone et son e-mail.
Le rendez-vous est créé sans commande WooCommerce et marqué **Manuel**.

## Exporter

**Exporter CSV** télécharge la liste. Le fichier s'ouvre correctement dans Excel avec des paramètres régionaux turcs (UTF-8, séparateur `;`) et les cellules sont
protégées contre les formules de tableur.

Les réponses aux questions de réservation figurent dans le fichier CSV, dans la colonne **Réponses**.

## Importer depuis un fichier CSV {#import}

Vous venez d'un autre logiciel de réservation ou d'un tableur ? Cliquez sur **Importer CSV**, à côté de **Exporter CSV**, et reprenez vos prochains rendez-vous en trois étapes.

1. **Fichier et colonnes.** Choisissez un fichier CSV (2 Mo et 2 000 lignes au maximum, noms des colonnes sur la première ligne). Si vous avez un fichier Excel, enregistrez-le d'abord au format CSV. Le fichier doit contenir la date, l'heure de début, le service et le nom du client ; le téléphone, l'e-mail, l'heure de fin et le statut sont facultatifs. Vérifiez le contenu de chaque colonne, le service qui correspond à chaque nom du fichier et ce qu'il faut faire des statuts que Temzilo ne connaît pas.
2. **Vérification.** Rien n'est encore ajouté. Vous voyez combien de lignes seront ajoutées et, pour les autres, la raison : en dehors des horaires de travail, créneau pris, date illisible, etc.
3. **Résultat.** Téléchargez les lignes non ajoutées, corrigez celles dont vous avez besoin et importez ce fichier. Les rendez-vous déjà dans le calendrier ne sont pas ajoutés deux fois.

Bon à savoir :

- Seuls les rendez-vous à venir sont ajoutés ; ceux du passé sont ignorés.
- Aucun e-mail de confirmation n'est envoyé. Une case de la deuxième étape décide si les clients reçoivent le rappel et les e-mails sur les modifications ultérieures.
- Les clients n'arrivent qu'avec leur rendez-vous : aucun compte ni aucune liste de clients n'est créé.
- Le fichier est lu dans votre navigateur et n'est pas conservé sur le serveur.

**Annuler l'importation** supprime les rendez-vous ajoutés et libère leurs créneaux. Les rendez-vous modifiés depuis ou déjà commencés sont conservés. La dernière importation peut être annulée pendant 30 jours par la personne qui l'a faite.

## Paiements tardifs et conflits {#conflicts}

Il arrive qu'un paiement arrive après l'expiration de son blocage provisoire. Si le créneau est toujours libre, Temzilo le réserve à nouveau. Si quelqu'un d'autre l'a pris
entre-temps, le rendez-vous est marqué en conflit et la boutique reçoit l'e-mail **Conflit de réservation** : remboursez la commande ou définissez
manuellement un nouveau créneau.

Il en va de même lorsqu’une commande entièrement remboursée redevient active : son créneau n’est pas réservé à nouveau de lui-même. Si le client a payé à nouveau, définissez un créneau ; sinon, annulez le rendez-vous. Après un remboursement partiel, Temzilo ne vous interroge que lorsqu’on ne sait pas quels créneaux le client conserve.
