---
sidebar_position: 1
title: "Instalacja"
description: "Wymagania, instalacja z WordPress.org (lub z pliku ZIP) i co się dzieje po włączeniu."
---

# Instalacja

## Wymagania

| | Minimum |
|---|---|
| WordPress | 7.0 |
| PHP | 8.2 |
| WooCommerce | 11.2 |
| Baza danych | MySQL lub MariaDB z InnoDB |
| Strona zamówienia | Musi używać **bloku zamówienia** WooCommerce |

Temzilo jest przetestowany do wersji WordPress 7.2 i WooCommerce 11.4.

Od Temzilo 1.6.0 wymagane jest PHP 8.2 lub nowsze. Strona na PHP 8.1 widzi aktualizację, ale nie może jej zainstalować i zostaje przy 1.5.2, dopóki PHP nie zostanie zaktualizowane. Twój dostawca hostingu powie ci, jak zmienić wersję PHP.

:::warning Strona zamówienia musi używać bloku zamówienia
Wybór godziny znajduje się w **bloku zamówienia** WooCommerce. Klasyczna strona zamówienia (krótki kod `[woocommerce_checkout]`)
nie pozwala sprzedawać usług z rezerwacją. Jeśli twoja strona zamówienia jest nadal klasyczna, Temzilo wyświetla ostrzeżenie w panelu WordPress, a kreator
konfiguracji oferuje przycisk, który otwiera tę stronę, aby można było przekształcić ją na bloki.
:::

## Instalacja wtyczki

Temzilo to darmowa wtyczka z katalogu wtyczek WordPress.org. Najpierw zainstaluj i włącz WooCommerce, a następnie:

1. W WordPressie przejdź do **Wtyczki → Dodaj wtyczkę** i wyszukaj **MHM Temzilo**.
2. Kliknij **Zainstaluj**, a następnie **Włącz**.

### Instalacja z pliku ZIP

Jeśli twoja witryna nie ma dostępu do katalogu (na przykład na serwerze z ograniczeniami), pobierz plik ZIP wtyczki z jej
[strony na WordPress.org](https://wordpress.org/plugins/mhm-temzilo/) i prześlij go:

1. Przejdź do **Wtyczki → Dodaj wtyczkę → Wyślij wtyczkę na serwer**, wybierz plik ZIP i kliknij **Zainstaluj**.
2. Kliknij **Włącz**.

## Co się dzieje po włączeniu

Zaraz po włączeniu Temzilo otwiera **kreator konfiguracji**. Przeprowadzi cię przez ustawienie usługi, godzin pracy,
produktu z rezerwacją oraz sprawdzenie strony zamówienia. Przejdź dalej do [kreatora konfiguracji](./setup-wizard.md).

Możesz też wybrać **Pomiń na razie, dokończę później**. Dopóki konfiguracja nie zostanie ukończona, lista kontrolna na stronie **Temzilo → Wizyty**
pokazuje, czego jeszcze brakuje, a kreator możesz w każdej chwili otworzyć ponownie z poziomu **Temzilo → Ustawienia**.

## Aktualizacje

Aktualizacje są dostarczane przez WordPress.org, tak jak w przypadku każdej innej wtyczki z katalogu. Gdy pojawi się nowa wersja, ekran **Wtyczki**
(oraz **Kokpit → Aktualizacje**) ją pokaże: kliknij **Zaktualizuj teraz**. Jeśli włączono automatyczne aktualizacje dla Temzilo, WordPress zrobi to
za ciebie.

Twoje wizyty, godziny pracy i ustawienia zostają zachowane. Aktualizacja nie otwiera ponownie kreatora konfiguracji.

Jeśli zainstalowano Temzilo z pliku ZIP, jest to nadal ta sama wtyczka i aktualizacje docierają w ten sam sposób.

:::note Przejście z wcześniejszej wersji
Wersje sprzed 1.2.0 były rozpowszechniane prywatnie pod inną nazwą. MHM Temzilo 1.2.0 instaluje się od nowa: nie odczytuje
danych tych wersji.
:::
