---
sidebar_position: 4
title: "Zmiany klienta"
description: "Pozwól klientom zmienić godzinę potwierdzonej wizyty lub ją anulować na stronie zamówienia, a gościom – jednorazowym linkiem z e-maila."
---

# Zmiany klienta

Domyślnie klient, który potrzebuje innej godziny, musi się z Tobą skontaktować. Gdy **zmiany klienta** są włączone, klient może sam **zmienić godzinę** potwierdzonej wizyty
albo ją **anulować** – na stronie swojego zamówienia i w ramach reguł, które ustawisz. Za każdym razem dostajesz e-mail.

Funkcja jest **domyślnie wyłączona**, więc po aktualizacji z wcześniejszej wersji nic się nie zmienia, dopóki jej nie włączysz.

## Włączanie

Otwórz **Temzilo → Ustawienia**. W karcie **Zmiany klienta**:

| Ustawienie | Domyślnie | Co robi |
|---|---|---|
| **Pozwól klientom zmieniać lub anulować wizytę online** | Wyłączone | Główny przełącznik. |
| **Zezwól na anulowanie online** | Włączone | Odznacz, jeśli klienci mogą tylko przesuwać wizytę. |
| **Anulowanie do** | 24 godziny przed wizytą | Po tym momencie klient nie może już anulować online. |
| **Zmiana terminu do** | 24 godziny przed wizytą | Po tym momencie klient nie może już przesunąć wizyty online. |
| **Zmiany na wizytę** | 1 | Ile razy klient może przesunąć jedną wizytę. Przy **0** klienci mogą tylko anulować. |

Godziny to liczba całkowita od 0 do 720. Klient, który wykorzystał zmiany lub przekroczył granicę, widzi *Zmiany online nie są już możliwe. Skontaktuj się ze sklepem.*

### Inne reguły dla jednej usługi

Na karcie **Temzilo** produktu sekcja **Zmiany klienta** zawiera **Zmiany online**: użyj ustawienia ogólnego, **Dozwolone dla tej usługi** lub
**Niedozwolone dla tej usługi**, a także **Anulowanie do (godziny)** i **Zmiana terminu do (godziny)** dla tej usługi. Puste pola używają ustawienia ogólnego. Wybór na produkcie
wygrywa w obu kierunkach: możesz dopuścić zmiany dla jednej usługi, gdy reszta pozostaje wyłączona, albo odwrotnie.

## Co widzi klient

Zmienić można tylko **potwierdzoną** wizytę z zamówienia, które nie jest anulowane, zwrócone ani nieudane. Na stronie zamówienia, także w widoku zamówienia otwieranym z **Moje konto → Zamówienia**, jej karta mówi
*Tę wizytę możesz zmienić lub anulować do …* wraz z terminem i oferuje **Zmień termin** oraz **Anuluj wizytę**.

- **Zmień termin** otwiera pasek dni i wolne godziny, tak jak przy składaniu zamówienia. Nowa godzina jest najpierw blokowana, a stara zwalniana później, więc klient nigdy nie zostaje
  bez godziny. Godzina zajęta w międzyczasie jest odrzucana i klient wybiera ponownie. Gdy zamówienie ma kilka godzin, każda wizyta jest przesuwana osobno.
  Wybór otwiera się na pierwszym dniu dostępnym do rezerwacji (godziny pracy i minimalne wyprzedzenie), a nie na dzisiejszym.
- **Anuluj wizytę** prosi o potwierdzenie, które pokazuje termin, Twoją politykę anulowania i zmian oraz uwagę, że **anulowanie nie zwraca płatności automatycznie**. Godzina znów jest wolna dla innych klientów.

E-maile o wizycie mówią *Zobacz lub zmień swoją rezerwację* zamiast *Zobacz swoją rezerwację*, dopóki klient może ją jeszcze zmienić.

### Zalogowani i goście

| | Jak zmieniają wizytę |
|---|---|
| **Zalogowany klient** | Używa przycisków na stronie zamówienia w swoim koncie. Nic więcej nie jest potrzebne. |
| **Gość** (zamówił bez konta) | Naciska **Wyślij mi link** na stronie zamówienia. Wysyłamy link na **rozliczeniowy adres e-mail zamówienia**; działa **jeden raz** i przez **30 minut**. Link otwiera stronę zamówienia z przyciskami. |

