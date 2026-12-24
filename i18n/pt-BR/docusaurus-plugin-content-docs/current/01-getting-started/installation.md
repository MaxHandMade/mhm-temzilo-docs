---
sidebar_position: 1
title: "Instalação"
description: "Requisitos, instalação pelo WordPress.org (ou por um arquivo ZIP) e o que acontece na ativação."
---

# Instalação

## Requisitos

| | Mínimo |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Banco de dados | MySQL ou MariaDB com InnoDB |
| Página de finalização de compra | Deve usar o **bloco de finalização de compra** do WooCommerce |

O Temzilo foi testado até o WordPress 7.2 e o WooCommerce 11.4.

Desde o Temzilo 1.6.0 é necessário PHP 8.2 ou mais recente. Um site com PHP 8.1 vê a atualização, mas não consegue instalá-la e permanece na 1.5.2 até o PHP ser atualizado. Sua hospedagem pode informar como mudar a versão do PHP.

:::warning A página de finalização de compra deve usar o bloco de finalização de compra
O seletor de horário fica dentro do **bloco de finalização de compra** do WooCommerce. A finalização de compra clássica (o shortcode `[woocommerce_checkout]`)
não consegue vender serviços agendáveis. Se a sua página de finalização de compra ainda for clássica, o Temzilo mostra um aviso no painel do WordPress, e o assistente de
configuração oferece um botão que abre a página para que você possa convertê-la em blocos.
:::

## Instalar o plugin

O Temzilo é um plugin gratuito do diretório de plugins do WordPress.org. Primeiro instale e ative o WooCommerce e, em seguida:

1. No WordPress, acesse **Plugins → Adicionar plugin** e pesquise por **MHM Temzilo**.
2. Clique em **Instalar agora** e depois em **Ativar**.

### Instalar a partir de um arquivo ZIP

Se você não conseguir acessar o diretório a partir do seu site (por exemplo, em uma hospedagem com restrições), baixe o ZIP do plugin na sua
[página no WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) e envie-o:

1. Acesse **Plugins → Adicionar plugin → Enviar plugin**, escolha o ZIP e clique em **Instalar agora**.
2. Clique em **Ativar**.

## O que acontece na ativação

Logo após a ativação, o Temzilo abre o **assistente de configuração**. Ele guia você pela configuração do seu serviço, do seu horário de trabalho, do seu
produto agendável e por uma verificação da sua página de finalização de compra. Continue com [o assistente de configuração](./setup-wizard.md).

Você também pode escolher **Pular por enquanto, termino depois**. Até que a configuração seja concluída, uma lista de verificação em **Temzilo → Agendamentos**
mostra o que ainda falta, e você pode abrir o assistente novamente a qualquer momento em **Temzilo → Configurações**.

## Atualização

As atualizações chegam pelo WordPress.org, como em qualquer outro plugin do diretório. Quando uma nova versão é lançada, a tela **Plugins**
(e **Painel → Atualizações**) a exibe: clique em **Atualizar agora**. Se você ativou as atualizações automáticas para o Temzilo, o WordPress faz isso
por você.

Seus agendamentos, horário de trabalho e configurações são mantidos. A atualização não abre o assistente de configuração novamente.

Se você instalou o Temzilo a partir de um arquivo ZIP, ele continua sendo o mesmo plugin e as atualizações chegam da mesma forma.

:::note Vindo de uma versão anterior
As versões anteriores à 1.2.0 eram distribuídas de forma privada com outro nome. O MHM Temzilo 1.2.0 é instalado do zero: ele não lê os
dados dessas versões.
:::
