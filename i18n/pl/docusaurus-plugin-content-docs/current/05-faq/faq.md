---
sidebar_position: 1
title: "Najczęściej zadawane pytania"
description: "Klasyczna strona zamówienia, ostrzeżenia o strefie czasowej, metody płatności, pojemność, tymczasowe blokady, e-maile i odinstalowanie."
---

# Najczęściej zadawane pytania

## Wybór terminu nie pojawia się na stronie zamówienia {#picker-missing}

Sprawdź dwie rzeczy:

1. **Strona zamówienia używa bloku Zamówienie.** Klasyczna strona zamówienia (shortcode `[woocommerce_checkout]`) nie pozwala sprzedawać usług
   z rezerwacją; Temzilo wyświetla ostrzeżenie w panelu WordPressa, gdy jest używana. Otwórz stronę zamówienia w edytorze, zaznacz blok
   Klasyczne zamówienie i wybierz **Przekształć w bloki**.
2. **Produkt w koszyku jest produktem z rezerwacją:** na jego karcie Temzilo zaznaczono **Produkt z rezerwacją**.

## Klient nie widzi żadnych wolnych terminów {#no-free-times}

Wybór terminu pokazuje tylko terminy, które mieszczą się w twoich godzinach pracy, nie są zamknięte w danym dniu, nie są już w pełni zarezerwowane i mieszczą się w
oknie rezerwacji: od **Najwcześniejsza rezerwacja** (domyślnie 24 godziny naprzód) do **Najpóźniejsza rezerwacja** (domyślnie 14 dni naprzód). Długi czas trwania
produktu wymaga też przedziału wystarczająco długiego, aby się w nim zmieścił. Sprawdź **Temzilo → Godziny pracy** oraz kartę Temzilo produktu.

## Czy kilku klientów może zarezerwować ten sam termin? {#capacity}

Tak. Domyślnie jeden termin rezerwuje jeden klient, ale możesz zezwolić na maksymalnie 50: ustaw **Pojemność (miejsca na termin)** na karcie
Temzilo produktu. Klienci widzą wtedy, ile miejsc zostało, a lista wizyt pokazuje zarezerwowane i wszystkie miejsca. Zobacz
[Pojemność](../02-configuration/bookable-product.md#capacity).

## Kreator informuje, że należy sprawdzić strefę czasową {#time-zone}

Twoja witryna używa stałego przesunięcia względem UTC (na przykład UTC+3) zamiast miasta. Stałe przesunięcie nie uwzględnia zmian czasu letniego.
Wybierz swoje miasto w **Ustawienia → Ogólne → Strefa czasowa**.

## Kreator informuje, że nie włączono żadnej metody płatności {#no-payment-method}

Bez niej klienci nie mogą zapłacić. Włącz co najmniej jedną metodę płatności w **WooCommerce → Ustawienia → Płatności**. Przelew bankowy, płatności
kartą i płatność na miejscu działają z Temzilo.

## Czym różni się status „tymczasowo zablokowana” od „potwierdzona”? {#held-vs-confirmed}

**Tymczasowo zablokowana** oznacza, że klient złożył zamówienie i właśnie płaci: nikt inny nie może zająć tego terminu (lub, przy pojemności większej niż jeden,
jego miejsca), ale wizyta nie jest jeszcze zarezerwowana. Gdy płatność wpłynie, wizyta otrzymuje status **Potwierdzona**. Jeśli płatność nie wpłynie w czasie tymczasowej blokady, termin znów staje się dostępny. Zobacz
[Co widzą twoi klienci](../03-daily-use/customer-checkout.md#while-paying).

## Klient twierdzi, że nie może zarezerwować: „zbyt wiele rezerwacji oczekuje na płatność” {#too-many-holds}

Aby jeden odwiedzający nie blokował wielu terminów bez płacenia, Temzilo ogranicza liczbę nieopłaconych rezerwacji, które mogą jednocześnie oczekiwać. Klient
powinien opłacić swoje wcześniejsze nieopłacone zamówienia lub spróbować ponownie po wygaśnięciu tych tymczasowych blokad.

## Klienci nie otrzymują e-maili {#emails}

E-maile Temzilo są e-mailami WooCommerce. Sprawdź, czy każdy z nich jest włączony w **WooCommerce → Ustawienia → Emaile** i czy twoja witryna
w ogóle może wysyłać e-maile (czy docierają e-maile WooCommerce dotyczące zamówień). Wielu dostawców hostingu wymaga wtyczki SMTP, aby e-maile były niezawodnie dostarczane.

## Co się stanie z moimi danymi, jeśli usunę wtyczkę? {#uninstall}

Domyślnie są one **zachowywane**: wizyty, godziny pracy i ustawienia pozostają w bazie danych i odnajdziesz je, jeśli zainstalujesz
Temzilo ponownie. Aby usunąć wszystko podczas usuwania wtyczki, najpierw zaznacz **Usuń wszystkie dane Temzilo podczas usuwania wtyczki** na stronie
**Temzilo → Ustawienia**. Zamówienia WooCommerce nigdy nie są usuwane.

## Gdzie mogę poprosić o pomoc? {#help}

Na [forum wsparcia MHM Temzilo](https://wordpress.org/support/plugin/mhm-temzilo/) w serwisie WordPress.org. Zobacz
[Uzyskiwanie pomocy](../04-support/support.md), aby dowiedzieć się, jakie informacje podać.
