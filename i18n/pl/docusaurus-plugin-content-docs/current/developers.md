---
sidebar_position: 7
title: "Dla programistów"
description: "Hooki, funkcje i zdarzenie przeglądarki, z których inne wtyczki mogą korzystać w MHM Temzilo."
---

# Dla programistów

Ta strona jest dla twórców wtyczek. Jako właściciel sklepu jej nie potrzebujesz.

Od wersji 1.6.0 twój kod może połączyć się z Temzilo w tych miejscach:

- **Własne kalendarze:** wskaż, które kalendarze mogą obsłużyć rezerwację (`mhmtemzilo_calendars`).
- **Godziny tygodniowe:** zmień godziny otwarcia usługi (`mhmtemzilo_weekly_hours`).
- **Wyjątki w wybranych dniach:** dodaj zamknięcia lub dodatkowe otwarcia w konkretnych datach (`mhmtemzilo_date_exceptions`).
- **Zajęte terminy:** zgłoś, kiedy kalendarz jest zajęty gdzie indziej (`mhmtemzilo_busy_times`).
- **Moment przypomnienia:** uruchom własne zadanie, gdy przychodzi pora na przypomnienie o rezerwacji (`mhmtemzilo_reminder_due`).
- **Odczyt wizyt:** pobierz jedną wizytę lub listę (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Zwracają dane osobowe i nie sprawdzają, kto o nie prosi.
- **Zdarzenie przeglądarki:** wczytaj ponownie wolne terminy na stronie zamówienia (`mhmtemzilo-refresh-times`).

Sygnatury, zasady i przykłady znajdziesz w [dokumentacji hooków na GitHubie](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (po angielsku). Są tam też pozostałe akcje i filtry.