Dodatkowy krok dla gości jest celowy: adres strony zamówienia może zostać w historii przeglądarki lub w przesłanym dalej e-mailu, więc gość dowodzi, że *teraz* może odczytać skrzynkę zamówienia.
Jeśli link wygasł, strona to mówi, a gość może poprosić o nowy. Jeden link otwiera wszystkie wizyty tego zamówienia.

:::note
Sam WooCommerce prosi gościa o potwierdzenie rozliczeniowego adresu e-mail, zanim pokaże zamówienie starsze niż 10 minut. Przycisk **Wyślij mi link** pojawia się zawsze, gdy WooCommerce pokazuje stronę zamówienia:
zaraz po złożeniu zamówienia albo gdy gość potwierdzi adres we własnym formularzu WooCommerce. Temzilo nie osłabia tej kontroli.
:::

### Jeśli e-mail „Link do zarządzania wizytą” jest wyłączony

Link wysyła e-mail WooCommerce o nazwie **Link do zarządzania wizytą** (**WooCommerce → Ustawienia → Emaile**). Jeśli go wyłączysz, **goście nie mogą zmieniać ani anulować online**:
na ich karcie pojawia się zamiast tego *Skontaktuj się ze sklepem*, a karta Zmiany klienta w Temzilo → Ustawienia pokazuje ostrzeżenie. Zalogowani klienci nie są dotknięci. Zostaw e-mail włączony,
jeśli chcesz, by goście korzystali ze zmian klienta.

## Termin graniczny a najwcześniejsza rezerwacja

Przy przesuwaniu wizyty obowiązują dwie reguły, które chronią różne rzeczy:

- **Zmiana terminu do** decyduje, *czy* klient może jeszcze przesunąć wizytę.
- **Najwcześniejsza rezerwacja** (Temzilo → Godziny pracy, domyślnie 24 godziny) decyduje, *jakie nowe godziny* są oferowane. Nowa godzina podlega tej samej regule co nowa rezerwacja.

Na przykład przy oknie zmian 48 godzin i najwcześniejszej rezerwacji 24 godziny klient na 50 godzin przed wizytą może ją jeszcze przesunąć, ale nowa godzina musi zaczynać się
co najmniej za 24 godziny od teraz. Klient na 47 godzin przed wizytą nie może jej już w ogóle przesunąć.

## Anulowanie nie rusza zamówienia {#cancelling-does-not-touch-the-order}

Anulowanie przez klienta zwalnia godzinę i nic więcej. **Zamówienie WooCommerce pozostaje bez zmian i nic nie jest zwracane automatycznie.** Klient jest informowany w potwierdzeniu i w e-mailu o anulowaniu,
by w sprawie zwrotu skontaktował się ze sklepem.

Dostajesz e-mail (**Klient zmienił wizytę**) ze starą i nową godziną lub z anulowaniem, a do zamówienia dodawana jest notatka. Jeśli zamówienie było opłacone, zwróć je sam w WooCommerce,
kiedy zechcesz; pełny zwrot zamyka też wizytę (zobacz [Kupony, podatki i faktury](./coupons-taxes-invoices.md#refunds)). W **Temzilo → Wizyty** historia wizyty mówi
*przez klienta*, a liczba wykorzystanych zmian obejmuje przesunięcia klienta.

## Jeśli Twoja strona działa za serwerem proxy

Aby zapobiec zgadywaniu i nadużyciom, Temzilo ogranicza nieudane próby otwarcia wizyty z błędnym kluczem lub logowaniem (20 na 10 minut dla jednego adresu odwiedzającego), żądania linków (3 na zamówienie na godzinę i 10 na godzinę dla jednego adresu odwiedzającego) oraz ładowanie wolnych godzin przy zmianie terminu (60 na minutę dla jednego adresu odwiedzającego). Temzilo odczytuje adres odwiedzającego z serwera i nie ufa przekazywanym nagłówkom.

Na stronie za odwrotnym proxy lub CDN, które nie przekazuje serwerowi prawdziwego adresu, wszyscy odwiedzający mogą wyglądać jak jeden adres. Wtedy seria żądań od kogokolwiek może na jakiś czas wyczerpać te limity dla wszystkich: kolejne nieudane próby, żądania linków i sprawdzanie godzin są odrzucane, aż okno minie. Jeśli to zauważysz, poproś hosting o przekazywanie prawdziwego adresu odwiedzającego do WordPressa.
