---
sidebar_position: 3
title: "Configurações e e-mails"
description: "Visão geral dos produtos agendáveis, política de cancelamento, dados pessoais e os e-mails de agendamento."
---

# Configurações e e-mails

**Temzilo → Configurações** reúne o que não está ligado ao horário de trabalho.

![Temzilo → Configurações](/img/docs/admin/settings-en.webp)

## Produtos agendáveis

Todos os produtos agendáveis com a respectiva duração, horários por pedido e preço (**Fixo** ou **Por horário**). **Abrir aba Temzilo** leva às configurações do próprio produto;
**+ Novo produto agendável** e **Abrir o assistente de configuração** iniciam o assistente. Consulte [Produto agendável](./bookable-product.md).

## Política

**Política de cancelamento e alteração** — seu texto é exibido ao cliente abaixo do seletor de horário e junto com o agendamento na
página do pedido. Deixe em branco para não exibir nada. Um produto pode substituí-lo pelo próprio texto.

## Alterações do cliente

Permita que os clientes movam ou cancelem os próprios agendamentos, com horas-limite e um número de alterações. Desativado por padrão. Veja
[Alterações do cliente](./customer-changes.md).

## Assinatura do calendário

Veja seus agendamentos confirmados no Google Agenda, no Thunderbird ou em outro aplicativo de calendário por meio de um endereço secreto. Desativada por padrão. Consulte
[Assinatura do calendário](./calendar-subscription.md).

## Dados pessoais

- **Manter dados pessoais por** (padrão de 24 meses, de 1 a 120) — após esse período, o nome, o e-mail e o telefone dos agendamentos anteriores são
  anonimizados. O registro do agendamento (data, serviço, status) é mantido para estatísticas.
- **Excluir todos os dados do Temzilo quando o plugin for excluído** — desativado por padrão: excluir o plugin mantém os agendamentos, o horário de trabalho
  e as configurações. Quando ativado, excluir o plugin os remove definitivamente. Os pedidos do WooCommerce nunca são afetados.

As ferramentas de **exportação e exclusão de dados pessoais** do próprio WordPress (Ferramentas → Exportar / Apagar dados pessoais) incluem os agendamentos e o
histórico deles.

Os dados pessoais incluem também as respostas das [perguntas do agendamento](./booking-questions.md#privacy), que são exportadas e apagadas junto com os agendamentos e seguem o mesmo prazo de retenção.
Verifique as obrigações de retenção do seu país antes de escolhê-lo.

Se você apagar os dados de um cliente cujo agendamento ainda vai acontecer, a ferramenta indica o agendamento. Ele continua reservado e o cliente não recebe mais e-mails sobre ele; cancele-o se ele não for acontecer.

## E-mails {#emails}

Os e-mails de agendamento são e-mails do WooCommerce. Ative ou desative cada um e edite o assunto e o texto em **WooCommerce → Configurações →
E-mails** (o botão **Abrir configurações de e-mail do WooCommerce** leva você até lá).

| E-mail | Enviado para | Quando |
|---|---|---|
| Reserva confirmada | Cliente | Uma vez por pedido, quando todos os agendamentos do pedido são confirmados. |
| Lembrete de reserva | Cliente | Antes do agendamento — defina a antecedência em Temzilo → Horário de trabalho (padrão de 24 horas antes). |
| Horário da reserva alterado | Cliente | Você remarcou o agendamento e marcou *Enviar o novo horário por e-mail ao cliente*. |
| Reserva cancelada | Cliente | Um agendamento é cancelado ou o prazo de uma transferência bancária expira. |
| Nova reserva | Loja | Uma vez por pedido, quando uma reserva é confirmada. |
| Link para gerenciar o agendamento | Cliente | Um convidado tocou em **Enviar um link para mim** para alterar ou cancelar um agendamento (veja [Alterações do cliente](./customer-changes.md)). Mantenha ativado se quiser que os convidados possam fazer isso. |
| Cliente alterou o agendamento | Loja | Um cliente moveu ou cancelou o próprio agendamento. |
| Conflito de reserva | Loja | Um pedido pago não conseguiu manter o horário (consulte [Agendamentos](../03-daily-use/appointments.md#conflicts)). Faça o reembolso ou defina um novo horário manualmente. |

Esses e-mails incluem um arquivo de calendário (.ics); o e-mail de cancelamento inclui um cancelamento de calendário, de modo que o agendamento desaparece
do aplicativo de calendário do cliente.
