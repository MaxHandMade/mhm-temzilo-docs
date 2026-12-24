---
sidebar_position: 2
title: "Assistente de configuração"
description: "As cinco etapas do assistente de configuração do Temzilo e o que cada uma salva."
---

# Assistente de configuração

O assistente abre logo depois que você ativa o Temzilo. Leva cerca de três minutos e cada resposta pode ser alterada depois. Você pode
sair a qualquer momento com **Terminar depois**; seu progresso é salvo etapa por etapa.

![A tela de boas-vindas do assistente](/img/docs/wizard/step-0-en.webp)

## Etapa 1 — Serviço {#step-1}

Escolha o que você vende: **Consultoria**, **Aula / treinamento**, **Agendamento / sessão** ou **Outro serviço**. O Temzilo usa sua
escolha para sugerir durações e textos. Em seguida, escolha quanto tempo dura um agendamento: 30, 45, 60, 90 ou 120 minutos, ou **Outro…** para qualquer múltiplo de
15 minutos entre 15 e 480 (8 horas).

A duração que você escolhe aqui é uma "hora" que seu cliente agenda. Clientes que querem sessões mais longas podem agendar várias seguidas — você
permite isso na etapa 3.

![Etapa 1: tipo de serviço e duração do agendamento](/img/docs/wizard/step-1-en.webp)

## Etapa 2 — Horário de trabalho {#step-2}

Comece a partir de um modelo pronto — **Dias úteis 9–18**, **Noites 16–22, seg–sáb**, **Todos os dias 10–20** ou **Dias úteis com intervalo
para almoço** — e depois ajuste os dias. O painel à direita mostra o que seus clientes verão na finalização da compra e quantos agendamentos
cabem em um dia e em uma semana.

Pelo menos um dia precisa estar aberto para continuar: uma loja sem horário de funcionamento não tem nada para vender.

Este é o seu horário de trabalho geral. Depois, um serviço específico pode receber [horários próprios](../02-configuration/working-hours.md#service-hours).

![Etapa 2: horário de trabalho com a pré-visualização do cliente](/img/docs/wizard/step-2-en.webp)

## Etapa 3 — Produto {#step-3}

Defina o que o cliente compra:

- **Criar um novo produto** — informe um nome e o preço de uma hora. O Temzilo cria um produto virtual do WooCommerce já publicado.
- **Usar um produto existente** — escolha um dos seus produtos e defina o preço de uma hora. Se o produto for um rascunho ou privado,
  o assistente avisa que ele será publicado.

O preço precisa ser um número válido; 0 é permitido (por exemplo, uma primeira consulta gratuita). Caso contrário, o assistente exibe **Informe um preço
válido.**

Se o produto escolhido **já for agendável**, ele mantém sua própria duração, mínimo de horas (nunca mais que o máximo que você escolher) e preços — executar o assistente novamente
não os redefine (somente responder **Sim** abaixo muda um produto de preço fixo para preço por hora). Quando a duração dele for diferente da definida na etapa 1, a etapa exibe **Este produto mantém sua própria duração (… min). Altere-a
na aba Temzilo do produto.**, e a pré-visualização do cliente e o resumo na etapa 5 usam a duração do produto.

Em seguida, responda **O cliente pode agendar mais de uma hora de uma vez?**

- **Não, uma hora** — um agendamento por pedido, preço fixo.
- **Sim** — o preço é multiplicado pelo número de horas. Defina **No máximo por pedido** (de 2 a 10); a tabela abaixo mostra o preço para
  cada número de horas.

![Etapa 3: produto, preço e horas por pedido](/img/docs/wizard/step-3-en.webp)

## Etapa 4 — Verificação da finalização da compra {#step-4}

O Temzilo verifica três coisas sempre que esta etapa é aberta:

- **Fuso horário** — um fuso horário de cidade (por exemplo, Europe/Istanbul) está correto. Um deslocamento UTC fixo (como +03:00) é marcado como
  **Verificar**, porque não acompanha as mudanças de horário de verão. Altere-o em **Configurações → Geral**.
- **Método de pagamento** — pelo menos um método de pagamento deve estar ativado no WooCommerce. Se nenhum estiver, a linha exibe **Ative um em
  WooCommerce → Configurações → Pagamentos.**
- **Bloco Finalizar compra** — a página de finalização da compra precisa usar o bloco Finalizar compra. Se não usar, o botão **Converter a página de finalização da compra
  em blocos** abre o editor da página: selecione o bloco Finalizar compra clássico e escolha **Transformar em blocos**.

Cada linha que precisa de atenção tem um link **Como corrigir** para a resposta correspondente nas [Perguntas frequentes](../05-faq/faq.md) (abre em uma nova
aba). Itens marcados como **Verificar** não impedem você de avançar; você pode continuar ou escolher **Farei isso depois**.

![Etapa 4: a verificação da finalização da compra](/img/docs/wizard/step-4-en.webp)

## Etapa 5 — Concluído {#step-5}

Um resumo do seu serviço, horário de trabalho, produto e página de finalização da compra. **Alterar** leva você de volta àquela etapa (a linha da finalização da compra
só o exibe quando algo precisa de atenção). Antes do seu
primeiro cliente, use **Testar uma reserva** (abre a página do seu produto em uma nova aba) para agendar você mesmo um agendamento de teste: veja o horário
ficar indisponível e os e-mails chegarem.

Na parte inferior, **Guia de configuração inicial** abre esta página em uma nova aba.

![Etapa 5: resumo](/img/docs/wizard/step-5-en.webp)

## A lista de verificação da configuração

Até que os três itens obrigatórios — horário de trabalho, página de finalização da compra e um produto agendável — estejam concluídos, **Temzilo → Agendamentos**
exibe uma lista de verificação acima da lista. Ela desaparece sozinha quando a configuração é concluída, ou você pode ocultá-la.

O horário de trabalho também conta como concluído quando o horário geral está vazio, mas um produto agendável publicado tem horários próprios. O item então mostra **Definido por serviço**.

![A lista de verificação da configuração na página Agendamentos](/img/docs/checklist/checklist-en.webp)

## Executar o assistente novamente

Acesse **Temzilo → Configurações** e clique em **Abrir o assistente de configuração**. Ele começa com suas configurações atuais e seu produto agendável
existente selecionado. Um produto agendável existente mantém sua própria duração, mínimo de horas e preços (veja a
[etapa 3](#step-3)).
