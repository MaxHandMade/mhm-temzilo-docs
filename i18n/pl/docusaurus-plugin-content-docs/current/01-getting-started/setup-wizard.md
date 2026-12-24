---
sidebar_position: 2
title: "Kreator konfiguracji"
description: "Pięć kroków kreatora konfiguracji Temzilo i to, co zapisuje każdy z nich."
---

# Kreator konfiguracji

Kreator otwiera się zaraz po włączeniu Temzilo. Zajmuje około trzech minut, a każdą odpowiedź możesz później zmienić. W każdej
chwili możesz go opuścić, klikając **Dokończ później**; postęp jest zapisywany po każdym kroku.

![Ekran powitalny kreatora](/img/docs/wizard/step-0-en.webp)

## Krok 1 — Usługa {#step-1}

Wybierz, co sprzedajesz: **Doradztwo**, **Lekcja / szkolenie**, **Wizyta / sesja** lub **Inna usługa**. Na podstawie tego wyboru Temzilo
podpowiada długości i sformułowania. Następnie wybierz, ile trwa jedna wizyta: 30, 45, 60, 90 lub 120 minut albo **Inne…**, aby podać dowolną wielokrotność
15 minut od 15 do 480 (8 godzin).

Wybrana tutaj długość to jedna „godzina”, którą rezerwuje klient. Klienci, którzy chcą dłuższych sesji, mogą zarezerwować kilka z rzędu — na to
pozwalasz w kroku 3.

![Krok 1: rodzaj usługi i długość wizyty](/img/docs/wizard/step-1-en.webp)

## Krok 2 — Godziny pracy {#step-2}

Zacznij od gotowego wzoru — **Dni robocze 9–18**, **Wieczory 16–22, pon.–sob.**, **Codziennie 10–20** lub **Dni robocze z przerwą
obiadową** — a następnie dostosuj dni. Panel po prawej pokazuje, co klienci zobaczą podczas składania zamówienia i ile wizyt
zmieści się w ciągu dnia i tygodnia.

Aby przejść dalej, co najmniej jeden dzień musi być otwarty: sklep bez godzin otwarcia nie ma czego sprzedawać.

