---
sidebar_position: 4
title: "Änderungen durch Kunden"
description: "Lass Kunden einen bestätigten Termin auf ihrer Bestellseite verschieben oder stornieren – Gäste mit einem einmaligen E-Mail-Link."
---

# Änderungen durch Kunden

Standardmäßig muss sich ein Kunde, der eine andere Uhrzeit braucht, bei dir melden. Sind **Änderungen durch Kunden** eingeschaltet, kann ein Kunde die
**Uhrzeit** eines bestätigten Termins **ändern** oder den Termin **stornieren** – selbst, auf seiner Bestellseite und innerhalb der Regeln, die du festlegst.
Du wirst jedes Mal per E-Mail informiert.

Die Funktion ist **standardmäßig aus**. Wenn du von einer früheren Version aktualisierst, ändert sich also nichts, bis du sie einschaltest.

## Einschalten

Öffne **Temzilo → Einstellungen**. In der Karte **Änderungen durch Kunden**:

| Einstellung | Standard | Was sie bewirkt |
|---|---|---|
| **Kunden dürfen ihren Termin online ändern oder stornieren** | Aus | Der Hauptschalter. |
| **Online-Stornierung erlauben** | An | Entferne den Haken, wenn Kunden den Termin nur verschieben dürfen. |
| **Stornierung bis** | 24 Stunden vor dem Termin | Danach kann der Kunde online nicht mehr stornieren. |
| **Zeitänderung bis** | 24 Stunden vor dem Termin | Danach kann der Kunde den Termin online nicht mehr verschieben. |
| **Änderungen pro Termin** | 1 | Wie oft ein Kunde einen Termin verschieben darf. Bei **0** können Kunden nur stornieren. |

Die Stunden sind eine ganze Zahl von 0 bis 720. Ein Kunde, der seine Änderungen aufgebraucht hat oder die Frist überschritten hat, sieht *Änderungen sind online nicht
mehr möglich. Bitte wende dich an den Shop.*

### Andere Regeln für eine einzelne Dienstleistung

Im Tab **Temzilo** des Produkts gibt es den Abschnitt **Änderungen durch Kunden** mit **Änderungen online**: die allgemeine Einstellung verwenden,
**Für diese Dienstleistung erlaubt** oder **Für diese Dienstleistung nicht erlaubt**, dazu **Stornierung bis (Stunden)** und **Zeitänderung bis (Stunden)** für diese
Dienstleistung. Leere Felder übernehmen die allgemeine Einstellung. Die Wahl am Produkt gilt in beide Richtungen: Du kannst Änderungen für eine
Dienstleistung erlauben, während sie sonst aus bleiben, oder umgekehrt.

## Was der Kunde sieht

Nur ein **bestätigter** Termin einer Bestellung, die nicht storniert, erstattet oder fehlgeschlagen ist, kann geändert werden. Auf der Bestellseite, auch in der Bestellansicht, die du über **Mein Konto → Bestellungen** öffnest, zeigt die Terminkarte *Du kannst diesen Termin bis … ändern oder stornieren.* mit der Frist und bietet
**Uhrzeit ändern** und **Termin stornieren** an.

- **Uhrzeit ändern** öffnet den Tagesstreifen und die freien Uhrzeiten, genau wie an der Kasse. Die neue Uhrzeit wird zuerst gesperrt und die alte danach freigegeben,
  sodass der Kunde nie ohne Termin dasteht. Eine Uhrzeit, die inzwischen vergeben wurde, wird abgelehnt, und der Kunde wählt neu. Bei mehreren Uhrzeiten in
  einer Bestellung wird jeder Termin einzeln verschoben.
  Die Auswahl öffnet sich am ersten buchbaren Tag (Arbeitszeiten und früheste Buchung), nicht am heutigen Tag.
- **Termin stornieren** fragt nach einer Bestätigung, die die Frist, deine Storno- und Änderungsrichtlinie und den Hinweis zeigt, dass
  **die Stornierung die Zahlung nicht automatisch erstattet**. Die Uhrzeit wird für andere Kunden wieder frei.

Die Termin-E-Mails sagen *Buchung ansehen oder ändern* statt *Buchung ansehen*, solange der Kunde sie noch ändern kann.

### Mitglieder und Gäste

| | So ändert er einen Termin |
|---|---|
| **Angemeldeter Kunde** | Nutzt die Schaltflächen auf der Bestellseite in seinem Konto. Mehr ist nicht nötig. |
| **Gast** (ohne Konto bestellt) | Klickt auf der Bestellseite auf **Link senden**. Wir schicken einen Link an die **Rechnungs-E-Mail-Adresse der Bestellung**; er funktioniert **einmal** und **30 Minuten lang**. Der Link öffnet die Bestellseite mit den Schaltflächen. |

