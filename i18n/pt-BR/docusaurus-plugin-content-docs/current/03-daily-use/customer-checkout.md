---
sidebar_position: 1
title: "O que seus clientes veem"
description: "O seletor de horários na finalização da compra do WooCommerce, os bloqueios provisórios durante o pagamento, o cartão do agendamento e os e-mails."
---

# O que seus clientes veem

O Temzilo não adiciona uma página de reserva própria: seu cliente agenda na **página de finalização da compra do WooCommerce**, na mesma etapa do pagamento.

## Escolhendo horários na finalização da compra

Quando há um produto agendável no carrinho, a finalização da compra mostra **Escolha seus horários** (ou **Escolha seu horário** quando o produto permite
um horário por pedido):

- uma **faixa de dias** com quantos horários estão livres em cada dia — os dias fechados ficam marcados;
- os **horários livres** do dia selecionado;
- **Sua seleção**, com o preço e um botão para remover cada horário.

Os horários aparecem no formato de hora do seu site, definido em **Configurações → Geral** (por exemplo *2:00 pm* ou *14:00*).

![O seletor de horários na finalização da compra, ainda sem nada escolhido](/img/docs/checkout/picker-empty-en.webp)

Os clientes podem escolher um ou mais horários, inclusive em **dias diferentes**, até o máximo do produto. Com preço por horário, a quantidade no carrinho
acompanha o número de horários escolhidos — o próprio cliente não altera a quantidade.

![Dois horários escolhidos](/img/docs/checkout/picker-two-hours-en.webp)

Se o cliente clicar em **Finalizar pedido** sem escolher um horário, o seletor mostra **Escolha um dia e um horário para sua reserva.**,
rola até ficar visível e recebe o foco.

![A mensagem quando nenhum horário é escolhido](/img/docs/checkout/picker-error-en.webp)

### Vagas restantes {#seats}

Quando o produto tem uma [capacidade](../02-configuration/bookable-product.md#capacity) de mais de uma vaga, cada horário mostra quantas
vagas ainda estão livres, por exemplo **2 vagas restantes**. Um horário com todas as vagas ocupadas deixa de ser oferecido. Com a capacidade
padrão de uma vaga, o seletor tem a aparência descrita acima.

![Um horário com 2 vagas restantes ao lado de horários com 3 vagas restantes](/img/docs/checkout/picker-seats-en.webp)

### Quando um horário é ocupado nesse meio-tempo

Dois clientes podem ver o mesmo horário livre (ou a última vaga livre de um horário). O primeiro a fazer o pedido fica com ele; o
segundo vê que um dos seus horários acabou de ser ocupado, os horários livres são atualizados e **os dados dele continuam preenchidos**, então ele
só precisa escolher novamente.

### Perguntas

Se o serviço tiver [perguntas do agendamento](../02-configuration/booking-questions.md), uma seção chamada **Algumas perguntas** aparece abaixo do seletor de horários.
As perguntas obrigatórias precisam ser respondidas antes de o pedido poder ser feito.

## Enquanto o cliente paga {#while-paying}

| Pagamento | O que acontece com o horário |
|---|---|
| Cartão (por exemplo, PayTR) | Fica em bloqueio provisório durante a janela de pagamento com cartão (Temzilo → Horário de trabalho, padrão de 45 minutos). Um pagamento que falha mantém o bloqueio provisório, para que o cliente possa tentar novamente pela página de pagamento do pedido. Pedidos com cartão nunca são cancelados automaticamente. |
| Transferência bancária | Fica em bloqueio provisório até o prazo da transferência bancária (padrão de 24 horas). Se o dinheiro não chegar, o pedido é cancelado e o horário fica disponível novamente. |
| Pagamento no local, pedidos gratuitos | Confirmado imediatamente. |

Um cliente que já tem vários pedidos aguardando pagamento é solicitado a concluí-los antes de reservar mais.

## Depois do pedido

A página de confirmação do pedido e **Minha conta → Pedidos** mostram um **cartão do agendamento** para cada horário reservado, com a data, o horário,
o fuso horário, o serviço e o status (por exemplo, *Aguardando pagamento, seu horário está em bloqueio provisório*). Os agendamentos confirmados oferecem um
**arquivo de calendário (.ics)** e um link do **Google Agenda**.

![Os cartões de agendamento na página de confirmação do pedido](/img/docs/checkout/order-received-en.webp)

Se você permitir as [alterações do cliente](../02-configuration/customer-changes.md), o cartão também oferece **Alterar horário** e **Cancelar agendamento** até o prazo; os convidados tocam primeiro em **Enviar um link para mim**.

O cliente também recebe e-mails: reserva confirmada, um lembrete antes do agendamento, horário alterado e reserva cancelada — veja
[Configurações e e-mails](../02-configuration/settings.md#emails).
