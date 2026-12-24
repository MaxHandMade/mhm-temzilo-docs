---
sidebar_position: 7
title: "For developers"
description: "The hooks, functions and browser event that other plugins can use with MHM Temzilo."
---

# For developers

This page is for plugin developers. As a shop owner you do not need it.

Since version 1.6.0 your code can connect to Temzilo in these places:

- **Your own calendars:** say which calendars can serve a booking (`mhmtemzilo_calendars`).
- **Weekly hours:** change the open hours of a service (`mhmtemzilo_weekly_hours`).
- **Date exceptions:** add closed or extra open times on single dates (`mhmtemzilo_date_exceptions`).
- **Busy times:** report when a calendar is taken elsewhere (`mhmtemzilo_busy_times`).
- **Reminder moment:** run your own task when the reminder of a booking is due (`mhmtemzilo_reminder_due`).
- **Reading appointments:** get one appointment or a list (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). They return personal data and do not check who is asking.
- **Browser event:** load the free times at checkout again (`mhmtemzilo-refresh-times`).

For signatures, rules and examples see the [hooks reference on GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md). It also lists the other actions and filters.
