---
sidebar_position: 2
title: "Produto agendável"
description: "Torne um produto do WooCommerce agendável e defina a duração, os horários por pedido, a capacidade, os preços, o horário de trabalho e a janela de reserva."
---

# Produto agendável

Qualquer produto **simples** ou **variável** do WooCommerce pode ser vendido como agendamento. O assistente de configuração cria ou prepara um para você;
para outros produtos, ou para ajustar um deles, abra o produto e vá em **Dados do produto → Temzilo**.

![A aba Temzilo em Dados do produto](/img/docs/admin/product-tab-en.webp)

## Campos

| Campo | O que faz |
|---|---|
| **Produto agendável** | Ativa a reserva para este produto. O seletor de horário aparece na finalização da compra quando o produto está no carrinho. |
| **Duração do horário (minutos)** | Quanto tempo dura um agendamento. Um múltiplo de 15, de 15 a 480 (8 horas). |
| **Mínimo de horários** / **Máximo de horários** | Quantos horários um cliente pode agendar em um pedido, de 1 a 10 (mínimo ≤ máximo). Para sessões de 2 a 3 horas, defina o máximo como 3 e use o preço *Por horário*. |
| **Capacidade (vagas por horário)** | Quantos clientes podem agendar o mesmo horário, de 1 a 50. Vazio significa 1. Veja [Capacidade](#capacity). |
| **Preços** | **Por horário** — o preço do produto é para um horário; a quantidade no carrinho acompanha o número de horários escolhidos. **Fixo (horário único)** — um preço para um agendamento. |
| **Localização** | Opcional. Exibida com o agendamento (por exemplo, um endereço ou "Online"). |
| **Reserva mais próxima (horas de antecedência)** | Opcional. Deixe em branco para usar a regra geral em Temzilo → Horário de trabalho. |
| **Reserva mais distante (dias de antecedência)** | Opcional, de 1 a 62. Deixe em branco para usar a regra geral. |
| **Política de cancelamento e alteração** | Opcional. Deixe em branco para usar a política geral de Temzilo → Configurações. |
| **Horário de trabalho** | **Horário de trabalho geral** (padrão) ou **Horários próprios deste serviço**. Veja [Serviços com horários próprios](./working-hours.md#service-hours). |
| **Alterações do cliente** | Opcional. Permita ou proíba alterações online para este serviço e defina as próprias horas-limite. Veja [Alterações do cliente](./customer-changes.md). |
| **Perguntas para o cliente** | Opcional. Até 10 perguntas curtas no checkout. Veja [Perguntas do agendamento](./booking-questions.md). |

Se um valor não for válido (por exemplo, uma duração de 50 ou 600 minutos), o WooCommerce exibe um erro no topo da página do produto — para
a duração: *Temzilo: a duração do horário deve ser um múltiplo de 15 minutos (de 15 a 480).* — e nenhum dos campos do Temzilo é salvo, então
o produto mantém as configurações anteriores.

## Capacidade {#capacity}

Por padrão, um horário pertence a um único cliente: depois de reservado, ninguém mais pode escolhê-lo. Para uma aula em grupo, uma turma ou um
workshop, defina **Capacidade (vagas por horário)** como o número de clientes que podem agendar o mesmo horário — até 50.

![O campo de capacidade na aba Temzilo, definido como 3](/img/docs/admin/product-capacity-en.webp)

Com mais de uma vaga:

- o seletor de horário na finalização da compra mostra quantas vagas restam abaixo de cada horário (por exemplo, **2 vagas restantes**). Um horário cujas vagas
  estão todas ocupadas deixa de ser oferecido. Veja [O que seus clientes veem](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Agendamentos** mostra uma coluna **Reservadas** com as vagas reservadas e o total de vagas de cada horário (por exemplo, **1 / 3**). Veja
  [Gerenciar agendamentos](../03-daily-use/appointments.md#seats).

**Alterar a capacidade depois:**

- **Reduzi-la nunca cancela reservas existentes.** Se um horário futuro já tiver mais reservas do que a nova capacidade, um aviso
  na página do produto informa você após salvar: as reservas existentes são mantidas, e esse horário não aceita novas reservas até que vagas sejam
  liberadas.
- **Aumentá-la vale para horários que ainda não têm reservas.** Um horário que já tem reservas mantém o número de vagas com que foi
  reservado.

Uma capacidade fora do intervalo de 1 a 50 (ou que não seja um número inteiro) não é salva: o WooCommerce exibe *Temzilo: a capacidade deve ser um número inteiro
de 1 a 50.* e nenhum dos campos do Temzilo é salvo.

## Preço

O preço é o preço normal do produto no WooCommerce. Com o preço **Por horário**, ele é o preço de um horário: um cliente que agenda
três horários paga três vezes o preço. Um preço de 0 é permitido (por exemplo, uma primeira consulta gratuita).

## Todos os produtos agendáveis em um só lugar

**Temzilo → Configurações → Produtos agendáveis** lista todos os produtos agendáveis com a duração, as horas por pedido e os preços, e tem links
para a aba Temzilo de cada produto.
