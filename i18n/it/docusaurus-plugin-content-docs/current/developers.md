---
sidebar_position: 7
title: "Per sviluppatori"
description: "Gli hook, le funzioni e l’evento del browser che altri plugin possono usare con MHM Temzilo."
---

# Per sviluppatori

Questa pagina è per chi sviluppa plugin. Se gestisci un negozio non ti serve.

Dalla versione 1.6.0 il tuo codice può collegarsi a Temzilo in questi punti:

- **I tuoi calendari:** indica quali calendari possono coprire una prenotazione (`mhmtemzilo_calendars`).
- **Orari settimanali:** modifica gli orari di apertura di un servizio (`mhmtemzilo_weekly_hours`).
- **Eccezioni per data:** aggiungi chiusure o aperture extra in singole date (`mhmtemzilo_date_exceptions`).
- **Orari occupati:** segnala quando un calendario è impegnato altrove (`mhmtemzilo_busy_times`).
- **Momento del promemoria:** esegui una tua operazione quando è ora del promemoria di una prenotazione (`mhmtemzilo_reminder_due`).
- **Lettura degli appuntamenti:** ottieni un appuntamento o un elenco (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Restituiscono dati personali e non controllano chi li chiede.
- **Evento del browser:** ricarica gli orari liberi nella pagina di pagamento (`mhmtemzilo-refresh-times`).

Firme, regole ed esempi sono nel [riferimento degli hook su GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (in inglese). Lì trovi anche le altre azioni e gli altri filtri.
