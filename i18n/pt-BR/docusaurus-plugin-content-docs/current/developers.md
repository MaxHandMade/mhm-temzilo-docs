---
sidebar_position: 7
title: "Para desenvolvedores"
description: "Os hooks, as funções e o evento do navegador que outros plugins podem usar com o MHM Temzilo."
---

# Para desenvolvedores

Esta página é para desenvolvedores de plugins. Como dono de loja, você não precisa dela.

Desde a versão 1.6.0, seu código pode se conectar ao Temzilo nestes pontos:

- **Seus próprios calendários:** informe quais calendários podem atender uma reserva (`mhmtemzilo_calendars`).
- **Horário semanal:** altere as horas de funcionamento de um serviço (`mhmtemzilo_weekly_hours`).
- **Exceções por data:** acrescente horários fechados ou abertos extras em datas específicas (`mhmtemzilo_date_exceptions`).
- **Horários ocupados:** informe quando um calendário está ocupado em outro lugar (`mhmtemzilo_busy_times`).
- **Momento do lembrete:** execute uma tarefa própria quando chegar a hora do lembrete de uma reserva (`mhmtemzilo_reminder_due`).
- **Leitura de agendamentos:** obtenha um agendamento ou uma lista (`mhmtemzilo_get_appointment()`, `mhmtemzilo_get_appointments()`). Elas retornam dados pessoais e não verificam quem está pedindo.
- **Evento do navegador:** recarregue os horários livres na finalização da compra (`mhmtemzilo-refresh-times`).

Assinaturas, regras e exemplos estão na [referência de hooks no GitHub](https://github.com/MaxHandMade/mhm-temzilo/blob/main/docs/hooks.md) (em inglês). Lá também estão as demais actions e filtros.
