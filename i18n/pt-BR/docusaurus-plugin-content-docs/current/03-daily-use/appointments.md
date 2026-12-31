---
sidebar_position: 2
title: "Gerenciando agendamentos"
description: "A lista de agendamentos, os detalhes do agendamento, como adicionar agendamentos manualmente, alterar horários, cancelar e exportar."
---

# Gerenciando agendamentos

## A lista de agendamentos

**Temzilo → Agendamentos** abre com quatro contadores — **Hoje**, **Esta semana**, **Aguardando transferência bancária** e **Pagar no local** — e a
lista em quatro abas: **Hoje**, **Próximos**, **Passados** e **Cancelado**.

![Temzilo → Agendamentos](/img/docs/admin/appointments-en.webp)

Cada linha mostra a data e o horário, o cliente e o telefone, o serviço, o status do agendamento, o status do pagamento e o pedido.
Na linha, você pode **Abrir** o agendamento, **Alterar horário** ou **Cancelar**. Todos os horários estão no fuso horário do seu site (exibido abaixo
da lista).

### Vagas reservadas {#seats}

Para produtos com [capacidade](../02-configuration/bookable-product.md#capacity) de mais de uma vaga, a lista mostra uma coluna
**Reservadas**: as vagas reservadas e o total de vagas daquele horário, por exemplo **1 / 3**. A coluna aparece assim que um agendamento
listado pertence a um horário com mais de uma vaga; com capacidade um em todos os lugares, a lista fica como mostrado acima. Cada cliente que reserva uma vaga
tem sua própria linha de agendamento.

![A coluna Reservadas na lista de agendamentos](/img/docs/admin/appointments-capacity-en.webp)

### Status

- **Bloqueado** — o cliente está pagando; o horário (ou a vaga dele) fica guardado para ele.
- **Confirmado** — reservado.
- **Concluído** / **Não compareceu** — marcado por você após o agendamento.
- **Cancelado**.
- **Expirado** — o pagamento não chegou dentro do tempo de bloqueio provisório; o horário foi liberado novamente.
- **Conflito** — um pagamento atrasado chegou, mas o horário já estava ocupado (veja [abaixo](#conflicts)).

## Os detalhes do agendamento

Clique em **Abrir** para ver o cliente, o serviço, o local, o pedido, o número de alterações utilizadas e o **Histórico** completo do
agendamento.

![Os detalhes de um agendamento](/img/docs/admin/appointment-detail-en.webp)

A partir daqui, você pode:

- **Alterar horário** — escolher um novo dia e horário. O novo horário é travado primeiro e só então o antigo é liberado, para que ninguém possa ocupá-lo
  nesse intervalo. Marque **Enviar o novo horário por e-mail ao cliente** para enviar o e-mail *Horário da reserva alterado* e **Contar como alteração**
  quando o cliente tiver solicitado a mudança: isso usa uma das alterações online do cliente.
- **Marcar como concluído** ou **Marcar como não compareceu** após o agendamento.
- **Cancelar agendamento…** — o horário é liberado novamente (um agendamento em *Conflito* nunca bloqueou um horário, então nada é liberado).
- Para um pedido por transferência bancária que está aguardando pagamento, **estender o prazo de pagamento**.
- **Respostas do cliente** às suas [perguntas do agendamento](../02-configuration/booking-questions.md), quando o serviço as tem.

Quando um cliente move ou cancela o próprio agendamento (veja [Alterações do cliente](../02-configuration/customer-changes.md)), o histórico diz *pelo cliente* e você recebe um e-mail. O cancelamento do cliente não altera o pedido do WooCommerce.

Depois de um cancelamento, a nota do pedido diz como está o pagamento: o cliente pagou, ia pagar no local ou não pagou nada. Se foi o cliente que cancelou, o e-mail para a loja diz o mesmo. Em um agendamento pago, eles também informam a parte dele no pedido (com descontos e impostos incluídos) quando é possível calcular, e a página do agendamento mostra o texto com o link **Abrir o pedido** até você reembolsar. O Temzilo nunca movimenta dinheiro: use o botão de reembolso do pedido do WooCommerce. Reembolsar o pedido inteiro cancela todos os agendamentos dele.

## Adicionando um agendamento manualmente

Para reservas por telefone ou presenciais, clique em **+ Adicionar agendamento**, escolha o serviço e um horário livre e informe o nome do cliente
(obrigatório), o telefone e o e-mail.
O agendamento é criado sem um pedido do WooCommerce e marcado como **Manual**.

## Exportando

**Exportar CSV** baixa a lista. O arquivo abre corretamente no Excel com configurações turcas (UTF-8, separador `;`) e as células são
protegidas contra fórmulas de planilha.

As respostas das perguntas do agendamento aparecem no arquivo CSV, na coluna **Respostas**.

## Importando de um arquivo CSV {#import}

Está vindo de outro programa de agendamento ou de uma planilha? Clique em **Importar CSV**, ao lado de **Exportar CSV**, e traga seus próximos agendamentos em três etapas.

1. **Arquivo e colunas.** Escolha um arquivo CSV (até 2 MB e 2.000 linhas, com os nomes das colunas na primeira linha). Se você tem um arquivo do Excel, salve-o primeiro como CSV. O arquivo precisa de data, horário de início, serviço e nome do cliente; telefone, e-mail, horário de término e status são opcionais. Confira o que cada coluna contém, a qual dos seus serviços corresponde cada nome do arquivo e o que fazer com os status que o Temzilo não conhece.
2. **Verificação.** Nada é adicionado ainda. Você vê quantas linhas serão adicionadas e, nas demais, o motivo: fora do horário de trabalho, horário ocupado, data ilegível e assim por diante.
3. **Resultado.** Baixe as linhas não adicionadas, corrija as que precisar e importe esse arquivo. Os agendamentos que já estão no calendário não são adicionados duas vezes.

Bom saber:

- Só os agendamentos futuros são adicionados; os passados são ignorados.
- Nenhum e-mail de confirmação é enviado. Uma caixa na segunda etapa decide se os clientes recebem o lembrete e os e-mails sobre alterações posteriores.
- Os clientes vêm apenas com o agendamento: não são criadas contas nem uma lista de clientes.
- O arquivo é lido no seu navegador e não fica armazenado no servidor.

**Desfazer a importação** exclui os agendamentos adicionados e libera os horários. Os agendamentos alterados desde então ou já iniciados permanecem. A última importação pode ser desfeita por 30 dias por quem a fez.

## Pagamentos atrasados e conflitos {#conflicts}

Às vezes, um pagamento chega depois que o bloqueio provisório expirou. Se o horário ainda estiver livre, o Temzilo o reserva novamente. Se outra pessoa o tiver ocupado
nesse meio-tempo, o agendamento é marcado como conflito e a loja recebe o e-mail **Conflito de reserva**: reembolse o pedido ou defina
um novo horário manualmente.

O mesmo acontece quando um pedido totalmente reembolsado volta a ficar ativo: o horário não é reservado novamente por conta própria. Se o cliente pagou novamente, defina um horário; caso contrário, cancele o agendamento. Depois de um reembolso parcial, o Temzilo só pergunta quando não está claro quais horários o cliente mantém.
