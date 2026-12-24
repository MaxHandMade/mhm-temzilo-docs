---
sidebar_position: 1
title: "Installation"
description: "Voraussetzungen, Installation über WordPress.org (oder als ZIP-Datei) und was bei der Aktivierung passiert."
---

# Installation

## Voraussetzungen

| | Mindestens |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Datenbank | MySQL oder MariaDB mit InnoDB |
| Kassenseite | Muss den WooCommerce-**Kasse-Block** verwenden |

Temzilo ist bis WordPress 7.2 und WooCommerce 11.4 getestet.

Seit Temzilo 1.6.0 ist PHP 8.2 oder neuer erforderlich. Eine Website mit PHP 8.1 sieht das Update, kann es aber nicht installieren und bleibt bei 1.5.2, bis PHP aktualisiert ist. Dein Hoster kann dir sagen, wie du die PHP-Version änderst.

:::warning Die Kassenseite muss den Kasse-Block verwenden
Die Zeitauswahl befindet sich im WooCommerce-**Kasse-Block**. Über die klassische Kasse (den Shortcode `[woocommerce_checkout]`)
können keine buchbaren Dienstleistungen verkauft werden. Wenn deine Kassenseite noch klassisch ist, zeigt Temzilo im WordPress-Adminbereich eine Warnung an, und der Einrichtungsassistent
bietet eine Schaltfläche, die die Seite öffnet, damit du sie in Blöcke umwandeln kannst.
:::

## Plugin installieren

Temzilo ist ein kostenloses Plugin aus dem Plugin-Verzeichnis von WordPress.org. Installiere und aktiviere zuerst WooCommerce, dann:

1. Gehe in WordPress zu **Plugins → Plugin hinzufügen** und suche nach **MHM Temzilo**.
2. Klicke auf **Jetzt installieren** und anschließend auf **Aktivieren**.

### Aus einer ZIP-Datei installieren

Wenn deine Website das Verzeichnis nicht erreichen kann (zum Beispiel bei einem stark eingeschränkten Hoster), lade die ZIP-Datei des Plugins von seiner
[Seite auf WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) herunter und lade sie hoch:

1. Gehe zu **Plugins → Plugin hinzufügen → Plugin hochladen**, wähle die ZIP-Datei aus und klicke auf **Jetzt installieren**.
2. Klicke auf **Aktivieren**.

## Was bei der Aktivierung passiert

Direkt nach der Aktivierung öffnet Temzilo den **Einrichtungsassistenten**. Er führt dich durch deine Dienstleistung, deine Arbeitszeiten, dein
buchbares Produkt und eine Prüfung deiner Kassenseite. Weiter geht es mit [dem Einrichtungsassistenten](./setup-wizard.md).

Du kannst auch **Vorerst überspringen, ich mache das später fertig** wählen. Solange die Einrichtung nicht abgeschlossen ist, zeigt eine Checkliste unter **Temzilo → Termine**,
was noch fehlt, und du kannst den Assistenten jederzeit über **Temzilo → Einstellungen** erneut öffnen.

## Aktualisieren

Aktualisierungen kommen wie bei jedem anderen Plugin aus dem Verzeichnis über WordPress.org. Wenn eine neue Version verfügbar ist, zeigt die Seite **Plugins**
(und **Dashboard → Aktualisierungen**) sie an: Klicke auf **Jetzt aktualisieren**. Wenn du automatische Aktualisierungen für Temzilo aktiviert hast, erledigt WordPress das
für dich.

Deine Termine, Arbeitszeiten und Einstellungen bleiben erhalten. Eine Aktualisierung öffnet den Einrichtungsassistenten nicht erneut.

Wenn du Temzilo aus einer ZIP-Datei installiert hast, ist es trotzdem dasselbe Plugin, und Aktualisierungen kommen auf dieselbe Weise.

:::note Umstieg von einer früheren Version
Versionen vor 1.2.0 wurden privat unter einem anderen Namen verteilt. MHM Temzilo 1.2.0 wird neu installiert: Es liest die
Daten dieser Versionen nicht ein.
:::
