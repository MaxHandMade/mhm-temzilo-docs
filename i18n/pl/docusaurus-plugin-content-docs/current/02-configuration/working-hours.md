---
sidebar_position: 1
title: "Godziny pracy i zasady rezerwacji"
description: "Tygodniowe godziny, dni zamknięte i dodatkowe godziny oraz zasady decydujące o tym, które terminy klienci mogą zarezerwować."
---

# Godziny pracy i zasady rezerwacji

Wszystko, co opisano na tej stronie, znajduje się w **Temzilo → Godziny pracy**. Zmiany obowiązują dla nowych rezerwacji od razu po kliknięciu **Zapisz
zmiany**; istniejące wizyty nie są przenoszone.

Jeden wyjątek: pojedyncza usługa może mieć własne godziny. Ustawiasz je przy produkcie, zobacz [Usługi z własnymi godzinami](#service-hours).

![Temzilo → Godziny pracy](/img/docs/admin/working-hours-en.webp)

## Harmonogram tygodniowy

Zaznacz dni, w które pracujesz, i ustaw godziny. Dzień może mieć **więcej niż jeden przedział** — kliknij **+ przedział**, aby go dodać. Odstęp
między dwoma przedziałami to przerwa (na przykład przerwa obiadowa: 09:00–12:00 i 13:00–18:00). Niezaznaczone dni są zamknięte.

Klienci mogą wybierać tylko terminy, które w całości mieszczą się w przedziale.

To są **ogólne godziny pracy**. Każda usługa ich przestrzega, dopóki nie nadasz jej własnych.

## Dni zamknięte i dodatkowe godziny

Użyj opcji **Dodaj czas zamknięcia lub dodatkowego otwarcia** dla jednej daty:

- **Zamknięte** — święto, dzień wolny albo tylko kilka godzin.
- **Dodatkowy czas otwarcia** — otwarte w dniu lub w godzinach, w których zwykle nie pracujesz.

Każdy wpis może zawierać krótką notatkę dla ciebie. Wpisy są wyświetlane na liście z odnośnikiem **Usuń**.

Dni zamknięte obowiązują wszystkie usługi. Dodatkowy czas otwarcia nie dotyczy usług z własnymi godzinami.

## Usługi z własnymi godzinami {#service-hours}

Niektóre usługi odbywają się tylko w wybrane dni lub o wybranych porach. Takiej usłudze możesz nadać własne godziny tygodniowe:

1. Otwórz produkt i przejdź do **Dane produktu → Temzilo**.
2. W sekcji **Godziny pracy** wybierz **Własne godziny dla tej usługi**. Na początku są kopią twoich godzin ogólnych. Jeśli godziny ogólne są puste, na początek ustawione są dni od poniedziałku do piątku, 09:00–17:00.
3. Zmień dni i godziny. Co najmniej jeden dzień musi być otwarty.
4. Zapisz produkt.

Przy ustawieniu **Ogólne godziny pracy** (domyślnym) usługa nadal trzyma się tej strony.

Dla usługi z własnymi godzinami:

- Jej godziny **zastępują** harmonogram tygodniowy. Zmiana harmonogramu tygodniowego jej nie dotyczy.
- Dni zamknięte nadal obowiązują. Dodatkowy czas otwarcia nie.
- Poniższe zasady rezerwacji pozostają takie same.

Wszystkie warianty produktu z wariantami mają te same godziny. Dwóch różnych usług nie można zarezerwować na tę samą chwilę, także gdy każda ma własne godziny.

Gdy co najmniej jedna usługa ma własne godziny, **Temzilo → Godziny pracy** pokazuje listę **Usługi z własnymi godzinami** wraz z dniami otwarcia każdej z nich. Kliknij nazwę, aby otworzyć kartę Temzilo tego produktu.

**Zarezerwowane wizyty poza nowymi godzinami.** Jeśli zapiszesz nowe godziny usługi i część jej zarezerwowanych wizyt już się w nich nie mieści, ostrzeżenie na stronie produktu poda, ile ich jest, i pokaże pierwsze terminy. Nic nie zostaje anulowane. Kliknij **Otwórz wizyty** i zdecyduj, co zrobić z każdą z nich.

Aby wrócić, wybierz **Ogólne godziny pracy** na karcie Temzilo i zapisz produkt.

## Zasady rezerwacji

| Zasada | Domyślnie | Działanie |
|---|---|---|
| Długość wizyty | 30 minut | Domyślna długość jednej wizyty. Produkt może mieć własną długość ustawioną na swojej karcie Temzilo. Wielokrotność 15 minut, maksymalnie 480 (8 godzin). |
| Najwcześniejsza rezerwacja | 24 godziny wcześniej | Jak szybko klient może zarezerwować. Przy wartości 24 klient nie może zarezerwować terminu rozpoczynającego się w ciągu najbliższych 24 godzin. |
| Najpóźniejsza rezerwacja | 14 dni naprzód | Jak daleko naprzód klienci mogą rezerwować (od 1 do 62 dni). |
| Przerwa między wizytami | 0 minut | Wolny czas zachowywany po każdej wizycie. Przy kolejnych godzinach w jednym zamówieniu tylko raz, po ostatniej. |
| Czas na płatność przelewem bankowym | 24 godziny | Przez tyle czasu termin jest objęty tymczasową blokadą dla zamówienia opłacanego przelewem bankowym. Po jego upływie zamówienie zostaje anulowane, a termin ponownie staje się dostępny. |
| Czas blokady dla płatności kartą | 45 minut | Przez tyle czasu termin jest objęty tymczasową blokadą, gdy trwa płatność kartą (co najmniej 15). Jeśli płatność nie wpłynie, termin ponownie staje się dostępny; samo zamówienie nie zostaje anulowane. W przypadku PayTR Temzilo automatycznie używa dłuższej z dwóch wartości: tej lub własnego limitu czasu PayTR + 15 minut; w przypadku innych operatorów płatności kartą ustaw ją samodzielnie na dłuższą niż limit czasu operatora. |
| E-mail z przypomnieniem | Włączone, 24 godziny przed | Wysyła klientowi przypomnienie przed wizytą. Nowe ustawienie dotyczy także wizyt, które są już zarezerwowane. |

Produkty mogą nadpisać ustawienia **Najwcześniejsza rezerwacja** i **Najpóźniejsza rezerwacja** na własnej karcie Temzilo — zobacz
[Produkt z rezerwacją](./bookable-product.md).

## Strefa czasowa

Temzilo wyświetla i rezerwuje wszystkie terminy w strefie czasowej twojej witryny, ustawionej w **Ustawienia → Ogólne**. Wybierz **miasto** (na przykład
Europe/Istanbul) zamiast stałego przesunięcia, takiego jak UTC+3: miasto uwzględnia zmiany czasu letniego, a stałe przesunięcie nie. Kreator
konfiguracji (krok 4) ostrzega cię, gdy używane jest stałe przesunięcie.

Temzilo samo zwalnia wygasłe tymczasowe blokady; nie musisz niczego w tym celu konfigurować.
