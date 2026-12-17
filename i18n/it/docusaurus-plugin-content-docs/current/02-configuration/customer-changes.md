---
sidebar_position: 4
title: "Modifiche del cliente"
description: "Consenti ai clienti di cambiare l'orario di un appuntamento confermato o di annullarlo dalla pagina del loro ordine, con un link monouso via e-mail per gli ospiti."
---

# Modifiche del cliente

Per impostazione predefinita, un cliente che ha bisogno di un altro orario deve contattarti. Con le **modifiche del cliente** attive, un cliente può **cambiare l'orario** di un appuntamento confermato
o **annullarlo** da solo, dalla pagina del suo ordine e nei limiti che stabilisci tu. Ricevi un'e-mail ogni volta.

La funzione è **disattivata per impostazione predefinita**, quindi aggiornando da una versione precedente non cambia nulla finché non la attivi.

## Attivarla

Apri **Temzilo → Impostazioni**. Nella scheda **Modifiche del cliente**:

| Impostazione | Predefinito | Cosa fa |
|---|---|---|
| **Consenti ai clienti di modificare o annullare l'appuntamento online** | Disattivata | L'interruttore principale. |
| **Consenti l'annullamento online** | Attiva | Togli la spunta se i clienti possono solo spostare l'appuntamento. |
| **Annullamento fino a** | 24 ore prima dell'appuntamento | Dopo questo momento il cliente non può più annullare online. |
| **Cambio d'orario fino a** | 24 ore prima dell'appuntamento | Dopo questo momento il cliente non può più spostare l'appuntamento online. |
| **Modifiche per appuntamento** | 1 | Quante volte un cliente può spostare un appuntamento. Con **0** i clienti possono solo annullare. |

Le ore sono un numero intero da 0 a 720. Un cliente che ha esaurito le modifiche o ha superato il limite vede *Le modifiche non sono più possibili online. Contatta il negozio.*

### Regole diverse per un singolo servizio

Nella scheda **Temzilo** del prodotto, la sezione **Modifiche del cliente** ha **Modifiche online**: usare l'impostazione generale, **Consentito per questo servizio** oppure
**Non consentito per questo servizio**, più **Annullamento fino a (ore)** e **Cambio d'orario fino a (ore)** per quel servizio. I campi vuoti usano l'impostazione generale. La scelta del prodotto
prevale in entrambe le direzioni: puoi consentire le modifiche per un servizio mentre gli altri restano disattivati, o il contrario.

## Cosa vede il cliente

Si può modificare solo un appuntamento **confermato** di un ordine non annullato, non rimborsato e non fallito. Nella pagina dell'ordine, compresa la vista dell'ordine che apri da **Il mio account → Ordini**, la sua scheda dice
*Puoi modificare o annullare questo appuntamento fino a …* con la scadenza, e offre **Cambia orario** e **Annulla appuntamento**.

- **Cambia orario** apre la striscia dei giorni e gli orari liberi, come al pagamento. Il nuovo orario viene prima bloccato e il vecchio liberato dopo, così il cliente non resta mai
  senza orario. Un orario occupato nel frattempo viene rifiutato e il cliente sceglie di nuovo. Con più orari in un ordine, ogni appuntamento si sposta separatamente.
  La selezione si apre sul primo giorno prenotabile (orari di lavoro e preavviso minimo), non su oggi.
- **Annulla appuntamento** chiede una conferma che mostra la scadenza, la tua politica di annullamento e modifica e una nota che avverte che **l'annullamento non rimborsa automaticamente il pagamento**.
  L'orario torna libero per gli altri clienti.

Le e-mail dell'appuntamento dicono *Visualizza o modifica la tua prenotazione* invece di *Visualizza la tua prenotazione* finché il cliente può ancora modificarla.

### Utenti registrati e ospiti

| | Come modificano un appuntamento |
|---|---|
| **Cliente con accesso effettuato** | Usa i pulsanti nella pagina dell'ordine del suo account. Non serve altro. |
| **Ospite** (ha ordinato senza account) | Preme **Inviami un link** nella pagina dell'ordine. Inviamo un link all'**indirizzo e-mail di fatturazione dell'ordine**; funziona **una sola volta** e per **30 minuti**. Il link apre la pagina dell'ordine con i pulsanti. |