To są twoje ogólne godziny pracy. Później pojedyncza usługa może dostać [własne godziny](../02-configuration/working-hours.md#service-hours).

![Krok 2: godziny pracy z podglądem dla klienta](/img/docs/wizard/step-2-en.webp)

## Krok 3 — Produkt {#step-3}

Zdecyduj, co kupuje klient:

- **Utwórz nowy produkt** — wpisz nazwę i cenę jednej godziny. Temzilo utworzy opublikowany, wirtualny produkt WooCommerce.
- **Użyj istniejącego produktu** — wybierz jeden ze swoich produktów i ustaw cenę jednej godziny. Jeśli produkt jest szkicem lub jest prywatny,
  kreator poinformuje cię, że zostanie opublikowany.

Cena musi być prawidłową liczbą; dozwolone jest 0 (na przykład bezpłatna pierwsza konsultacja). W przeciwnym razie kreator wyświetli komunikat **Wpisz prawidłową
cenę.**

Jeśli wybrany produkt jest **już produktem z rezerwacją**, zachowuje własną długość, minimalną liczbę godzin (nigdy większą niż wybrane maksimum) i sposób ustalania ceny — ponowne uruchomienie kreatora
ich nie resetuje (tylko odpowiedź **Tak** poniżej zmienia produkt o stałej cenie na produkt z ceną za godzinę). Gdy jego długość różni się od podanej w kroku 1, w tym kroku pojawia się komunikat **Ten produkt zachowuje własną długość (… min). Zmień ją
na karcie Temzilo produktu.**, a podgląd dla klienta i podsumowanie w kroku 5 używają długości produktu.

Następnie odpowiedz na pytanie **Czy klient może zarezerwować więcej niż jedną godzinę naraz?**

- **Nie, jedną godzinę** — jedna wizyta na zamówienie, stała cena.
- **Tak** — cena jest mnożona przez liczbę godzin. Ustaw **Maksymalnie na zamówienie** (od 2 do 10); tabela poniżej pokazuje cenę dla
  każdej liczby godzin.

![Krok 3: produkt, cena i liczba godzin na zamówienie](/img/docs/wizard/step-3-en.webp)

## Krok 4 — Sprawdzenie zamówienia {#step-4}

Za każdym razem, gdy otwierasz ten krok, Temzilo sprawdza trzy rzeczy:

- **Strefa czasowa** — strefa czasowa oparta na mieście (na przykład Europe/Istanbul) jest w porządku. Stałe przesunięcie względem UTC (np. +03:00) jest oznaczone
  jako **Do sprawdzenia**, ponieważ nie uwzględnia zmian czasu letniego. Zmień je w **Ustawienia → Ogólne**.
- **Metoda płatności** — w WooCommerce powinna być włączona co najmniej jedna metoda płatności. Jeśli żadna nie jest włączona, w wierszu pojawi się komunikat **Włącz jedną w
  WooCommerce → Ustawienia → Płatności.**
- **Blok zamówienia** — strona zamówienia musi używać bloku Zamówienie. Jeśli go nie używa, przycisk **Przekształć stronę zamówienia
  w bloki** otwiera edytor strony: zaznacz blok Klasyczne zamówienie i wybierz **Przekształć w bloki**.

Każdy wiersz wymagający uwagi ma odnośnik **Jak to naprawić**, prowadzący do odpowiedniej odpowiedzi w [FAQ](../05-faq/faq.md) (otwiera się w nowej
karcie). Pozycje oznaczone jako **Do sprawdzenia** nie blokują dalszych kroków; możesz kontynuować lub wybrać **Zrobię to później**.

![Krok 4: sprawdzenie zamówienia](/img/docs/wizard/step-4-en.webp)

## Krok 5 — Gotowe {#step-5}

Podsumowanie usługi, godzin pracy, produktu i strony zamówienia. Przycisk **Zmień** przenosi cię z powrotem do danego kroku (w wierszu strony zamówienia
pojawia się tylko wtedy, gdy coś wymaga uwagi). Przed
pierwszym klientem użyj przycisku **Wypróbuj rezerwację** (otwiera stronę produktu w nowej karcie), aby samodzielnie zarezerwować testową wizytę: zobacz, jak termin
zostaje zajęty i jak przychodzą e-maile.

Na dole odnośnik **Przewodnik pierwszej konfiguracji** otwiera tę stronę w nowej karcie.

![Krok 5: podsumowanie](/img/docs/wizard/step-5-en.webp)

## Lista kontrolna konfiguracji

Dopóki trzy wymagane elementy — godziny pracy, strona zamówienia i produkt z rezerwacją — nie zostaną ukończone, strona **Temzilo → Wizyty**
wyświetla nad listą listę kontrolną. Znika ona sama po ukończeniu konfiguracji; możesz ją też ukryć.

Godziny pracy są uznawane za gotowe także wtedy, gdy godziny ogólne są puste, ale opublikowany produkt z rezerwacją ma własne godziny. Przy tej pozycji widnieje wtedy **Ustawione osobno dla usług**.

![Lista kontrolna konfiguracji na stronie Wizyty](/img/docs/checklist/checklist-en.webp)

## Ponowne uruchamianie kreatora

Przejdź do **Temzilo → Ustawienia** i kliknij **Otwórz kreator konfiguracji**. Kreator startuje z bieżącymi ustawieniami i zaznaczonym istniejącym
produktem z rezerwacją. Istniejący produkt z rezerwacją zachowuje własną długość, minimalną liczbę godzin i sposób ustalania ceny (zobacz
[krok 3](#step-3)).
