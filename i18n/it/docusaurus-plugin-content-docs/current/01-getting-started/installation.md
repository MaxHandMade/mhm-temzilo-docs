---
sidebar_position: 1
title: "Installazione"
description: "Requisiti, installazione da WordPress.org (o da un file ZIP) e cosa succede all'attivazione."
---

# Installazione

## Requisiti

| | Minimo |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Database | MySQL o MariaDB con InnoDB |
| Pagina di pagamento | Deve usare il **blocco Pagamento** di WooCommerce |

Temzilo è testato fino a WordPress 7.2 e WooCommerce 11.4.

Da Temzilo 1.6.0 è richiesto PHP 8.2 o successivo. Un sito con PHP 8.1 vede l’aggiornamento ma non può installarlo e resta alla 1.5.2 finché PHP non viene aggiornato. Il tuo provider di hosting può dirti come cambiare la versione di PHP.

:::warning La pagina di pagamento deve usare il blocco Pagamento
Il selettore dell'orario si trova all'interno del **blocco Pagamento** di WooCommerce. Il pagamento classico (lo shortcode `[woocommerce_checkout]`)
non può vendere servizi prenotabili. Se la tua pagina di pagamento è ancora classica, Temzilo mostra un avviso nella bacheca di WordPress e la procedura
guidata di configurazione offre un pulsante che apre la pagina per permetterti di convertirla in blocchi.
:::

## Installare il plugin

Temzilo è un plugin gratuito disponibile nella directory dei plugin di WordPress.org. Installa e attiva prima WooCommerce, poi:

1. In WordPress vai su **Plugin → Aggiungi plugin** e cerca **MHM Temzilo**.
2. Fai clic su **Installa ora**, poi su **Attiva**.

### Installare da un file ZIP

Se dal tuo sito non riesci a raggiungere la directory (per esempio su un hosting con restrizioni), scarica il file ZIP del plugin dalla sua
[pagina su WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) e caricalo:

1. Vai su **Plugin → Aggiungi plugin → Carica plugin**, scegli il file ZIP e fai clic su **Installa ora**.
2. Fai clic su **Attiva**.

## Cosa succede all'attivazione

Subito dopo l'attivazione, Temzilo apre la **procedura guidata di configurazione**. Ti guida attraverso il tuo servizio, i tuoi orari di lavoro, il tuo
prodotto prenotabile e una verifica della tua pagina di pagamento. Prosegui con [la procedura guidata di configurazione](./setup-wizard.md).

Puoi anche scegliere **Salta per ora, finirò più tardi**. Finché la configurazione non è completa, una checklist in **Temzilo → Appuntamenti**
mostra cosa manca ancora e puoi riaprire la procedura guidata in qualsiasi momento da **Temzilo → Impostazioni**.

## Aggiornamento

Gli aggiornamenti arrivano tramite WordPress.org come per qualsiasi altro plugin della directory. Quando esce una nuova versione, la schermata **Plugin**
(e **Bacheca → Aggiornamenti**) la mostra: fai clic su **Aggiorna ora**. Se hai attivato gli aggiornamenti automatici per Temzilo, WordPress lo fa
al posto tuo.

I tuoi appuntamenti, gli orari di lavoro e le impostazioni vengono conservati. L'aggiornamento non riapre la procedura guidata di configurazione.

Se hai installato Temzilo da un file ZIP, si tratta comunque dello stesso plugin e gli aggiornamenti arrivano allo stesso modo.

:::note Se provieni da una versione precedente
Le versioni precedenti alla 1.2.0 erano distribuite privatamente con un nome diverso. MHM Temzilo 1.2.0 si installa da zero: non legge i
dati di quelle versioni.
:::
