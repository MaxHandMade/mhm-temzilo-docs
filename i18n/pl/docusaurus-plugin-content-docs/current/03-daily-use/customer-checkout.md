---
sidebar_position: 1
title: "Co widzą Twoi klienci"
description: "Wybór terminu na stronie zamówienia WooCommerce, tymczasowe blokady podczas płatności, karta wizyty i e-maile."
---

# Co widzą Twoi klienci

Temzilo nie dodaje własnej strony rezerwacji: klient rezerwuje na **stronie zamówienia WooCommerce**, w tym samym kroku, w którym płaci.

## Wybór terminów przy składaniu zamówienia

Gdy w koszyku znajduje się produkt z rezerwacją, strona zamówienia wyświetla sekcję **Wybierz terminy** (lub **Wybierz termin**, gdy produkt pozwala
na jeden termin na zamówienie):

- **pasek dni** z liczbą wolnych terminów w każdym dniu — dni zamknięte są oznaczone;
- **wolne terminy** wybranego dnia;
- **Twój wybór** z ceną i przyciskiem usuwania każdego terminu.

Godziny są wyświetlane w formacie czasu Twojej witryny, ustawianym w **Ustawienia → Ogólne** (na przykład *2:00 pm* lub *14:00*).

![Wybór terminu na stronie zamówienia, jeszcze nic nie wybrano](/img/docs/checkout/picker-empty-en.webp)

Klienci mogą wybrać jeden lub więcej terminów, także w **różnych dniach**, do maksymalnej liczby określonej dla produktu. Przy cenie za termin ilość w koszyku
odpowiada liczbie wybranych terminów — klient nie zmienia ilości samodzielnie.

![Wybrane dwie godziny](/img/docs/checkout/picker-two-hours-en.webp)

Jeśli klient kliknie **Kupuję i płacę** bez wybrania terminu, wybór terminu wyświetli komunikat **Wybierz dzień i godzinę rezerwacji.**,
przewinie się do widoku i przejmie fokus.

![Komunikat, gdy nie wybrano terminu](/img/docs/checkout/picker-error-en.webp)

### Pozostałe miejsca {#seats}

Gdy produkt ma [pojemność](../02-configuration/bookable-product.md#capacity) większą niż jedno miejsce, przy każdym terminie widać, ile
miejsc jest jeszcze wolnych, na przykład **Pozostały 2 miejsca**. Termin, w którym wszystkie miejsca są zajęte, nie jest już oferowany. Przy domyślnej
pojemności równej jeden wybór terminu wygląda tak, jak opisano powyżej.

![Termin z 2 wolnymi miejscami obok terminów z 3 wolnymi miejscami](/img/docs/checkout/picker-seats-en.webp)

### Gdy termin zostanie w międzyczasie zajęty

Dwóch klientów może oglądać ten sam wolny termin (lub ostatnie wolne miejsce w terminie). Otrzymuje go ten, kto pierwszy złoży zamówienie;
drugi zobaczy, że jeden z jego terminów został właśnie zajęty, wolne terminy zostaną odświeżone, a **jego dane pozostaną wypełnione**, więc
wystarczy, że wybierze ponownie.

### Pytania

Jeśli usługa ma [pytania do rezerwacji](../02-configuration/booking-questions.md), pod wyborem godzin pojawia się sekcja o nazwie **Kilka pytań**.
Na wymagane pytania trzeba odpowiedzieć, zanim zamówienie będzie można złożyć.

## Podczas płatności klienta {#while-paying}

| Płatność | Co dzieje się z terminem |
|---|---|
| Karta (na przykład PayTR) | Tymczasowa blokada na czas okna płatności kartą (Temzilo → Godziny pracy, domyślnie 45 minut). Nieudana płatność nie znosi blokady, więc klient może ponowić próbę na stronie płatności zamówienia. Zamówienia opłacane kartą nigdy nie są anulowane automatycznie. |
| Przelew bankowy | Tymczasowa blokada do terminu na wykonanie przelewu (domyślnie 24 godziny). Jeśli pieniądze nie wpłyną, zamówienie zostaje anulowane, a termin znów staje się dostępny. |
| Płatność na miejscu, zamówienia bezpłatne | Potwierdzane od razu. |

Klient, który ma już kilka zamówień oczekujących na płatność, zostanie poproszony o ich dokończenie przed kolejnymi rezerwacjami.

## Po złożeniu zamówienia

Strona potwierdzenia zamówienia oraz **Moje konto → Zamówienia** wyświetlają **kartę wizyty** dla każdego zarezerwowanego terminu z datą, godziną,
strefą czasową, usługą i jej statusem (na przykład *Oczekuje na płatność, Twój termin jest tymczasowo zablokowany*). Przy potwierdzonych wizytach dostępny jest
**plik kalendarza (.ics)** oraz link **Kalendarz Google**.

![Karty wizyt na stronie potwierdzenia zamówienia](/img/docs/checkout/order-received-en.webp)

Jeśli zezwolisz na [zmiany klienta](../02-configuration/customer-changes.md), karta oferuje do terminu granicznego także **Zmień termin** i **Anuluj wizytę**; goście najpierw naciskają **Wyślij mi link**.

Klient otrzymuje też e-maile: potwierdzenie rezerwacji, przypomnienie przed wizytą, zmiana terminu i anulowanie rezerwacji — zobacz
[Ustawienia i e-maile](../02-configuration/settings.md#emails).
