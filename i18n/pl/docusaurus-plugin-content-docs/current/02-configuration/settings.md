---
sidebar_position: 3
title: "Ustawienia i e-maile"
description: "Przegląd produktów z rezerwacją, zasady anulowania, dane osobowe i e-maile dotyczące wizyt."
---

# Ustawienia i e-maile

**Temzilo → Ustawienia** zbiera wszystko, co nie jest związane z godzinami pracy.

![Temzilo → Ustawienia](/img/docs/admin/settings-en.webp)

## Produkty z rezerwacją

Każdy produkt z rezerwacją wraz z długością, liczbą godzin na zamówienie i sposobem ustalania ceny (**Stały** lub **Za termin**). **Otwórz kartę Temzilo** przenosi do ustawień danego produktu;
**+ Nowy produkt z rezerwacją** i **Otwórz kreator konfiguracji** uruchamiają kreator. Zobacz [Produkt z rezerwacją](./bookable-product.md).

## Zasady

**Zasady anulowania i zmian** — twój tekst jest wyświetlany klientowi pod wyborem terminu oraz przy wizycie na
stronie zamówienia. Pozostaw to pole puste, aby nic nie wyświetlać. Produkt może zastąpić ten tekst własnym.

## Zmiany klienta

Pozwól klientom przesuwać lub anulować własne wizyty, z granicznymi godzinami i liczbą zmian. Domyślnie wyłączone. Zobacz
[Zmiany klienta](./customer-changes.md).

## Subskrypcja kalendarza

Zobacz potwierdzone wizyty w Kalendarzu Google, Thunderbirdzie lub innej aplikacji kalendarza dzięki tajnemu adresowi. Domyślnie wyłączone. Zobacz
[Subskrypcja kalendarza](./calendar-subscription.md).

## Dane osobowe

- **Przechowuj dane osobowe przez** (domyślnie 24 miesiące, od 1 do 120) — po tym czasie imię i nazwisko, adres e-mail i numer telefonu z minionych wizyt są
  anonimizowane. Rekord wizyty (data, usługa, status) pozostaje na potrzeby statystyk.
- **Usuń wszystkie dane Temzilo podczas usuwania wtyczki** — domyślnie wyłączone: usunięcie wtyczki zachowuje wizyty, godziny pracy
  i ustawienia. Po włączeniu usunięcie wtyczki trwale je kasuje. Zamówienia WooCommerce nigdy nie są naruszane.

Wbudowane w WordPress narzędzia do **eksportu i usuwania danych osobowych** (Narzędzia → Eksportuj dane osobiste / Usuń dane osobiste) obejmują wizyty i ich
historię.

Dane osobowe obejmują także odpowiedzi na [pytania do rezerwacji](./booking-questions.md#privacy), które są eksportowane i usuwane razem z wizytami oraz podlegają temu samemu okresowi przechowywania.
Sprawdź obowiązki dotyczące przechowywania danych w swoim kraju, zanim go wybierzesz.

Jeśli usuniesz dane klienta, którego wizyta jeszcze się nie odbyła, narzędzie wskaże tę wizytę. Pozostaje ona zarezerwowana, a klient nie dostaje już wiadomości e-mail na jej temat; anuluj ją, jeśli ma się nie odbyć.

## E-maile {#emails}

E-maile dotyczące wizyt są e-mailami WooCommerce. Włączaj lub wyłączaj każdy z nich oraz edytuj jego temat i treść w **WooCommerce → Ustawienia →
E-maile** (przycisk **Otwórz ustawienia e-maili WooCommerce** przenosi cię tam).

| E-mail | Odbiorca | Kiedy |
|---|---|---|
| Rezerwacja potwierdzona | Klient | Raz na zamówienie, gdy wszystkie wizyty z zamówienia zostaną potwierdzone. |
| Przypomnienie o rezerwacji | Klient | Przed wizytą — ustaw czas w Temzilo → Godziny pracy (domyślnie 24 godziny wcześniej). |
| Zmiana terminu rezerwacji | Klient | Przeniesiono wizytę i zaznaczono *Wyślij klientowi nowy termin e-mailem*. |
| Rezerwacja anulowana | Klient | Wizyta zostaje anulowana lub mija termin płatności przelewem bankowym. |
| Nowa rezerwacja | Sklep | Raz na zamówienie, gdy rezerwacja zostanie potwierdzona. |
| Link do zarządzania wizytą | Klient | Gość nacisnął **Wyślij mi link**, aby zmienić lub anulować rezerwację (zobacz [Zmiany klienta](./customer-changes.md)). Zostaw włączony, jeśli goście mają mieć taką możliwość. |
| Klient zmienił wizytę | Sklep | Klient przesunął lub anulował własną rezerwację. |
| Konflikt rezerwacji | Sklep | Opłacone zamówienie nie mogło zachować swojego terminu (zobacz [Wizyty](../03-daily-use/appointments.md#conflicts)). Zrób zwrot lub ręcznie ustaw nowy termin. |

Te e-maile zawierają plik kalendarza (.ics); e-mail o anulowaniu zawiera anulowanie wydarzenia w kalendarzu, dzięki czemu wizyta znika
z aplikacji kalendarza klienta.