Der zusätzliche Schritt für Gäste ist Absicht: Die Adresse der Bestellseite kann im Browserverlauf oder in einer weitergeleiteten E-Mail landen, deshalb beweist ein
Gast, dass er das Postfach der Bestellung *jetzt* lesen kann. Ist der Link abgelaufen, sagt die Seite das, und der Gast kann einen neuen anfordern.
Ein Link öffnet alle Termine dieser Bestellung.

:::note
WooCommerce selbst bittet einen Gast, die Rechnungs-E-Mail zu bestätigen, bevor es eine Bestellung zeigt, die älter als 10 Minuten ist. Die Schaltfläche **Link
senden** erscheint immer dann, wenn WooCommerce die Bestellseite zeigt: direkt nach der Bestellung oder nachdem der Gast die Adresse im eigenen Formular von
WooCommerce bestätigt hat. Temzilo schwächt diese Prüfung nicht.
:::

### Wenn die E-Mail „Link zur Terminverwaltung“ ausgeschaltet ist

Den Link verschickt eine WooCommerce-E-Mail namens **Link zur Terminverwaltung** (**WooCommerce → Einstellungen → E-Mails**). Schaltest du sie aus, können
**Gäste online nicht ändern oder stornieren**: Auf ihrer Karte steht stattdessen *Bitte wende dich an den Shop*, und die Karte „Änderungen durch Kunden“ unter
Temzilo → Einstellungen zeigt eine Warnung. Angemeldete Kunden sind nicht betroffen. Lass die E-Mail eingeschaltet, wenn Gäste die Änderungen durch Kunden nutzen sollen.

## Frist und früheste Buchung

Beim Verschieben eines Termins gelten zwei Regeln, die Unterschiedliches schützen:

- **Zeitänderung bis** entscheidet, *ob* der Kunde den Termin noch verschieben darf.
- **Früheste Buchung** (Temzilo → Arbeitszeiten, Standard 24 Stunden) entscheidet, *welche neuen Uhrzeiten* angeboten werden. Die neue Uhrzeit folgt derselben Regel
  wie eine neue Buchung.

Beispiel: Bei einem Änderungsfenster von 48 Stunden und einer frühesten Buchung von 24 Stunden kann ein Kunde 50 Stunden vor dem Termin ihn noch verschieben,
aber die neue Uhrzeit muss mindestens 24 Stunden ab jetzt beginnen. Ein Kunde, der 47 Stunden vor dem Termin kommt, kann ihn gar nicht mehr verschieben.

## Die Stornierung berührt die Bestellung nicht {#cancelling-does-not-touch-the-order}

Die Stornierung durch einen Kunden gibt die Uhrzeit frei und sonst nichts. **Die WooCommerce-Bestellung bleibt, wie sie ist, und es wird nichts automatisch
erstattet.** Dem Kunden wird in der Bestätigung und in der Stornierungs-E-Mail gesagt, dass er sich wegen einer Erstattung an den Shop wenden soll.

Du erhältst eine E-Mail (**Kunde hat Termin geändert**) mit der alten und neuen Uhrzeit oder der Stornierung sowie eine Notiz an der Bestellung. Wurde die
Bestellung bezahlt, erstattest du sie selbst in WooCommerce, wann du möchtest; eine vollständige Erstattung schließt auch den Termin
(siehe [Gutscheine, Steuern und Rechnungen](./coupons-taxes-invoices.md#refunds)). Unter **Temzilo → Termine** steht im Verlauf des Termins
*durch den Kunden*, und die Zahl der genutzten Änderungen enthält die Verschiebungen des Kunden.

## Wenn deine Website hinter einem Proxy läuft

Um Raten und Missbrauch zu verhindern, begrenzt Temzilo fehlgeschlagene Versuche, einen Termin mit falschem Schlüssel oder falscher Anmeldung zu öffnen (20 in 10 Minuten pro Besucheradresse), Link-Anfragen (3 pro Bestellung und Stunde sowie 10 pro Stunde für eine Besucheradresse) und das Laden freier Uhrzeiten beim Ändern einer Uhrzeit (60 pro Minute für eine Besucheradresse). Temzilo liest die Adresse des Besuchers vom Server und vertraut weitergeleiteten Headern nicht.

Bei einer Website hinter einem Reverse-Proxy oder CDN, der die echte Adresse nicht an den Server weitergibt, können alle Besucher wie eine einzige Adresse aussehen. Dann kann eine Serie von Anfragen von irgendjemandem diese Grenzen für alle eine Weile aufbrauchen: Weitere fehlgeschlagene Versuche, Link-Anfragen und Abfragen freier Uhrzeiten werden abgelehnt, bis das Zeitfenster vorbei ist. Siehst du das, bitte deinen Hoster, die echte Besucheradresse an WordPress weiterzugeben.
