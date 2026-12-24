---
sidebar_position: 1
title: "Perguntas frequentes"
description: "Finalização de compra clássica, avisos de fuso horário, métodos de pagamento, capacidade, bloqueios provisórios, e-mails e desinstalação."
---

# Perguntas frequentes

## O seletor de horário não aparece na finalização de compra {#picker-missing}

Verifique duas coisas:

1. **A página de finalização de compra usa o bloco Finalização de compra.** A finalização de compra clássica (shortcode `[woocommerce_checkout]`) não consegue vender serviços
   agendáveis; o Temzilo mostra um aviso no painel do WordPress quando ela é usada. Abra a página de finalização de compra no editor, selecione o bloco Finalização
   de compra clássica e escolha **Transformar em blocos**.
2. **O produto no carrinho é agendável:** a opção **Produto agendável** está marcada na aba Temzilo do produto.

## Um cliente não vê nenhum horário livre {#no-free-times}

O seletor só oferece horários que estejam dentro do horário de trabalho do serviço, que não estejam fechados naquela data, que ainda não estejam totalmente reservados e que estejam dentro da
janela de reserva: de **Reserva mais cedo** (padrão: 24 horas de antecedência) até **Reserva mais tardia** (padrão: 14 dias de antecedência). Uma duração longa do produto
também exige um intervalo de tempo longo o suficiente para comportá-la. Verifique **Temzilo → Horário de trabalho** e a aba Temzilo do produto (o serviço pode ter [horários próprios](../02-configuration/working-hours.md#service-hours)).

## Vários clientes podem agendar o mesmo horário? {#capacity}

Sim. Por padrão, um cliente agenda um horário, mas você pode permitir até 50: defina **Capacidade (vagas por horário)** na aba
Temzilo do produto. Os clientes passam a ver quantas vagas restam, e a lista de agendamentos mostra as vagas ocupadas e o total de vagas. Consulte
[Capacidade](../02-configuration/bookable-product.md#capacity).

## Dois serviços podem ser agendados ao mesmo tempo? {#two-services}

Não. Dois serviços diferentes não podem ser agendados para o mesmo momento, mesmo que cada um tenha horários de trabalho próprios.

## Um serviço pode ter horários próprios? {#service-hours}

Sim. Na aba Temzilo do produto, em **Horário de trabalho**, escolha **Horários próprios deste serviço**. Veja [Serviços com horários próprios](../02-configuration/working-hours.md#service-hours).

## O assistente diz que o fuso horário deve ser verificado {#time-zone}

Seu site usa um deslocamento UTC fixo (por exemplo, UTC+3) em vez de uma cidade. Um deslocamento fixo não acompanha as mudanças do horário de verão.
Escolha sua cidade em **Configurações → Geral → Fuso horário**.

## O assistente diz que nenhum método de pagamento está ativado {#no-payment-method}

Os clientes não conseguem pagar sem um. Ative pelo menos um método de pagamento em **WooCommerce → Configurações → Pagamentos**. Transferência bancária, pagamentos
com cartão e pagamento no local funcionam com o Temzilo.

## Qual é a diferença entre "bloqueado" e "confirmado"? {#held-vs-confirmed}

**Bloqueado** significa que o cliente fez o pedido e está pagando: ninguém mais pode pegar o horário (ou, com uma capacidade acima de um,
a vaga dele), mas o agendamento ainda não está reservado. Quando o pagamento chega, ele passa a **Confirmado**. Se o pagamento não chegar dentro do tempo do bloqueio provisório, o horário fica disponível novamente. Consulte
[O que seus clientes veem](../03-daily-use/customer-checkout.md#while-paying).

## Um cliente diz que não consegue agendar: "reservas demais aguardando pagamento" {#too-many-holds}

Para impedir que um visitante bloqueie muitos horários sem pagar, o Temzilo limita quantas reservas não pagas podem ficar aguardando ao mesmo tempo. O cliente
deve concluir os pedidos anteriores não pagos ou tentar novamente depois que esses bloqueios provisórios expirarem.

## Os clientes não recebem os e-mails {#emails}

Os e-mails do Temzilo são e-mails do WooCommerce. Verifique se cada um deles está ativado em **WooCommerce → Configurações → E-mails** e se o seu site
consegue enviar e-mails (se os próprios e-mails de pedido do WooCommerce chegam). Muitas hospedagens precisam de um plugin de SMTP para uma entrega confiável.

## O que acontece com meus dados se eu excluir o plugin? {#uninstall}

Por padrão, eles são **mantidos**: agendamentos, horário de trabalho e configurações permanecem no banco de dados, e você os encontra novamente se instalar
o Temzilo mais tarde. Para remover tudo ao excluir o plugin, marque antes **Excluir todos os dados do Temzilo quando o plugin for excluído** em
**Temzilo → Configurações**. Os pedidos do WooCommerce nunca são excluídos.

## Os clientes podem alterar ou cancelar o agendamento? {#customer-changes}

Só se você permitir. Ative as alterações do cliente em **Temzilo → Configurações** e defina as horas-limite e o número de alterações. Clientes conectados usam os botões da página do pedido; convidados tocam em
**Enviar um link para mim** e recebem por e-mail um link de uso único, válido por 30 minutos. O cancelamento de um cliente libera o horário, mas nunca altera o pedido do WooCommerce nem reembolsa nada: reembolse-o no WooCommerce, se quiser.
Veja [Alterações do cliente](../02-configuration/customer-changes.md).

## O Temzilo funciona com cupons? {#coupons}

Sim, nos casos listados na [página de cupons](../02-configuration/coupons-taxes-invoices.md): cupons percentuais e cupons de valor fixo por produto são aplicados pelo WooCommerce sobre o preço. Um cupom de valor fixo por produto segue a regra do WooCommerce: o desconto é multiplicado pela quantidade, aqui o número de horários escolhidos, então vale uma vez por horário e não uma vez por pedido. Um cupom de 100 % torna o pedido gratuito e o agendamento é confirmado na hora. Veja [Cupons, impostos e faturas](../02-configuration/coupons-taxes-invoices.md).

## Alterei os modelos de e-mail no meu tema. As respostas do agendamento vão aparecer? {#email-templates}

Só depois de copiar o novo modelo. Seus modelos sobrescritos continuam funcionando, mas as respostas são impressas pelo arquivo atualizado `mhmtemzilo-booking-details.php` (HTML e texto simples) na pasta
`templates/emails/` do plugin. Copie-o de novo para a pasta `woocommerce/emails/` do seu tema e reaplique as suas alterações.

## Onde peço ajuda? {#help}

No [fórum de suporte do MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) no WordPress.org. Consulte
[Como obter ajuda](../04-support/support.md) para saber o que incluir.
