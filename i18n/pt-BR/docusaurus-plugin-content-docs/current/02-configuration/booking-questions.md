---
sidebar_position: 5
title: "Perguntas do agendamento"
description: "Faça até 10 perguntas curtas por serviço no checkout e veja como as respostas são exibidas, exportadas, apagadas e mantidas."
---

# Perguntas do agendamento

Alguns serviços precisam de um pouco de informação antes: *Qual cômodo?*, *Há elevador?*, *Algo que devemos saber?* As **perguntas do agendamento** permitem fazer até **10 perguntas curtas por serviço**.
Os clientes respondem no checkout, logo abaixo do seletor de horários, em uma seção chamada **Algumas perguntas**.

## Adicionar perguntas a um serviço

Abra o produto agendável e vá à aba **Temzilo**. Em **Perguntas para o cliente**, toque em **Adicionar pergunta** e escolha um tipo:

| Tipo | O que o cliente vê | Limites |
|---|---|---|
| **Texto curto** | Um campo de uma linha | Até 1000 caracteres (padrão 500). |
| **Texto longo** | Um campo de várias linhas | Até 2000 caracteres (padrão 1000). |
| **Escolha** | Uma lista da qual se escolhe uma resposta | De 2 a 20 opções, uma por linha, cada uma com até 100 caracteres. |
| **Caixa de seleção** | Uma única caixa | Se *obrigatória*, precisa estar marcada (por exemplo, para confirmar uma condição). |

Cada pergunta tem o texto (até 190 caracteres), um **Texto de ajuda** opcional (até 300 caracteres) e a marca **Obrigatória**. Use as setas para reordenar e **Remover** para apagar uma.
Salve o produto como de costume.

Lembre-se:

- Um serviço tem até **10** perguntas, e a soma do **Máx. de caracteres** de todas as suas perguntas de texto pode ser no máximo 8000.
- Configurações inválidas são recusadas ao salvar o produto e nada é alterado.
- Um cliente que deixa vazia uma pergunta obrigatória, ou envia uma resposta longa demais, é interrompido no checkout com uma mensagem.
- As perguntas são feitas uma vez por pedido, mesmo que o pedido tenha vários horários. Se um cliente pagar o pedido depois pela página de pagamento, as respostas que ele já deu são usadas.
- Se uma pergunta mudar depois, as respostas já dadas não mudam: cada resposta é salva junto com o texto da pergunta que o cliente viu.

## Não peça informações sensíveis

As respostas são **dados pessoais**. Pergunte apenas o que você precisa para prestar o serviço. Em especial, **não peça dados de saúde nem outros dados de categorias especiais**
(por exemplo alergias, doenças, religião ou opiniões políticas), nem dados de pagamento ou números de documentos. As perguntas do agendamento servem para detalhes práticos. Se o seu serviço
realmente precisa de informações sensíveis, colete-as por um canal feito para isso e que você tenha permissão de usar.

## Onde as respostas aparecem

- Em **Temzilo → Agendamentos**, nos detalhes do agendamento, em **Respostas do cliente**.
- Na caixa do Temzilo na tela do **pedido**.
- Nos e-mails do agendamento para a loja e para o cliente (não nos e-mails de pedido nem nas faturas do próprio WooCommerce).
- No **cartão do agendamento** do cliente, em **Suas respostas**.
- No arquivo **Exportar CSV**, em uma coluna **Respostas** no final, no formato `Pergunta: resposta | Pergunta: resposta`.

:::note
Se você alterou os modelos de e-mail no seu tema, a sua cópia de `mhmtemzilo-booking-details.php` precisa ser atualizada para mostrar as respostas. Modelos sobrescritos continuam funcionando, mas não imprimem
as novas linhas até você copiar de novo o arquivo atualizado do plugin e reaplicar as suas alterações.
:::

## Privacidade: armazenamento, exportação, exclusão e retenção {#privacy}

- **Armazenadas** no pedido e em cada agendamento do pedido, da mesma forma. Não ficam em nenhum cache.
- **Exportadas** com a exportação de dados pessoais do WordPress (**Ferramentas → Exportar dados pessoais**). As respostas de pedidos sem agendamento também são incluídas.
- **Apagadas** com a ferramenta de exclusão do WordPress (**Ferramentas → Apagar dados pessoais**) e quando um pedido é apagado pelas ferramentas de privacidade do próprio WooCommerce. Ambas removem as respostas
  do agendamento e do pedido.
- **Mantidas** pelo mesmo tempo que os dados pessoais do agendamento: depois de **Manter dados pessoais por** (**Temzilo → Configurações**, padrão 24 meses), as respostas são removidas junto com nome,
  e-mail e telefone. Data, serviço e status permanecem para as estatísticas.
- **Excluir todos os dados do Temzilo ao excluir o plugin** também remove as respostas guardadas nos pedidos. A linha do agendamento no pedido (data e hora) permanece como histórico do pedido. Exclua o plugin
  com o WooCommerce ativo para que as respostas sejam removidas pelo WooCommerce.

:::caution
Os 24 meses são um padrão do plugin, não aconselhamento jurídico. **Verifique as obrigações de retenção do seu país** (por exemplo, para vendas à distância ou registros fiscais) e ajuste o prazo
de acordo. O Temzilo não adiciona nenhum texto jurídico por você.
:::
