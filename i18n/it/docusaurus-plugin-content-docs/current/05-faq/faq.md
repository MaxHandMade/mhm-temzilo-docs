---
sidebar_position: 1
title: "Domande frequenti"
description: "Pagamento classico, avvisi sul fuso orario, metodi di pagamento, capacità, blocchi provvisori, email e disinstallazione."
---

# Domande frequenti

## Il selettore dell'orario non compare nella pagina di pagamento {#picker-missing}

Controlla due cose:

1. **La pagina di pagamento usa il blocco Pagamento.** Il pagamento classico (shortcode `[woocommerce_checkout]`) non può vendere servizi
   prenotabili; Temzilo mostra un avviso nella bacheca di WordPress quando viene usato. Apri la pagina di pagamento nell'editor, seleziona il blocco Pagamento
   classico e scegli **Trasforma in blocchi**.
2. **Il prodotto nel carrello è prenotabile:** **Prodotto prenotabile** è spuntato nella sua scheda Temzilo.

## Un cliente non vede fasce orarie libere {#no-free-times}

Il selettore offre solo fasce orarie che rientrano negli orari di lavoro del servizio, non chiuse per quella data, non già completamente prenotate e all'interno della
finestra di prenotazione: da **Prima prenotazione possibile** (predefinito 24 ore prima) a **Ultima prenotazione possibile** (predefinito 14 giorni dopo). Una durata del prodotto
lunga richiede anche un intervallo abbastanza lungo da contenerla. Controlla **Temzilo → Orari di lavoro** e la scheda Temzilo del prodotto (il servizio potrebbe avere [orari propri](../02-configuration/working-hours.md#service-hours)).

## Più clienti possono prenotare la stessa fascia oraria? {#capacity}

Sì. Per impostazione predefinita un solo cliente prenota una fascia oraria, ma puoi consentirne fino a 50: imposta **Capacità (posti per fascia oraria)** nella scheda
Temzilo del prodotto. I clienti vedono quindi quanti posti sono rimasti e l'elenco degli appuntamenti mostra i posti prenotati e totali. Consulta
[Capacità](../02-configuration/bookable-product.md#capacity).

## Si possono prenotare due servizi nello stesso momento? {#two-services}

No. Due servizi diversi non possono essere prenotati per lo stesso momento, anche se ciascuno ha orari di lavoro propri.

## Un servizio può avere orari di lavoro propri? {#service-hours}

Sì. Nella scheda Temzilo del prodotto, in **Orari di lavoro**, scegli **Orari specifici per questo servizio**. Vedi [Servizi con orari specifici](../02-configuration/working-hours.md#service-hours).

## La procedura guidata dice che il fuso orario va controllato {#time-zone}

Il tuo sito usa uno scostamento UTC fisso (per esempio UTC+3) invece di una città. Uno scostamento fisso non segue i cambi dell'ora legale.
Scegli la tua città in **Impostazioni → Generali → Fuso orario**.

## La procedura guidata dice che nessun metodo di pagamento è attivo {#no-payment-method}

Senza un metodo di pagamento i clienti non possono pagare. Attiva almeno un metodo di pagamento in **WooCommerce → Impostazioni → Pagamenti**. Bonifico bancario, pagamenti
con carta e pagamento in sede funzionano tutti con Temzilo.

## Qual è la differenza tra "bloccato provvisoriamente" e "confermato"? {#held-vs-confirmed}

**Bloccato provvisoriamente** significa che il cliente ha effettuato l'ordine e sta pagando: nessun altro può prendere la fascia oraria (o, con una capacità superiore a uno,
il suo posto), ma l'appuntamento non è ancora prenotato. Quando arriva il pagamento diventa **Confermato**. Se non arriva entro la durata del blocco provvisorio, la fascia oraria torna disponibile. Consulta
[Cosa vedono i tuoi clienti](../03-daily-use/customer-checkout.md#while-paying).

## Un cliente dice di non poter prenotare: "troppe prenotazioni in attesa di pagamento" {#too-many-holds}

Per impedire che un singolo visitatore blocchi molte fasce orarie senza pagare, Temzilo limita quante prenotazioni non pagate possono essere in attesa contemporaneamente. Il cliente
dovrebbe completare i suoi ordini precedenti non pagati, oppure riprovare dopo che quei blocchi provvisori sono scaduti.

## I clienti non ricevono le email {#emails}

Le email di Temzilo sono email di WooCommerce. Verifica che ciascuna sia attiva in **WooCommerce → Impostazioni → Email** e che il tuo sito
possa effettivamente inviare email (le email degli ordini di WooCommerce arrivano). Molti hosting richiedono un plugin SMTP per una consegna affidabile.

## Cosa succede ai miei dati se elimino il plugin? {#uninstall}

Per impostazione predefinita vengono **conservati**: appuntamenti, orari di lavoro e impostazioni restano nel database e li ritrovi se installi
Temzilo in seguito. Per rimuovere tutto quando elimini il plugin, spunta prima **Elimina tutti i dati di Temzilo quando il plugin viene eliminato** in
**Temzilo → Impostazioni**. Gli ordini di WooCommerce non vengono mai eliminati.

## I clienti possono modificare o annullare il loro appuntamento? {#customer-changes}

Solo se lo consenti tu. Attiva le modifiche del cliente in **Temzilo → Impostazioni**, poi stabilisci le ore limite e il numero di modifiche. I clienti con accesso effettuato usano i pulsanti nella pagina del loro ordine; gli ospiti premono
**Inviami un link** e ricevono via e-mail un link monouso, valido 30 minuti. L'annullamento di un cliente libera l'orario ma non cambia mai l'ordine WooCommerce e non rimborsa nulla: rimborsalo in WooCommerce se vuoi.
Vedi [Modifiche del cliente](../02-configuration/customer-changes.md).

## Temzilo funziona con i coupon? {#coupons}

Sì, per i casi elencati nella [pagina dei coupon](../02-configuration/coupons-taxes-invoices.md): i coupon percentuali e quelli a importo fisso per prodotto vengono applicati da WooCommerce sul prezzo. Un coupon a importo fisso per prodotto segue la regola di WooCommerce: lo sconto viene moltiplicato per la quantità, qui il numero di orari scelti, quindi si applica una volta per orario e non una volta per ordine. Un coupon del 100 % rende l'ordine gratuito e l'appuntamento viene confermato subito. Vedi [Coupon, imposte e fatture](../02-configuration/coupons-taxes-invoices.md).

## Ho modificato i modelli e-mail nel mio tema. Le risposte alla prenotazione compariranno? {#email-templates}

Non finché non copi il nuovo modello. I tuoi modelli sovrascritti continuano a funzionare, ma le risposte vengono stampate dal file aggiornato `mhmtemzilo-booking-details.php` (HTML e testo semplice) nella cartella
`templates/emails/` del plugin. Copialo di nuovo nella cartella `woocommerce/emails/` del tuo tema e riapplica le tue modifiche.

## Dove posso chiedere aiuto? {#help}

Nel [forum di supporto di MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) su WordPress.org. Consulta
[Ottenere aiuto](../04-support/support.md) per sapere quali informazioni includere.
