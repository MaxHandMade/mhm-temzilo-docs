---
sidebar_position: 4
title: "Alterações do cliente"
description: "Permita que os clientes alterem o horário de um agendamento confirmado ou o cancelem na página do pedido, com um link de uso único por e-mail para convidados."
---

# Alterações do cliente

Por padrão, um cliente que precisa de outro horário tem que entrar em contato com você. Com as **alterações do cliente** ativadas, o cliente pode **alterar o horário** de um agendamento confirmado
ou **cancelá-lo** por conta própria, na página do pedido e dentro das regras que você definir. Você recebe um e-mail a cada vez.

O recurso vem **desativado por padrão**, então ao atualizar de uma versão anterior nada muda até você ativá-lo.

## Ativar

Abra **Temzilo → Configurações**. No cartão **Alterações do cliente**:

| Configuração | Padrão | O que faz |
|---|---|---|
| **Permitir que os clientes alterem ou cancelem o agendamento online** | Desativado | A chave principal. |
| **Permitir cancelamento online** | Ativado | Desmarque se os clientes só puderem mover o agendamento. |
| **Cancelar até** | 24 horas antes do agendamento | Depois desse momento, o cliente não pode mais cancelar online. |
| **Alterar o horário até** | 24 horas antes do agendamento | Depois desse momento, o cliente não pode mais mover o agendamento online. |
| **Alterações por agendamento** | 1 | Quantas vezes o cliente pode mover um agendamento. Com **0**, os clientes só podem cancelar. |

As horas são um número inteiro de 0 a 720. Um cliente que usou todas as alterações ou passou do limite vê *Não é mais possível fazer alterações online. Entre em contato com a loja.*

### Regras diferentes para um serviço

Na aba **Temzilo** do produto, a seção **Alterações do cliente** tem **Alterações online**: usar a configuração geral, **Permitido para este serviço** ou
**Não permitido para este serviço**, além de **Cancelar até (horas)** e **Alterar o horário até (horas)** para esse serviço. Campos vazios usam a configuração geral. A escolha do produto
prevalece nos dois sentidos: você pode permitir alterações para um serviço enquanto o resto fica desativado, ou o contrário.

## O que o cliente vê

Só um agendamento **confirmado** de um pedido que não esteja cancelado, reembolsado nem com falha pode ser alterado. Na página do pedido, inclusive na visualização do pedido que você abre em **Minha conta → Pedidos**, o cartão diz
*Você pode alterar ou cancelar este agendamento até …* com o prazo, e oferece **Alterar horário** e **Cancelar agendamento**.

- **Alterar horário** abre a faixa de dias e os horários livres, como no checkout. O novo horário é bloqueado primeiro e o antigo liberado depois, para que o cliente nunca fique
  sem horário. Um horário tomado nesse meio-tempo é recusado e o cliente escolhe de novo. Com vários horários no pedido, cada agendamento é movido separadamente.
  O seletor abre no primeiro dia disponível para agendamento (horário de trabalho e antecedência mínima), não no dia de hoje.
- **Cancelar agendamento** pede uma confirmação que mostra o prazo, a sua política de cancelamento e alteração e um aviso de que **cancelar não reembolsa o pagamento automaticamente**. O horário
  volta a ficar livre para outros clientes.

Os e-mails do agendamento dizem *Ver ou alterar seu agendamento* em vez de *Ver seu agendamento* enquanto o cliente ainda puder alterá-lo.

### Membros e convidados

| | Como alteram um agendamento |
|---|---|
| **Cliente conectado** | Usa os botões da página do pedido na sua conta. Nada mais é necessário. |
| **Convidado** (pediu sem conta) | Toca em **Enviar um link para mim** na página do pedido. Enviamos um link para o **endereço de e-mail de cobrança do pedido**; ele funciona **uma única vez** e por **30 minutos**. O link abre a página do pedido com os botões. |

A etapa extra para convidados é proposital: o endereço da página do pedido pode ficar no histórico do navegador ou em um e-mail encaminhado, então o convidado prova que consegue ler a caixa de entrada
do pedido *agora*. Se o link expirou, a página avisa e o convidado pode pedir um novo. Um link abre todos os agendamentos daquele pedido.

:::note
O próprio WooCommerce pede ao convidado que confirme o e-mail de cobrança antes de mostrar um pedido com mais de 10 minutos. O botão **Enviar um link para mim** aparece sempre que o WooCommerce mostra a página
do pedido: logo depois de pedir, ou depois que o convidado confirma o endereço no formulário do próprio WooCommerce. O Temzilo não enfraquece essa verificação.
:::

### Se o e-mail "Link para gerenciar o agendamento" estiver desativado

O link é enviado por um e-mail do WooCommerce chamado **Link para gerenciar o agendamento** (**WooCommerce → Configurações → E-mails**). Se você o desativar, **os convidados não poderão alterar nem cancelar online**:
no cartão deles aparecerá *Entre em contato com a loja*, e o cartão Alterações do cliente em Temzilo → Configurações mostrará um aviso. Clientes conectados não são afetados. Mantenha o e-mail ativado
se quiser que os convidados usem as alterações do cliente.

## O prazo e a reserva mais cedo

Duas regras valem quando o cliente move um agendamento, e elas protegem coisas diferentes:

- **Alterar o horário até** decide *se* o cliente ainda pode mover o agendamento.
- **Reserva mais cedo** (Temzilo → Horário de trabalho, padrão 24 horas) decide *quais novos horários* são oferecidos. O novo horário segue a mesma regra de uma nova reserva.

Por exemplo, com uma janela de alteração de 48 horas e uma reserva mais cedo de 24 horas, um cliente a 50 horas do agendamento ainda pode movê-lo, mas o novo horário só pode ser um que comece
daqui a pelo menos 24 horas. Um cliente a 47 horas do agendamento já não consegue movê-lo.

## Cancelar não mexe no pedido {#cancelling-does-not-touch-the-order}

O cancelamento de um cliente libera o horário e mais nada. **O pedido do WooCommerce fica como está e nada é reembolsado automaticamente.** O cliente é avisado, na confirmação e no e-mail de cancelamento,
de que deve entrar em contato com a loja sobre qualquer reembolso.

Você recebe um e-mail (**Cliente alterou o agendamento**) com o horário antigo e o novo, ou com o cancelamento, e uma nota é adicionada ao pedido. Se o pedido estava pago, reembolse-o você mesmo no WooCommerce
quando quiser; um reembolso total também encerra o agendamento (veja [Cupons, impostos e faturas](./coupons-taxes-invoices.md#refunds)). Em **Temzilo → Agendamentos**, o histórico do agendamento diz
*pelo cliente*, e o número de alterações usadas inclui as mudanças feitas pelo cliente.

## Se o seu site está atrás de um proxy

Para evitar tentativas de adivinhação e abusos, o Temzilo limita as tentativas malsucedidas de abrir um agendamento com uma chave ou login errados (20 em 10 minutos por endereço de visitante), os pedidos de link (3 por pedido por hora e 10 por hora para um endereço de visitante) e o carregamento de horários livres ao alterar um horário (60 por minuto para um endereço de visitante). O Temzilo lê o endereço do visitante do servidor e não confia em cabeçalhos encaminhados.

Em um site atrás de um proxy reverso ou CDN que não repassa o endereço real ao servidor, todos os visitantes podem parecer um único endereço. Aí uma rajada de requisições de qualquer pessoa pode esgotar esses limites para todos por um tempo: novas tentativas malsucedidas, pedidos de link e consultas de horários são recusados até a janela passar. Se isso acontecer, peça à sua hospedagem que repasse o endereço real do visitante ao WordPress.
