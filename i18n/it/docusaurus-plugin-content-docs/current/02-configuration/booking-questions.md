---
sidebar_position: 5
title: "Domande sulla prenotazione"
description: "Poni fino a 10 domande brevi per servizio al pagamento, e come vengono mostrate, esportate, cancellate e conservate le risposte."
---

# Domande sulla prenotazione

Alcuni servizi richiedono qualche informazione in anticipo: *Quale stanza?*, *C'è un ascensore?*, *Qualcosa che dovremmo sapere?* Le **domande sulla prenotazione** ti permettono di porre fino a **10 domande brevi per servizio**.
I clienti rispondono al pagamento, subito sotto il selettore degli orari, in una sezione chiamata **Qualche domanda**.

## Aggiungere domande a un servizio

Apri il prodotto prenotabile e vai alla scheda **Temzilo**. In **Domande per il cliente** premi **Aggiungi domanda** e scegli un tipo:

| Tipo | Cosa vede il cliente | Limiti |
|---|---|---|
| **Testo breve** | Un campo a una riga | Fino a 1000 caratteri (predefinito 500). |
| **Testo lungo** | Un campo a più righe | Fino a 2000 caratteri (predefinito 1000). |
| **Scelta** | Un elenco da cui scegliere una risposta | Da 2 a 20 opzioni, una per riga, fino a 100 caratteri ciascuna. |
| **Casella di controllo** | Una singola casella | Se *obbligatoria*, deve essere spuntata (per esempio per confermare una condizione). |

Ogni domanda ha il testo (fino a 190 caratteri), un **Testo di aiuto** facoltativo (fino a 300 caratteri) e la spunta **Obbligatoria**. Usa le frecce per riordinare e **Rimuovi** per eliminarne una.
Salva il prodotto come al solito.

Da ricordare:

- Un servizio ha fino a **10** domande, e il **Numero massimo di caratteri** di tutte le sue domande di testo insieme può essere al massimo 8000.
- Le impostazioni non valide vengono rifiutate al salvataggio del prodotto e non cambia nulla.
- Un cliente che lascia vuota una domanda obbligatoria, o invia una risposta troppo lunga, viene fermato al pagamento con un messaggio.
- Le domande vengono poste una volta per ordine, anche se l'ordine ha più orari. Se un cliente paga l'ordine più tardi dalla pagina di pagamento, vengono usate le risposte già date.
- Se una domanda cambia in seguito, le risposte già date non cambiano: ogni risposta viene salvata insieme al testo della domanda che il cliente ha visto.

## Non chiedere informazioni sensibili

Le risposte sono **dati personali**. Chiedi solo ciò che ti serve per erogare il servizio. In particolare **non chiedere dati sulla salute né altri dati di categorie particolari**
(per esempio allergie, malattie, religione o opinioni politiche), né dati di pagamento o numeri di documento. Le domande sulla prenotazione servono per dettagli pratici. Se il tuo servizio
richiede davvero informazioni sensibili, raccoglile con un canale pensato per questo e che ti è consentito usare.

## Dove compaiono le risposte

- In **Temzilo → Appuntamenti**, nel dettaglio dell'appuntamento, sotto **Risposte del cliente**.
- Nel riquadro Temzilo della schermata dell'**ordine**.
- Nelle e-mail dell'appuntamento al negozio e al cliente (non nelle e-mail d'ordine né nelle fatture di WooCommerce).
- Nella **scheda dell'appuntamento** del cliente, sotto **Le tue risposte**.
- Nel file **Esporta CSV**, in una colonna **Risposte** alla fine, nel formato `Domanda: risposta | Domanda: risposta`.

:::note
Se hai modificato i modelli e-mail nel tuo tema, la tua copia di `mhmtemzilo-booking-details.php` va aggiornata per mostrare le risposte. I modelli sovrascritti continuano a funzionare, ma non stampano
le nuove righe finché non copi di nuovo il file aggiornato del plugin e riapplichi le tue modifiche.
:::

## Privacy: conservazione dei dati, esportazione, cancellazione e durata {#privacy}

- **Salvate** nell'ordine e con ogni appuntamento dell'ordine, nello stesso modo. Non finiscono in nessuna cache.
- **Esportate** con l'esportazione dei dati personali di WordPress (**Strumenti → Esporta dati personali**). Sono incluse anche le risposte degli ordini senza appuntamento.
- **Cancellate** con lo strumento di cancellazione di WordPress (**Strumenti → Cancella i dati personali**) e quando un ordine viene cancellato con gli strumenti di privacy di WooCommerce. Entrambi rimuovono
  le risposte dall'appuntamento e dall'ordine.
- **Conservate** per lo stesso tempo dei dati personali dell'appuntamento: dopo **Conserva i dati personali per** (**Temzilo → Impostazioni**, predefinito 24 mesi) le risposte vengono rimosse insieme a nome,
  e-mail e telefono. Data, servizio e stato restano per le statistiche.
- **Elimina tutti i dati di Temzilo quando il plugin viene eliminato** rimuove anche le risposte salvate negli ordini. La riga dell'appuntamento nell'ordine (data e ora) resta come cronologia dell'ordine. Elimina il plugin
  con WooCommerce attivo, così le risposte vengono rimosse tramite WooCommerce.

:::caution
I 24 mesi sono un valore predefinito del plugin, non una consulenza legale. **Verifica gli obblighi di conservazione del tuo paese** (per esempio per le vendite a distanza o le registrazioni fiscali) e imposta il periodo
di conseguenza. Temzilo non aggiunge alcun testo legale al posto tuo.
:::
