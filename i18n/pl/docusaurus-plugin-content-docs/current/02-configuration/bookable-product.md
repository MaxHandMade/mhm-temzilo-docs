---
sidebar_position: 2
title: "Produkt z rezerwacją"
description: "Zmień produkt WooCommerce w produkt z rezerwacją i ustaw jego długość, liczbę terminów w zamówieniu, pojemność, cennik, godziny pracy oraz okno rezerwacji."
---

# Produkt z rezerwacją

Każdy **prosty** produkt WooCommerce lub produkt **z wariantami** może być sprzedawany jako wizyty. Kreator konfiguracji tworzy lub przygotowuje go za ciebie;
aby dodać kolejne produkty lub dopracować ustawienia jednego z nich, otwórz produkt i przejdź do **Dane produktu → Temzilo**.

![Zakładka Temzilo w Danych produktu](/img/docs/admin/product-tab-en.webp)

## Pola

| Pole | Do czego służy |
|---|---|
| **Produkt z rezerwacją** | Włącza rezerwację dla tego produktu. Gdy produkt jest w koszyku, na stronie zamówienia pojawia się wybór terminu. |
| **Długość terminu (w minutach)** | Jak długo trwa jedna wizyta. Wielokrotność 15, od 15 do 480 (8 godzin). |
| **Minimalna liczba terminów** / **Maksymalna liczba terminów** | Ile terminów klient może zarezerwować w jednym zamówieniu, od 1 do 10 (minimum ≤ maksimum). Dla sesji trwających 2–3 godziny ustaw maksimum na 3 i użyj cennika *Za termin*. |
| **Pojemność (miejsca na termin)** | Ilu klientów może zarezerwować ten sam termin, od 1 do 50. Puste pole oznacza 1. Zobacz [Pojemność](#capacity). |
| **Cennik** | **Za termin** — cena produktu dotyczy jednego terminu; ilość w koszyku odpowiada liczbie wybranych terminów. **Stała (jeden termin)** — jedna cena za jedną wizytę. |
| **Lokalizacja** | Opcjonalne. Wyświetlana razem z wizytą (na przykład adres lub „Online”). |
| **Najwcześniejsza rezerwacja (godziny naprzód)** | Opcjonalne. Pozostaw puste, aby użyć ogólnej reguły z Temzilo → Godziny pracy. |
| **Najpóźniejsza rezerwacja (dni naprzód)** | Opcjonalne, od 1 do 62. Pozostaw puste, aby użyć ogólnej reguły. |
| **Zasady anulowania i zmian** | Opcjonalne. Pozostaw puste, aby użyć ogólnych zasad z Temzilo → Ustawienia. |
| **Godziny pracy** | **Ogólne godziny pracy** (domyślnie) lub **Własne godziny dla tej usługi**. Zobacz [Usługi z własnymi godzinami](./working-hours.md#service-hours). |
| **Zmiany klienta** | Opcjonalne. Zezwól na zmiany online dla tej usługi lub je zakaż i ustaw własne graniczne godziny. Zobacz [Zmiany klienta](./customer-changes.md). |
| **Pytania do klienta** | Opcjonalne. Do 10 krótkich pytań przy składaniu zamówienia. Zobacz [Pytania do rezerwacji](./booking-questions.md). |

Jeśli wartość jest nieprawidłowa (na przykład długość 50 lub 600 minut), WooCommerce wyświetla błąd na górze strony produktu — dla
długości: *Temzilo: długość terminu musi być wielokrotnością 15 minut (od 15 do 480).* — i żadne z pól Temzilo nie zostaje zapisane, więc
produkt zachowuje poprzednie ustawienia.

## Pojemność {#capacity}

Domyślnie termin należy do jednego klienta: gdy zostanie zarezerwowany, nikt inny nie może go wybrać. W przypadku lekcji grupowej, zajęć lub
warsztatów ustaw **Pojemność (miejsca na termin)** na liczbę klientów, którzy mogą zarezerwować ten sam termin — maksymalnie 50.

![Pole pojemności w zakładce Temzilo ustawione na 3](/img/docs/admin/product-capacity-en.webp)

Gdy jest więcej niż jedno miejsce:

- wybór terminu na stronie zamówienia pokazuje pod każdym terminem, ile miejsc pozostało (na przykład **Pozostały 2 miejsca**). Termin, którego wszystkie miejsca
  są zajęte, nie jest już oferowany. Zobacz [Co widzą twoi klienci](../03-daily-use/customer-checkout.md#seats).
- **Temzilo → Wizyty** wyświetla kolumnę **Zarezerwowane** z liczbą zarezerwowanych i wszystkich miejsc w każdym terminie (na przykład **1 / 3**). Zobacz
  [Zarządzanie wizytami](../03-daily-use/appointments.md#seats).

**Późniejsza zmiana pojemności:**

- **Zmniejszenie jej nigdy nie anuluje istniejących rezerwacji.** Jeśli nadchodzący termin ma już więcej rezerwacji niż nowa pojemność, po zapisaniu
  zobaczysz ostrzeżenie na stronie produktu: istniejące rezerwacje zostają zachowane, a ten termin nie przyjmuje nowych rezerwacji, dopóki nie zwolnią się
  miejsca.
- **Zwiększenie jej dotyczy terminów, które nie mają jeszcze rezerwacji.** Termin, który ma już rezerwacje, zachowuje liczbę miejsc, z jaką został
  zarezerwowany.

Pojemność spoza zakresu od 1 do 50 (lub niebędąca liczbą całkowitą) nie zostaje zapisana: WooCommerce wyświetla *Temzilo: pojemność musi być liczbą całkowitą
od 1 do 50.* i żadne z pól Temzilo nie zostaje zapisane.

## Cena

Cena to zwykła cena produktu w WooCommerce. Przy cenniku **Za termin** jest to cena jednego terminu: klient, który rezerwuje
trzy terminy, płaci trzykrotność ceny. Dozwolona jest cena 0 (na przykład bezpłatna pierwsza konsultacja).

## Wszystkie produkty z rezerwacją w jednym miejscu

**Temzilo → Ustawienia → Produkty z rezerwacją** wyświetla listę wszystkich produktów z rezerwacją wraz z ich długością, liczbą godzin w zamówieniu i cennikiem oraz linki
do zakładki Temzilo każdego produktu.
