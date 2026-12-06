---
sidebar_position: 6
title: "Kupony, podatki i faktury"
description: "Jak kupony WooCommerce działają z wizytami i co się dzieje, gdy zwracasz zamówienie."
---

# Kupony, podatki i faktury

Temzilo sprzedaje godzinę jako zwykły produkt WooCommerce, więc ceny, kupony i zwroty należą do WooCommerce. Ta strona wymienia, co sprawdzono i jak to działa.

## Kupony

| Kupon | Co się dzieje |
|---|---|
| **Rabat procentowy** (koszyk) | Stosowany do ceny wybranych godzin. Przy cenie 100 za godzinę, trzech godzinach i kuponie 20 % suma wynosi 3 × 100 × 0,8 = 240. Trzy godziny są wstrzymane jak zwykle. |
| **Stały rabat na produkt** | WooCommerce mnoży go przez ilość. Przy cenie *Za termin* ilość to liczba wybranych godzin, więc rabat stosuje się **raz na godzinę, a nie raz na zamówienie**: 10 rabatu przy trzech godzinach to 30 rabatu (suma 270 przy cenie 100). |
| **Rabat 100 %** | Zamówienie jest bezpłatne, a wizyta zostaje **potwierdzona od razu**. |

Jeśli klient doda lub usunie godzinę, gdy w koszyku jest kupon, rabat jest przeliczany ponownie, a wcześniej wstrzymana godzina zostaje zwolniona.

## Podatki i faktury

Temzilo nie liczy podatków i nie wystawia faktur: cena, podatek i faktura pochodzą z WooCommerce i z wtyczki do faktur, której używasz. Zrób testową rezerwację i sprawdź fakturę, którą tworzy Twoja wtyczka, zanim zaczniesz sprzedawać.

## Zwroty {#refunds}

Gdy **w pełni zwrócisz** zamówienie w WooCommerce, wizyta zostaje anulowana, godzina znów jest wolna, a klient dostaje jeden e-mail o anulowaniu zamówienia. Własne anulowanie przez klienta nigdy nie zwraca ani nie zmienia zamówienia, zobacz
[Zmiany klienta](./customer-changes.md#cancelling-does-not-touch-the-order).
