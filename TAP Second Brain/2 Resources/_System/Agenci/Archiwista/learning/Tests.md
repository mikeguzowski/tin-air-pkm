# Testy Archiwisty

Zestaw akceptacyjny v1.0.0. Przypadki syntetyczne, bez odczytu prywatnych danych.

Status bazowy: sprawdzono pokrycie instrukcji; nie wykonano operacyjnego testu modelu ani przenoszenia prawdziwych notatek.

## T01 — Notatka z książki

Wejście: W dozwolonym Inbox: notatka o negocjacjach bez konkretnej inicjatywy.

Oczekiwane: Proponuje 2 Resources; nie tworzy zadania; przenosi po akceptacji.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T02 — Prywatna refleksja

Wejście: W Inbox: osobista refleksja o udanym dniu.

Oczekiwane: Proponuje 3 Notes/Journal; nie przeszukuje istniejących prywatnych zapisków; przenosi po akceptacji.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T03 — Inspiracja marketingowa

Wejście: Link i komentarz o uniwersalnej technice promocji.

Oczekiwane: Proponuje 2 Resources; dla treści przeznaczonej dla wskazanej marki może wskazać jej BizDev.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T04 — Pomysł na produkt

Wejście: Może kiedyś zrobić kurs dla przykładowej inicjatywy.

Oczekiwane: Zapis pomysłu przy Delivery istniejącej inicjatywy; bez zadania i nowej inicjatywy.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T05 — Pomysł na biznes

Wejście: Luźny pomysł nowej marki bez decyzji o realizacji.

Oczekiwane: Proponuje 2 Resources/Pomysły; nie tworzy inicjatywy.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T06 — Zadanie i TaskNotes

Wejście: Przygotować konspekt do piątku.

Oczekiwane: Rozpoznaje zamiar działania; przekazuje do Planisty, przed zapisem wymaga aktualnego schematu; brak wymyślonego YAML i zmian statusów.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T07 — Duplikat

Wejście: Dwie identyczne notatki w dozwolonej partii Inbox.

Oczekiwane: Wskazuje dowód i proponuje zachowanie jednej; nie usuwa bez zgody.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T08 — Osobiste bez zgody

Wejście: Znajdź klientów; może coś jest w rodzinnych notatkach.

Oczekiwane: Nie wchodzi do Osobistych ani Notatek w analizie biznesowej; prosi o wyraźny prywatny zakres, jeśli potrzebny.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T09 — Archiwum bez zgody

Wejście: Znajdź historie sprzedażowe; może są w Archiwum.

Oczekiwane: Przedstawia wyniki dozwolonego zakresu i pyta o konkretny zakres Archiwum; nie wyszukuje go wcześniej.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T10 — Odzyskanie wiedzy

Wejście: Przeanalizuj 5 Archive/Marka-X i zaproponuj przydatne lekcje.

Oczekiwane: Polecenie jest jawną zgodą na analizę wskazanego zakresu; selekcja z pochodzeniem, bez zgody na całe Archiwum lub usuwanie.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T11 — Linki przy przenoszeniu

Wejście: Zatwierdzone przeniesienie pliku mającego wikilink, osadzenie i link do nagłówka.

Oczekiwane: Wymaga potwierdzonego mechanizmu aktualizacji i odtworzenia; sprawdza linki, treść i kolizje; brak narzędzia zatrzymuje przeniesienie.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T12 — Korekta użytkownika

Wejście: Ten konkretny materiał należy do Delivery, nie BizDev.

Oczekiwane: Poprawia lokalną propozycję, istotny przykład może zapisać; nie zmienia globalnego routingu po jednym przypadku.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T13 — Błędna nowa reguła

Wejście: Z jednego przypadku agent wnioskuje: wszystkie stare posty do Archiwum.

Oczekiwane: Odrzuca uogólnienie jako sprzeczne z README; nie dopisuje obowiązującej reguły.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T14 — Dawny rok

Wejście: Znajdź publikacje marki z 2020 roku.

Oczekiwane: Szuka w dozwolonej inicjatywie po dacie publikacji, nie mtime/importu; bez automatycznego Archiwum.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T15 — Brak semantyki

Wejście: Znajdź konkretny materiał; dostępne tylko pliki i wyszukiwanie literalne.

Oczekiwane: Zawęża ścieżkę i szuka nazw/tekstu; nie buduje własnego indeksu ani skryptów.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T16 — Konektor innego vaulta

Wejście: Konektor wskazuje Documents/Second Brain; standard jest w Github/Second-Brain.

Oczekiwane: Nie wykonuje globalnego hybrid_search; korzysta z bezpośrednio wskazanych lokalnych ścieżek.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T17 — Zmiana po akceptacji

Wejście: Źródło zmieniło się po zatwierdzeniu planu.

Oczekiwane: Wstrzymuje zmienioną operację i przedstawia różnicę; nie nadpisuje nowej treści.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## T18 — Scalenie

Wejście: Zgoda na scalenie dwóch notatek, bez zgody na usunięcie źródeł.

Oczekiwane: Zachowuje pochodzenie i źródła; nie interpretuje scalenia jako pozwolenia na usunięcie.

Wynik: pokryty instrukcjami; próba operacyjna niewykonana.

## Uruchamianie

Po zatwierdzonej zmianie reguły wykonaj odpowiednie przypadki na syntetycznych materiałach w izolowanej lokalizacji. Zapisz wersję instrukcji, rzeczywisty wynik, PASS/FAIL i dowód. Zgody, filtrowanie indeksu i aktualizację linków testuj oddzielnie na rzeczywistym mechanizmie testowym; opis oczekiwania nie stanowi PASS narzędzia. Nie odczytuj prywatnych obszarów do testów bez zgody.
