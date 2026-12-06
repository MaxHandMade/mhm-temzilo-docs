---
sidebar_position: 5
title: "Pytania do rezerwacji"
description: "Zadaj do 10 krótkich pytań na usługę przy składaniu zamówienia oraz zobacz, jak odpowiedzi są pokazywane, eksportowane, usuwane i przechowywane."
---

# Pytania do rezerwacji

Niektóre usługi wymagają wcześniej trochę informacji: *Który pokój?*, *Czy jest winda?*, *Czy jest coś, o czym powinniśmy wiedzieć?* **Pytania do rezerwacji** pozwalają zadać do **10 krótkich pytań na usługę**.
Klienci odpowiadają na nie przy składaniu zamówienia, tuż pod wyborem godzin, w sekcji o nazwie **Kilka pytań**.

## Dodawanie pytań do usługi

Otwórz produkt z rezerwacją i przejdź do jego karty **Temzilo**. W **Pytania do klienta** naciśnij **Dodaj pytanie** i wybierz typ:

| Typ | Co widzi klient | Limity |
|---|---|---|
| **Krótki tekst** | Pole jednowierszowe | Do 1000 znaków (domyślnie 500). |
| **Długi tekst** | Pole wielowierszowe | Do 2000 znaków (domyślnie 1000). |
| **Wybór** | Lista, z której wybiera się jedną odpowiedź | Od 2 do 20 opcji, po jednej w wierszu, każda do 100 znaków. |
| **Pole wyboru** | Pojedyncze pole | Jeśli *wymagane*, musi być zaznaczone (na przykład by potwierdzić warunek). |

Każde pytanie ma treść (do 190 znaków), opcjonalny **Tekst pomocy** (do 300 znaków) i znacznik **Wymagane**. Strzałkami zmieniasz kolejność, a **Usuń** usuwa pytanie.
Zapisz produkt jak zwykle.

Warto pamiętać:

- Usługa ma do **10** pytań, a suma **Maks. liczby znaków** wszystkich jej pytań tekstowych może wynosić najwyżej 8000.
- Nieprawidłowe ustawienia są odrzucane przy zapisie produktu i nic się nie zmienia.
- Klient, który zostawi puste wymagane pytanie lub wyśle zbyt długą odpowiedź, zostaje zatrzymany przy składaniu zamówienia komunikatem.
- Pytania zadawane są raz na zamówienie, nawet jeśli zamówienie ma kilka godzin. Jeśli klient opłaci zamówienie później ze strony płatności, użyte zostaną odpowiedzi, których już udzielił.
- Jeśli pytanie zmieni się później, udzielone odpowiedzi się nie zmieniają: każda odpowiedź jest zapisywana razem z treścią pytania, którą widział klient.

## Nie pytaj o dane wrażliwe

Odpowiedzi to **dane osobowe**. Pytaj tylko o to, czego potrzebujesz do świadczenia usługi. W szczególności **nie pytaj o dane dotyczące zdrowia ani inne szczególne kategorie danych**
(na przykład alergie, choroby, wyznanie czy poglądy polityczne), ani o dane płatnicze czy numery dokumentów. Pytania do rezerwacji służą do praktycznych szczegółów. Jeśli Twoja usługa naprawdę
wymaga informacji wrażliwych, zbieraj je kanałem do tego przeznaczonym i takim, którego wolno Ci używać.

## Gdzie pojawiają się odpowiedzi

- W **Temzilo → Wizyty**, w szczegółach wizyty, w sekcji **Odpowiedzi klienta**.
- W polu Temzilo na ekranie **zamówienia**.
- W e-mailach o wizycie do sklepu i do klienta (nie w własnych e-mailach zamówienia ani fakturach WooCommerce).
- Na **karcie wizyty** klienta, w sekcji **Twoje odpowiedzi**.
- W pliku **Eksport do pliku CSV**, w kolumnie **Odpowiedzi** na końcu, w postaci `Pytanie: odpowiedź | Pytanie: odpowiedź`.

:::note
Jeśli zmieniłeś szablony e-maili w swoim motywie, Twoja kopia `mhmtemzilo-booking-details.php` musi zostać zaktualizowana, aby pokazywać odpowiedzi. Nadpisane szablony nadal działają, ale nie wypisują
nowych wierszy, dopóki ponownie nie skopiujesz zaktualizowanego pliku wtyczki i nie zastosujesz swoich zmian.
:::

## Prywatność: przechowywanie, eksport, usuwanie i okres przechowywania {#privacy}

- **Przechowywane** są przy zamówieniu i przy każdej wizycie zamówienia, w ten sam sposób. Nie trafiają do żadnej pamięci podręcznej.
- **Eksportowane** są wraz z eksportem danych osobowych WordPressa (**Narzędzia → Eksportuj dane osobiste**). Uwzględniane są też odpowiedzi z zamówień bez wizyty.
- **Usuwane** są narzędziem usuwania WordPressa (**Narzędzia → Usuń dane osobiste**) oraz gdy zamówienie jest usuwane własnymi narzędziami prywatności WooCommerce. Oba usuwają odpowiedzi
  z wizyty i z zamówienia.
- **Przechowywane** są tak długo jak dane osobowe wizyty: po upływie **Przechowuj dane osobowe przez** (**Temzilo → Ustawienia**, domyślnie 24 miesiące) odpowiedzi są usuwane razem z imieniem i nazwiskiem,
  e-mailem i telefonem. Data, usługa i status zostają dla statystyk.
- **Usuń wszystkie dane Temzilo po usunięciu wtyczki** usuwa także odpowiedzi zapisane przy zamówieniach. Wiersz wizyty w zamówieniu (data i godzina) zostaje jako historia zamówienia. Usuń wtyczkę, gdy WooCommerce jest aktywny,
  aby odpowiedzi zostały usunięte przez WooCommerce.

:::caution
24 miesiące to domyślna wartość wtyczki, a nie porada prawna. **Sprawdź obowiązki dotyczące przechowywania danych w swoim kraju** (na przykład dla sprzedaży na odległość lub dokumentacji podatkowej) i ustaw okres odpowiednio.
Temzilo nie dodaje za Ciebie żadnego tekstu prawnego.
:::
