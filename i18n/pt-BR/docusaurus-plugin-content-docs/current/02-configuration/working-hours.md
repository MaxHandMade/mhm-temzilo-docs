---
sidebar_position: 1
title: "Horário de trabalho e regras de reserva"
description: "Horário semanal, dias fechados e horários extras, e as regras que definem quais horários os clientes podem agendar."
---

# Horário de trabalho e regras de reserva

Tudo nesta página fica em **Temzilo → Horário de trabalho**. As alterações passam a valer para novas reservas assim que você clica em **Salvar
alterações**; os agendamentos existentes não são movidos.

![Temzilo → Horário de trabalho](/img/docs/admin/working-hours-en.webp)

## Horário semanal

Marque os dias em que você trabalha e defina os horários. Um dia pode ter **mais de uma faixa** — clique em **+ faixa** para adicionar uma. O espaço
entre duas faixas é um intervalo (por exemplo, um intervalo de almoço: 09:00–12:00 e 13:00–18:00). Os dias não marcados ficam fechados.

Os clientes só podem escolher horários que caibam inteiramente dentro de uma faixa.

## Dias fechados e horários extras

Use **Adicionar horário fechado ou aberto extra** para uma data:

- **Fechado** — um feriado, um dia de folga ou apenas algumas horas.
- **Horário aberto extra** — aberto em um dia ou em horários em que você normalmente não trabalha.

Cada entrada pode ter uma breve anotação para você mesmo. As entradas são listadas com um link **Excluir**.

## Regras de reserva

| Regra | Padrão | O que faz |
|---|---|---|
| Duração do agendamento | 30 minutos | Duração padrão de um agendamento. Um produto pode definir a própria duração na sua aba Temzilo. Um múltiplo de 15 minutos, no máximo 480 (8 horas). |
| Reserva mais cedo | 24 horas de antecedência | Com quanta antecedência mínima um cliente pode agendar. Com 24, um cliente não pode agendar um horário que comece nas próximas 24 horas. |
| Reserva mais tardia | 14 dias de antecedência | Com quanta antecedência máxima os clientes podem agendar (de 1 a 62 dias). |
| Intervalo entre agendamentos | 0 minutos | Tempo livre mantido após cada agendamento. Em horários seguidos de um pedido, só uma vez, depois do último. |
| Prazo de pagamento para transferências bancárias | 24 horas | O horário fica em bloqueio provisório por esse tempo para um pedido pago por transferência bancária. Quando o prazo acaba, o pedido é cancelado e o horário fica disponível novamente. |
| Tempo de bloqueio para pagamentos com cartão | 45 minutos | O horário fica em bloqueio provisório por esse tempo enquanto um pagamento com cartão é concluído (no mínimo 15). Se o pagamento não chegar, o horário fica disponível novamente; o pedido em si não é cancelado. Com o PayTR, o Temzilo usa automaticamente o maior valor entre este e o limite de tempo do próprio PayTR + 15 minutos; com outros provedores de cartão, defina você mesmo um valor maior que o limite de tempo do provedor. |
| E-mail de lembrete | Ativado, 24 horas antes | Envia ao cliente um lembrete antes do agendamento. Uma nova configuração também vale para agendamentos já feitos. |

Os produtos podem substituir **Reserva mais cedo** e **Reserva mais tardia** na sua própria aba Temzilo — veja
[Produto agendável](./bookable-product.md).

## Fuso horário

O Temzilo exibe e agenda todos os horários no fuso horário do seu site, definido em **Configurações → Geral**. Escolha uma **cidade** (por exemplo,
Europe/Istanbul) em vez de um deslocamento fixo como UTC+3: uma cidade acompanha as mudanças do horário de verão, um deslocamento fixo não. O
assistente de configuração (etapa 4) avisa você quando um deslocamento fixo está em uso.

O Temzilo libera sozinho os bloqueios provisórios expirados; você não precisa configurar nada para isso.
