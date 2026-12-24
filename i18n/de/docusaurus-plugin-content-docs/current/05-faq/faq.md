---
sidebar_position: 1
title: "Häufig gestellte Fragen"
description: "Klassische Kasse, Zeitzonen-Warnungen, Zahlungsarten, Kapazität, Vormerkungen, E-Mails und Deinstallation."
---

# Häufig gestellte Fragen

## Die Zeitauswahl erscheint nicht an der Kasse {#picker-missing}

Prüfe zwei Dinge:

1. **Die Kassenseite verwendet den Block „Kasse“.** Mit der klassischen Kasse (Shortcode `[woocommerce_checkout]`) können keine buchbaren
   Dienstleistungen verkauft werden; Temzilo zeigt im WordPress-Adminbereich eine Warnung an, wenn sie verwendet wird. Öffne die Kassenseite im Editor, wähle den Block „Klassische
   Kasse“ aus und klicke auf **In Blöcke umwandeln**.
2. **Das Produkt im Warenkorb ist buchbar:** **Buchbares Produkt** ist im Temzilo-Tab des Produkts angehakt.

## Ein Kunde sieht keine freien Zeitfenster {#no-free-times}

Die Auswahl bietet nur Zeitfenster an, die innerhalb der Arbeitszeiten der Dienstleistung liegen, an diesem Datum nicht geschlossen sind, noch nicht ausgebucht sind und innerhalb des
Buchungszeitraums liegen: von **Früheste Buchung** (standardmäßig 24 Stunden im Voraus) bis **Späteste Buchung** (standardmäßig 14 Tage im Voraus). Bei einer langen Termindauer
des Produkts muss außerdem ein Zeitraum vorhanden sein, der lang genug ist. Prüfe **Temzilo → Arbeitszeiten** und den Temzilo-Tab des Produkts (die Dienstleistung kann [eigene Zeiten](../02-configuration/working-hours.md#service-hours) haben).

## Können mehrere Kunden dasselbe Zeitfenster buchen? {#capacity}

Ja. Standardmäßig bucht ein Kunde ein Zeitfenster, du kannst aber bis zu 50 zulassen: Lege dazu **Kapazität (Plätze pro Zeitfenster)** im
Temzilo-Tab des Produkts fest. Kunden sehen dann, wie viele Plätze noch frei sind, und die Terminliste zeigt gebuchte und gesamte Plätze an. Siehe
[Kapazität](../02-configuration/bookable-product.md#capacity).

## Können zwei Dienstleistungen zur selben Zeit gebucht werden? {#two-services}

Nein. Zwei verschiedene Dienstleistungen können nicht für denselben Zeitpunkt gebucht werden, auch wenn jede eigene Arbeitszeiten hat.

## Kann eine Dienstleistung eigene Arbeitszeiten haben? {#service-hours}

Ja. Wähle im Temzilo-Tab des Produkts unter **Arbeitszeiten** die Option **Eigene Zeiten für diese Dienstleistung**. Siehe [Dienstleistungen mit eigenen Zeiten](../02-configuration/working-hours.md#service-hours).

## Der Assistent meldet, dass die Zeitzone geprüft werden sollte {#time-zone}

Deine Website verwendet einen festen UTC-Versatz (zum Beispiel UTC+3) statt einer Stadt. Ein fester Versatz berücksichtigt keine Umstellung auf Sommer- oder Winterzeit.
Wähle deine Stadt unter **Einstellungen → Allgemein → Zeitzone**.

## Der Assistent meldet, dass keine Zahlungsart aktiviert ist {#no-payment-method}

Ohne Zahlungsart können Kunden nicht bezahlen. Aktiviere mindestens eine Zahlungsart unter **WooCommerce → Einstellungen → Zahlungen**. Banküberweisung, Kartenzahlung
und Bezahlung vor Ort funktionieren alle mit Temzilo.

## Was ist der Unterschied zwischen „vorgemerkt“ und „bestätigt“? {#held-vs-confirmed}

**Vorgemerkt** bedeutet, dass der Kunde die Bestellung aufgegeben hat und gerade bezahlt: Niemand sonst kann das Zeitfenster belegen (oder, bei einer Kapazität über eins,
seinen Platz), aber der Termin ist noch nicht gebucht. Sobald die Zahlung eingeht, wird er **Bestätigt**. Geht sie nicht innerhalb der Vormerkungsdauer ein, wird das Zeitfenster wieder frei. Siehe
[Was deine Kunden sehen](../03-daily-use/customer-checkout.md#while-paying).

## Ein Kunde kann nicht buchen: „zu viele Buchungen warten auf Zahlung“ {#too-many-holds}

Damit ein einzelner Besucher nicht viele Zeitfenster vormerken kann, ohne zu bezahlen, begrenzt Temzilo, wie viele unbezahlte Buchungen gleichzeitig offen sein können. Der Kunde
sollte seine früheren unbezahlten Bestellungen abschließen oder es erneut versuchen, nachdem diese Vormerkungen abgelaufen sind.

## Kunden erhalten die E-Mails nicht {#emails}

Die E-Mails von Temzilo sind WooCommerce-E-Mails. Prüfe, ob jede davon unter **WooCommerce → Einstellungen → E-Mails** aktiviert ist und ob deine Website
überhaupt E-Mails versenden kann (ob die eigenen Bestell-E-Mails von WooCommerce ankommen). Viele Hoster benötigen ein SMTP-Plugin für eine zuverlässige Zustellung.

## Was passiert mit meinen Daten, wenn ich das Plugin lösche? {#uninstall}

Standardmäßig bleiben sie **erhalten**: Termine, Arbeitszeiten und Einstellungen verbleiben in der Datenbank, und du findest sie wieder, wenn du
Temzilo später installierst. Um beim Löschen des Plugins alles zu entfernen, hake vorher **Alle Temzilo-Daten beim Löschen des Plugins löschen** unter
**Temzilo → Einstellungen** an. WooCommerce-Bestellungen werden niemals gelöscht.

## Können Kunden ihren Termin ändern oder stornieren? {#customer-changes}

Nur wenn du es erlaubst. Schalte die Änderungen durch Kunden unter **Temzilo → Einstellungen** ein und lege dann die Fristen und die Zahl der Änderungen fest.
Angemeldete Kunden nutzen die Schaltflächen auf ihrer Bestellseite; Gäste klicken auf **Link senden** und erhalten per E-Mail einen einmaligen Link, der
30 Minuten gültig ist. Die Stornierung durch einen Kunden gibt die Uhrzeit frei, ändert aber nie die WooCommerce-Bestellung und erstattet nichts: Erstatte sie in
WooCommerce, wenn du möchtest. Siehe [Änderungen durch Kunden](../02-configuration/customer-changes.md).

## Funktioniert Temzilo mit Gutscheinen? {#coupons}

Ja, für die auf der [Gutscheinseite](../02-configuration/coupons-taxes-invoices.md) aufgeführten Fälle: Prozentgutscheine und Gutscheine mit festem Betrag pro Produkt werden von WooCommerce auf den Preis angewendet. Ein Gutschein mit festem Betrag pro Produkt folgt der Regel von WooCommerce: Der Rabatt wird mit der Menge multipliziert, hier der Zahl der gewählten Uhrzeiten, und gilt daher einmal pro Uhrzeit und nicht einmal pro Bestellung. Ein 100-%-Gutschein macht die Bestellung kostenlos, und der Termin wird sofort bestätigt. Siehe [Gutscheine, Steuern und Rechnungen](../02-configuration/coupons-taxes-invoices.md).

## Ich habe die E-Mail-Vorlagen in meinem Theme geändert. Erscheinen die Buchungsantworten? {#email-templates}

Erst, wenn du die neue Vorlage kopierst. Deine überschriebenen Vorlagen funktionieren weiter, aber die Antworten gibt die aktualisierte Datei
`mhmtemzilo-booking-details.php` (HTML und Nur-Text) im Ordner `templates/emails/` des Plugins aus. Kopiere sie erneut in den Ordner
`woocommerce/emails/` deines Themes und wende deine Änderungen wieder an.

## Können Kunden ihren Termin ändern oder stornieren? {#customer-changes}

Nur wenn du es erlaubst. Schalte die Änderungen durch Kunden unter **Temzilo → Einstellungen** ein und lege dann die Fristen und die Zahl der Änderungen fest.
Angemeldete Kunden nutzen die Schaltflächen auf ihrer Bestellseite; Gäste klicken auf **Link senden** und erhalten per E-Mail einen einmaligen Link, der
30 Minuten gültig ist. Die Stornierung durch einen Kunden gibt die Uhrzeit frei, ändert aber nie die WooCommerce-Bestellung und erstattet nichts: Erstatte sie in
WooCommerce, wenn du möchtest. Siehe [Änderungen durch Kunden](../02-configuration/customer-changes.md).

## Funktioniert Temzilo mit Gutscheinen? {#coupons}

Ja. Prozentgutscheine und Gutscheine mit festem Betrag pro Produkt werden von WooCommerce auf den Preis angewendet. Ein Gutschein mit festem Betrag pro Produkt
folgt der Regel von WooCommerce: Der Rabatt wird mit der Menge multipliziert, hier der Zahl der gewählten Uhrzeiten, und gilt daher einmal pro Uhrzeit und nicht einmal
pro Bestellung. Ein 100-%-Gutschein macht die Bestellung kostenlos, und der Termin wird sofort bestätigt. Siehe
[Gutscheine, Steuern und Rechnungen](../02-configuration/coupons-taxes-invoices.md).

## Ich habe die E-Mail-Vorlagen in meinem Theme geändert. Erscheinen die Buchungsantworten? {#email-templates}

Erst, wenn du die neue Vorlage kopierst. Deine überschriebenen Vorlagen funktionieren weiter, aber die Antworten gibt die aktualisierte Datei
`mhmtemzilo-booking-details.php` (HTML und Nur-Text) im Ordner `templates/emails/` des Plugins aus. Kopiere sie erneut in den Ordner
`woocommerce/emails/` deines Themes und wende deine Änderungen wieder an.

## Wo bekomme ich Hilfe? {#help}

Im [Support-Forum von MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) auf WordPress.org. Unter
[Hilfe erhalten](../04-support/support.md) erfährst du, welche Angaben du machen solltest.