Il passaggio in più per gli ospiti è voluto: l'indirizzo della pagina dell'ordine può restare nella cronologia del browser o in un'e-mail inoltrata, quindi l'ospite dimostra di poter leggere la casella
dell'ordine *adesso*. Se il link è scaduto, la pagina lo dice e l'ospite può chiederne uno nuovo. Un link apre tutti gli appuntamenti di quell'ordine.

:::note
WooCommerce stesso chiede all'ospite di confermare l'e-mail di fatturazione prima di mostrare un ordine più vecchio di 10 minuti. Il pulsante **Inviami un link** compare ogni volta che WooCommerce mostra la pagina
dell'ordine: subito dopo l'ordine, oppure dopo che l'ospite ha confermato l'indirizzo nel modulo di WooCommerce. Temzilo non indebolisce questo controllo.
:::

### Se l'e-mail «Link per gestire l'appuntamento» è disattivata

Il link viene inviato da un'e-mail di WooCommerce chiamata **Link per gestire l'appuntamento** (**WooCommerce → Impostazioni → Email**). Se la disattivi, **gli ospiti non possono modificare né annullare online**:
nella loro scheda compare invece *Contatta il negozio*, e la scheda Modifiche del cliente in Temzilo → Impostazioni mostra un avviso. I clienti con accesso effettuato non sono interessati. Lascia l'e-mail attiva
se vuoi che gli ospiti usino le modifiche del cliente.

## La scadenza e la prima prenotazione possibile

Quando un cliente sposta un appuntamento valgono due regole, che proteggono cose diverse:

- **Cambio d'orario fino a** decide *se* il cliente può ancora spostare l'appuntamento.
- **Prima prenotazione possibile** (Temzilo → Orari di lavoro, predefinito 24 ore) decide *quali nuovi orari* vengono proposti. Il nuovo orario segue la stessa regola di una nuova prenotazione.

Per esempio, con una finestra di modifica di 48 ore e una prima prenotazione possibile di 24 ore, un cliente a 50 ore dall'appuntamento può ancora spostarlo, ma il nuovo orario deve iniziare
tra almeno 24 ore. Un cliente a 47 ore dall'appuntamento non può più spostarlo affatto.

## L'annullamento non tocca l'ordine {#cancelling-does-not-touch-the-order}

L'annullamento di un cliente libera l'orario e nient'altro. **L'ordine WooCommerce resta com'è e nulla viene rimborsato automaticamente.** Al cliente viene detto, nella conferma e nell'e-mail di annullamento,
di contattare il negozio per qualsiasi rimborso.

Ricevi un'e-mail (**Il cliente ha modificato l'appuntamento**) con il vecchio e il nuovo orario o l'annullamento, e viene aggiunta una nota all'ordine. Se l'ordine era pagato, rimborsalo tu in WooCommerce
quando vuoi; un rimborso totale chiude anche l'appuntamento (vedi [Coupon, imposte e fatture](./coupons-taxes-invoices.md#refunds)). In **Temzilo → Appuntamenti**, la cronologia dell'appuntamento dice
*dal cliente*, e il numero di modifiche usate comprende gli spostamenti del cliente.

## Se il tuo sito è dietro un proxy

Per impedire tentativi alla cieca e abusi, Temzilo limita i tentativi falliti di aprire un appuntamento con una chiave o un accesso errati (20 in 10 minuti per indirizzo di visitatore), le richieste di link (3 per ordine all'ora e 10 all'ora per un indirizzo di visitatore) e il caricamento degli orari liberi quando si cambia un orario (60 al minuto per un indirizzo di visitatore). Temzilo legge l'indirizzo del visitatore dal server e non si fida delle intestazioni inoltrate.

Su un sito dietro un reverse proxy o una CDN che non passa l'indirizzo reale al server, tutti i visitatori possono sembrare un unico indirizzo. In quel caso una raffica di richieste di chiunque può esaurire questi limiti per tutti per un po': ulteriori tentativi falliti, richieste di link e ricerche di orari vengono rifiutati finché la finestra non passa. Se te ne accorgi, chiedi al tuo hosting di passare a WordPress l'indirizzo reale del visitatore.
