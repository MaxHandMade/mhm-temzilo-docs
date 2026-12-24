---
sidebar_position: 7
title: "Pour les développeurs"
description: "Les hooks, les fonctions et l’événement du navigateur que d’autres extensions peuvent utiliser avec MHM Temzilo."
---

# Pour les développeurs

Cette page s’adresse aux développeurs d’extensions. En tant que commerçant, vous n’en avez pas besoin.

Depuis la version 1.6.0, votre code peut se raccorder à Temzilo à ces endroits :

- **Vos propres calendriers :** indiquer quels calendriers peuvent assurer une réservation (`mhmtemzilo_calendars`).
- **Horaires hebdomadaires :** modifier les heures d’ouverture d’un service (`mhmtemzilo_weekly_hours`).
- **Exceptions par date :** ajouter des fermetures ou des ouvertures supplémentaires à des dates précises (`mhmtemzilo_date_exceptions`).
- **Moments occupés :** signaler quand un calendrier est pris ailleurs (`mhmtemzilo_busy_times`).
- **Moment du rappel :** lancer votre propre tâche quand le rappel d’une réservation est dû (`mhmtemzilo_reminder_due`).
- **Lecture des rendez-vous :** obtenir un rendez-vous ou une liste (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Ces fonctions renvoient des données personnelles et ne vérifient pas qui les demande.
- **Événement du navigateur :** recharger les créneaux libres sur la page de commande (`mhmtemzilo-refresh-times`).

Les signatures, les règles et les exemples se trouvent dans la [référence des hooks sur GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (en anglais). Les autres actions et filtres y figurent aussi.
