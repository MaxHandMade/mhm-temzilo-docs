---
sidebar_position: 1
title: "Horário de trabalho e regras de reserva"
description: "Horário semanal, dias fechados e horários extras, e as regras que definem quais horários os clientes podem agendar."
---

# Horário de trabalho e regras de reserva

Tudo nesta página fica em **Temzilo → Horário de trabalho**. As alterações passam a valer para novas reservas assim que você clica em **Salvar
alterações**; os agendamentos existentes não são movidos.

Uma exceção: um serviço específico pode ter horários próprios. Você os define no produto; veja [Serviços com horários próprios](#service-hours).

![Temzilo → Horário de trabalho](/img/docs/admin/working-hours-en.webp)

## Horário semanal

Marque os dias em que você trabalha e defina os horários. Um dia pode ter **mais de uma faixa** — clique em **+ faixa** para adicionar uma. O espaço
entre duas faixas é um intervalo (por exemplo, um intervalo de almoço: 09:00–12:00 e 13:00–18:00). Os dias não marcados ficam fechados.

Os clientes só podem escolher horários que caibam inteiramente dentro de uma faixa.

Este é o **horário de trabalho geral**. Todo serviço o segue enquanto você não der a ele horários próprios.

## Dias fechados e horários extras

Use **Adicionar horário fechado ou aberto extra** para uma data:

- **Fechado** — um feriado, um dia de folga ou apenas algumas horas.
- **Horário aberto extra** — aberto em um dia ou em horários em que você normalmente não trabalha.

Cada entrada pode ter uma breve anotação para você mesmo. As entradas são listadas com um link **Excluir**.

Os dias fechados valem para todos os serviços. Os horários abertos extras não valem para serviços com horários próprios.

## Serviços com horários próprios {#service-hours}

Alguns serviços só acontecem em certos dias ou horas. A um serviço assim você pode dar uma semana própria:

1. Abra o produto e vá em **Dados do produto → Temzilo**.
2. Em **Horário de trabalho**, escolha **Horários próprios deste serviço**. Eles começam como uma cópia do seu horário geral. Se ele estiver vazio, começam de segunda a sexta, das 09:00 às 17:00.
3. Altere os dias e as horas. Pelo menos um dia precisa estar aberto.
4. Salve o produto.

Com **Horário de trabalho geral** (o padrão), o serviço continua seguindo esta página.

Em um serviço com horários próprios:

- Os horários dele **substituem** o horário semanal. Alterar o horário semanal não o afeta.
- Os dias fechados continuam valendo. Os horários abertos extras, não.
- As regras de reserva abaixo continuam as mesmas.

Todas as variações de um produto variável compartilham esses horários. Dois serviços diferentes não podem ser agendados para o mesmo momento, mesmo que cada um tenha horários próprios.

Quando pelo menos um serviço tem horários próprios, **Temzilo → Horário de trabalho** mostra a lista **Serviços com horários próprios**, com os dias abertos de cada um. Clique em um nome para abrir a aba Temzilo desse produto.

**Agendamentos reservados fora dos novos horários.** Se você salvar novos horários de um serviço e alguns agendamentos reservados dele não couberem mais, um aviso na página do produto informa quantos são e mostra os primeiros horários. Nada é cancelado. Clique em **Abrir agendamentos** e decida o que fazer com cada um.

Para voltar, escolha **Horário de trabalho geral** na aba Temzilo e salve o produto.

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
