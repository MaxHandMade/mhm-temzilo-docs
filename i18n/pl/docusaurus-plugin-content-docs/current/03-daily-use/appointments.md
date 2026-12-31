---
sidebar_position: 2
title: "Zarządzanie wizytami"
description: "Lista wizyt, szczegóły wizyty, ręczne dodawanie wizyt, zmiana terminu, anulowanie i eksport."
---

# Zarządzanie wizytami

## Lista wizyt

Ekran **Temzilo → Wizyty** otwiera się z czterema licznikami — **Dzisiaj**, **Ten tydzień**, **Oczekuje na przelew** i **Płatność na miejscu** — oraz
listą podzieloną na cztery karty: **Dzisiaj**, **Nadchodzące**, **Minione** i **Anulowana**.

![Temzilo → Wizyty](/img/docs/admin/appointments-en.webp)

Każdy wiersz pokazuje datę i godzinę, klienta i jego telefon, usługę, status wizyty, status płatności oraz zamówienie.
Z poziomu wiersza możesz **Otwórz** wizytę, **Zmień termin** lub **Anuluj**. Wszystkie godziny są podane w strefie czasowej twojej witryny (wyświetlanej pod
listą).

### Zarezerwowane miejsca {#seats}

W przypadku produktów o [pojemności](../02-configuration/bookable-product.md#capacity) większej niż jedno miejsce lista pokazuje
kolumnę **Zarezerwowane**: liczbę zarezerwowanych i wszystkich miejsc w danym terminie, na przykład **1 / 3**. Kolumna pojawia się, gdy tylko któraś z wyświetlanych
wizyt należy do terminu z więcej niż jednym miejscem; jeśli wszędzie pojemność wynosi jeden, lista wygląda jak powyżej. Każdy klient, który rezerwuje miejsce,
ma własny wiersz wizyty.

![Kolumna Zarezerwowane na liście wizyt](/img/docs/admin/appointments-capacity-en.webp)

### Statusy

- **Tymczasowo zablokowana** — klient dokonuje płatności; termin (lub jego miejsce) jest dla niego zarezerwowany.
- **Potwierdzona** — zarezerwowana.
- **Zakończona** / **Nie stawił się** — oznaczasz je samodzielnie po wizycie.
- **Anulowana**.
- **Wygasła** — płatność nie wpłynęła w czasie tymczasowej blokady; termin został ponownie zwolniony.
- **Konflikt** — spóźniona płatność wpłynęła, ale termin był już zajęty (zobacz [poniżej](#conflicts)).

## Szczegóły wizyty

Kliknij **Otwórz**, aby zobaczyć klienta, usługę, lokalizację, zamówienie, liczbę wykorzystanych zmian oraz pełną **Historia**
wizyty.

![Szczegóły wizyty](/img/docs/admin/appointment-detail-en.webp)

Z tego miejsca możesz:

- **Zmień termin** — wybrać nowy dzień i godzinę. Najpierw blokowany jest nowy termin, a dopiero potem zwalniany stary, więc nikt nie może go zająć
  w międzyczasie. Zaznacz **Wyślij klientowi email z nowym terminem**, aby wysłać email *Zmieniono termin rezerwacji*, oraz **Licz to jako zmianę**,
  jeśli to klient o nią poprosił: zużywa to jedną z jego zmian online.
- **Oznacz jako zakończoną** lub **Oznacz „nie stawił się”** po wizycie.
- **Anuluj wizytę…** — termin zostaje ponownie zwolniony (wizyta ze statusem *Konflikt* nigdy nie blokowała terminu, więc nic nie zostaje zwolnione).
- W przypadku zamówienia opłacanego przelewem bankowym, które oczekuje na płatność, **wydłużyć czas na płatność**.
- **Odpowiedzi klienta** na Twoje [pytania do rezerwacji](../02-configuration/booking-questions.md), jeśli usługa je ma.

Gdy klient przesunie lub anuluje własną wizytę (zobacz [Zmiany klienta](../02-configuration/customer-changes.md)), historia mówi *przez klienta* i dostajesz e-mail. Anulowanie przez klienta nie zmienia zamówienia WooCommerce.

Po anulowaniu notatka zamówienia mówi, co z płatnością: klient zapłacił, miał zapłacić na miejscu albo nic nie zapłacił. Jeśli anulował klient, to samo jest w e-mailu do sklepu. Przy opłaconej wizycie podają też jej udział w zamówieniu (po rabatach, z podatkiem), jeśli da się go obliczyć, a strona wizyty pokazuje ten tekst z linkiem **Otwórz zamówienie**, dopóki nie dokonasz zwrotu. Temzilo nigdy nie przesyła pieniędzy: użyj przycisku zwrotu w zamówieniu WooCommerce. Zwrot całego zamówienia anuluje wszystkie jego wizyty.

## Ręczne dodawanie wizyty

W przypadku rezerwacji telefonicznych lub osobistych kliknij **+ Dodaj wizytę**, wybierz usługę i wolny termin, a następnie wpisz imię i nazwisko klienta
(wymagane), telefon i email.
Wizyta zostaje utworzona bez zamówienia WooCommerce i oznaczona jako **Ręcznie**.

## Eksport

**Eksport do pliku CSV** pobiera listę. Plik otwiera się poprawnie w Excelu z tureckimi ustawieniami regionalnymi (UTF-8, separator `;`), a komórki są
zabezpieczone przed formułami arkusza kalkulacyjnego.

Odpowiedzi na pytania do rezerwacji znajdują się w pliku CSV, w kolumnie **Odpowiedzi**.

## Import z pliku CSV {#import}

Przechodzisz z innego programu do rezerwacji albo z arkusza? Obok przycisku **Eksport do pliku CSV** kliknij **Import z pliku CSV** i przenieś nadchodzące wizyty w trzech krokach.

1. **Plik i kolumny.** Wybierz plik CSV (najwyżej 2 MB i 2000 wierszy, nazwy kolumn w pierwszym wierszu). Plik Excela zapisz najpierw jako CSV. Plik musi zawierać datę, godzinę rozpoczęcia, usługę oraz imię i nazwisko klienta; telefon, email, godzina zakończenia i status są opcjonalne. Sprawdź, co zawiera każda kolumna, której z Twoich usług odpowiada każda nazwa w pliku i co zrobić ze statusami, których Temzilo nie zna.
2. **Sprawdzenie.** Nic nie jest jeszcze dodawane. Widzisz, ile wierszy zostanie dodanych, a przy pozostałych powód: poza godzinami pracy, zajęty termin, nieczytelna data i tak dalej.
3. **Wynik.** Pobierz niedodane wiersze, popraw potrzebne i zaimportuj ten plik. Wizyty, które są już w kalendarzu, nie zostaną dodane drugi raz.

Warto wiedzieć:

- Dodawane są tylko przyszłe wizyty; przeszłe są pomijane.
- Emaile z potwierdzeniem nie są wysyłane. Pole wyboru w drugim kroku decyduje, czy klienci dostaną przypomnienie i emaile o późniejszych zmianach.
- Klienci trafiają do Temzilo tylko ze swoją wizytą: nie powstają konta ani lista klientów.
- Plik jest odczytywany w Twojej przeglądarce i nie jest przechowywany na serwerze.

**Cofnij import** usuwa dodane wizyty i zwalnia ich terminy. Wizyty zmienione od tego czasu lub już rozpoczęte pozostają. Ostatni import może cofnąć przez 30 dni osoba, która go wykonała.

## Spóźnione płatności i konflikty {#conflicts}

Czasami płatność wpływa po wygaśnięciu tymczasowej blokady. Jeśli termin jest nadal wolny, Temzilo ponownie go rezerwuje. Jeśli w międzyczasie zajął
go ktoś inny, wizyta zostaje oznaczona jako konflikt, a sklep otrzymuje email **Konflikt rezerwacji**: zwróć środki za zamówienie lub ustaw
ręcznie nowy termin.

Tak samo dzieje się, gdy w całości zwrócone zamówienie staje się ponownie aktywne: jego termin nie jest rezerwowany ponownie automatycznie. Jeśli klient zapłacił ponownie, ustaw termin; w przeciwnym razie anuluj wizytę. Po częściowym zwrocie Temzilo pyta Cię tylko wtedy, gdy nie wiadomo, które terminy zachowuje klient.
