---
sidebar_position: 7
title: "Para desarrolladores"
description: "Los hooks, las funciones y el evento del navegador que otros plugins pueden usar con MHM Temzilo."
---

# Para desarrolladores

Esta página es para desarrolladores de plugins. Como dueño de una tienda no la necesitas.

Desde la versión 1.6.0, tu código puede conectarse a Temzilo en estos puntos:

- **Tus propios calendarios:** indica qué calendarios pueden atender una reserva (`mhmtemzilo_calendars`).
- **Horario semanal:** cambia las horas de apertura de un servicio (`mhmtemzilo_weekly_hours`).
- **Excepciones por fecha:** añade horas cerradas o aperturas adicionales en fechas concretas (`mhmtemzilo_date_exceptions`).
- **Horas ocupadas:** informa de cuándo un calendario está ocupado en otro sitio (`mhmtemzilo_busy_times`).
- **Momento del recordatorio:** ejecuta tu propia tarea cuando toca el recordatorio de una reserva (`mhmtemzilo_reminder_due`).
- **Lectura de citas:** obtén una cita o una lista (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Devuelven datos personales y no comprueban quién los pide.
- **Evento del navegador:** vuelve a cargar las horas libres al finalizar la compra (`mhmtemzilo-refresh-times`).

Las firmas, las reglas y los ejemplos están en la [referencia de hooks en GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (en inglés). Allí figuran también las demás acciones y filtros.
