---
sidebar_position: 6
title: "Cupons, impostos e faturas"
description: "Como os cupons do WooCommerce funcionam com agendamentos e o que acontece quando você reembolsa um pedido."
---

# Cupons, impostos e faturas

O Temzilo vende o horário como um produto comum do WooCommerce, então preços, cupons e reembolsos são do WooCommerce. Esta página lista o que foi verificado e como se comporta.

## Cupons

| Cupom | O que acontece |
|---|---|
| **Desconto percentual** (carrinho) | Aplicado ao preço dos horários escolhidos. Com preço de 100 por horário, três horários e um cupom de 20 %, o total é 3 × 100 × 0,8 = 240. Os três horários são reservados como de costume. |
| **Desconto fixo por produto** | O WooCommerce o multiplica pela quantidade. Com o preço *Por horário*, a quantidade é o número de horários escolhidos, então o desconto vale **uma vez por horário, não uma vez por pedido**: 10 de desconto com três horários são 30 de desconto (total 270 com preço de 100). |
| **Desconto de 100 %** | O pedido é gratuito e o agendamento é **confirmado na hora**. |

Se o cliente adicionar ou remover um horário com um cupom no carrinho, o desconto é recalculado e o horário reservado antes é liberado.

## Impostos e faturas

O Temzilo não calcula impostos nem emite faturas: o preço, o imposto e a fatura vêm do WooCommerce e do plugin de faturas que você usa. Faça um agendamento de teste e confira a fatura que o seu plugin gera antes de começar a vender.

## Reembolsos {#refunds}

Quando você **reembolsa totalmente** um pedido no WooCommerce, o agendamento é cancelado, o horário volta a ficar livre e o cliente recebe um único e-mail de cancelamento do pedido. O cancelamento feito pelo próprio cliente nunca reembolsa nem altera o pedido, veja
[Alterações do cliente](./customer-changes.md#cancelling-does-not-touch-the-order).
