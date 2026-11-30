---
sidebar_position: 1
title: "Czym jest MHM Temzilo?"
description: "Sprzedawaj wizyty na usługi we własnym sklepie WooCommerce. Klienci wybierają termin bezpośrednio na stronie zamówienia."
---

# Czym jest MHM Temzilo?

MHM Temzilo zamienia produkt WooCommerce w **usługę z rezerwacją**: konsultację, lekcję prywatną, sesję terapeutyczną, rozmowę
coachingową, zajęcia grupowe. Twój klient wybiera dzień i jeden lub więcej terminów **na stronie zamówienia WooCommerce** i
płaci za zamówienie w jednym kroku. Dopóki płatność nie zostanie zrealizowana, termin jest dla niego tymczasowo blokowany, więc żaden termin nie zostanie zarezerwowany przez więcej
klientów, niż pozwala produkt — domyślnie przez jednego, a nawet przez 50, jeśli ustawisz [pojemność](./02-configuration/bookable-product.md#capacity).

![Wybór terminu na stronie zamówienia WooCommerce z dwiema wybranymi godzinami](/img/docs/checkout/picker-two-hours-en.webp)

## Jak przebiega rezerwacja

1. **Klient dodaje Twoją usługę do koszyka** i przechodzi do zamówienia.
2. **Na stronie zamówienia wybiera dzień i jeden lub więcej terminów.** Terminy mogą przypadać na różne dni. Przy cenie za termin
   ilość w koszyku odpowiada liczbie wybranych terminów.
3. **Składa zamówienie.** Temzilo tymczasowo blokuje wybrane terminy do czasu zrealizowania płatności:
   - **Płatność kartą:** termin jest blokowany na czas przewidziany na płatność kartą (domyślnie 45 minut).
   - **Przelew bankowy:** termin jest blokowany do upływu terminu przelewu (domyślnie 24 godziny). Jeśli płatność nie wpłynie, zamówienie zostaje
     anulowane, a termin znów staje się dostępny.
   - **Płatność na miejscu** i zamówienia bezpłatne: wizyta jest potwierdzana od razu.
4. **Wizyta zostaje potwierdzona**, a klient otrzymuje e-mail z plikiem kalendarza. Swoje wizyty widzi też na
   stronie zamówienia i w sekcji *Moje konto*.
5. **Zarządzasz nią w WordPressie:** Temzilo → Wizyty pokazuje dzisiejsze, nadchodzące, minione i anulowane wizyty. Możesz
   zmienić termin, anulować wizytę lub dodać wizyty ręcznie.

## Dla kogo jest przeznaczony

Dla każdego, kto sprzedaje swój czas: konsultantów, korepetytorów i nauczycieli, gabinetów i terapeutów, coachów. Jeden sklep może mieć kilka produktów
z rezerwacją, każdy z własnym czasem trwania, ceną, liczbą terminów na zamówienie i pojemnością — jeden klient na termin w przypadku sesji
indywidualnej, kilku w przypadku lekcji grupowej lub zajęć.

## Kolejne kroki

- [Zainstaluj Temzilo](./01-getting-started/installation.md) i sprawdź wymagania.
- [Uruchom kreator konfiguracji](./01-getting-started/setup-wizard.md) — zajmie to kilka minut.
