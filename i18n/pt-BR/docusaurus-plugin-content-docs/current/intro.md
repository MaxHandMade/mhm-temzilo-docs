---
sidebar_position: 1
title: "O que é o MHM Temzilo?"
description: "Venda agendamentos de serviços na sua própria loja WooCommerce. Os clientes escolhem o horário direto na página de finalização da compra."
---

# O que é o MHM Temzilo?

O MHM Temzilo transforma um produto do WooCommerce em um **serviço agendável**: uma consulta, uma aula particular, uma sessão de terapia, uma
chamada de coaching, uma aula em grupo. Seu cliente escolhe um dia e um ou mais horários **dentro da página de finalização da compra do WooCommerce** e
paga o pedido em uma única etapa. Enquanto o pagamento está pendente, o horário fica reservado para ele, de modo que um horário nunca é reservado por mais
clientes do que o produto permite — um por padrão, ou até 50 quando você define uma [capacidade](./02-configuration/bookable-product.md#capacity).

![O seletor de horários dentro da finalização da compra do WooCommerce, com dois horários escolhidos](/img/docs/checkout/picker-two-hours-en.webp)

## Como funciona uma reserva

1. **O cliente adiciona o seu serviço ao carrinho** e vai para a finalização da compra.
2. **Na página de finalização da compra, ele escolhe um dia e um ou mais horários.** Os horários podem ser em dias diferentes. Com o preço por horário, a
   quantidade no carrinho acompanha o número de horários escolhidos.
3. **Ele faz o pedido.** O Temzilo mantém um bloqueio provisório dos horários escolhidos enquanto o pagamento é concluído:
   - **Pagamento com cartão:** o horário fica em bloqueio provisório durante o prazo do pagamento com cartão (45 minutos por padrão).
   - **Transferência bancária:** o horário fica em bloqueio provisório até o prazo da transferência bancária (24 horas por padrão). Se nenhum pagamento chegar, o pedido é
     cancelado e o horário fica disponível novamente.
   - **Pagar no local** e pedidos gratuitos: o agendamento é confirmado imediatamente.
4. **O agendamento é confirmado** e o cliente recebe um e-mail com um arquivo de calendário. Ele também vê seus agendamentos na
   página do pedido e em *Minha conta*.
5. **Você o gerencia no WordPress:** Temzilo → Agendamentos mostra os agendamentos de hoje, futuros, passados e cancelados. Você pode
   alterar o horário, cancelar ou adicionar agendamentos manualmente.

## Para quem é

Para qualquer pessoa que venda tempo: consultores, tutores e professores, clínicas e terapeutas, coaches. Uma loja pode ter vários produtos
agendáveis, cada um com sua própria duração, preço, número de horários por pedido e capacidade — um cliente por horário para uma sessão
individual, vários para uma aula em grupo ou uma turma.

## Próximos passos

- [Instale o Temzilo](./01-getting-started/installation.md) e confira os requisitos.
- [Execute o assistente de configuração](./01-getting-started/setup-wizard.md) — leva só alguns minutos.
