# "Tin AIr" Second Brain Structure

**Tasks · Inbox · Notes · Archive · Initiatives · Resources**

> Tin AIr to lokalny system zarządzania wiedzą, zadaniami i inicjatywami, wspierany i utrzymywany przez agentów AI. Człowiek koncentruje się na zapisywaniu informacji i działaniu, a AI pomaga utrzymywać porządek i odnajdywać wiedzę.

![Tin AIr — zamknięty lokalny obieg informacji w puszce](2%20Resources/_System/Attachments/tin-air-local-ai-native-pkm.png)

## 1. Konstytucja systemu

### Local-first

Wszystkie podstawowe informacje przechowywane są lokalnie w plikach Markdown.

Obsidian stanowi główny interfejs człowieka.

Synchronizacja w chmurze jest opcjonalna. Można korzystać z Git, Obsidian Sync lub innego mechanizmu synchronizacji plików.

Repozytorium Git może być źródłem synchronizacji, ale system nie wymaga GitHuba, zewnętrznego serwera ani konkretnego dostawcy chmury.

Dane pozostają użyteczne również bez połączenia z internetem. Funkcje AI mogą natomiast wymagać połączenia z usługą modelu lub lokalnego środowiska AI.

### AI-maintained

Człowiek nie powinien ręcznie utrzymywać indeksów, rozbudowanych metadanych ani powtarzalnej struktury dokumentów.

AI pomaga:

- klasyfikować informacje;
    
- porządkować Inbox;
    
- utrzymywać spójność struktury;
    
- wykrywać duplikaty i sprzeczności;
    
- odzyskiwać wartościową wiedzę;
    
- przygotowywać archiwizację;
    
- uzupełniać metadane, jeśli są przydatne.
    

Automatyczne porządkowanie nie oznacza nieograniczonej autonomii. Zmiany strukturalne i operacje wymagające zatwierdzenia pozostają pod kontrolą użytkownika.

### Simple

Podstawowym formatem jest Markdown.

Nie wymagamy własnych skryptów, niestandardowych baz danych ani skomplikowanych systemów automatyzacji.

Preferujemy natywne funkcje Obsidiana oraz popularne, sprawdzone pluginy.

### User-supportive

System dostosowuje się do człowieka, a nie odwrotnie.

Zapisywanie informacji powinno wymagać minimum decyzji. Nie wymuszamy uzupełniania YAML, wybierania kategorii ani utrzymywania dodatkowych list.

**Folder określa funkcję informacji i domyślną politykę działania AI.**

## 2. Architektura katalogów

```
Tin-AIr/
├── README.md
├── 0 Inbox/
├── 1 Initiatives/
│   ├── Income-generating/
│   └── Personal/
├── 2 Resources/
│   └── _System/
│       ├── Agenci/
│       ├── Templates/
├── 3 Notes/
│   └── Journal/
├── 4 Tasks/
│   └── Tasks/
└── 5 Archive/
    └── Tasks/
```

W katalogu głównym może znajdować się tylko jeden plik użytkownika: `README.md`, oraz sześć głównych folderów.

Ukryty katalog `.obsidian/` i techniczne pliki synchronizacji nie są traktowane jako dodatkowe elementy architektury informacji.

Podfoldery tworzymy dopiero wtedy, gdy istnieje realna potrzeba. Nie budujemy pustych struktur na przyszłość.

## 3. Funkcje folderów

### 0 Inbox — przechwytywanie

Miejsce szybkiego zapisywania informacji bez konieczności ich klasyfikowania.

Można zapisać dowolną myśl, pomysł, link, refleksję albo materiał.

Inbox jest aktywnie monitorowany przez Archiwistę. AI może proponować klasyfikację, porządkowanie, łączenie i przekształcanie notatek.

Przenoszenie, łączenie i usuwanie zawartości Inbox wymaga zatwierdzenia.

Inbox nie powinien stać się docelowym magazynem wiedzy.

### 1 Initiatives — aktywne obszary działania

Inicjatywa to obszar regularnej aktywności użytkownika, zwykle wymagający uwagi przynajmniej raz w tygodniu.

Inicjatywa nie musi mieć daty zakończenia.

Główna nawigacja po aktywnych inicjatywach odbywa się przez folder `1 Initiatives`, bez obowiązkowego ręcznie utrzymywanego indeksu.

#### Income-generating

Przedsięwzięcia biznesowe, zawodowe i projekty ukierunkowane na generowanie przychodów.

Przykłady: wdrożenie u klienta, własny produkt lub rozwój marki.

#### Personal

Obszary życia prywatnego, relacje, hobby, rodzina, podróże i prywatne przedsięwzięcia.

**AI może przeszukiwać Osobiste wyłącznie na wyraźne polecenie użytkownika dotyczące życia prywatnego.**

Pytania biznesowe nie upoważniają do przeszukiwania Osobistych.

#### Struktura inicjatywy

Każda samodzielna inicjatywa ma główną notatkę o nazwie identycznej z nazwą folderu.

Przykład:

```
Example Project/
├── Example Project.md
├── BizDev/
├── Delivery/
└── Controlling/
```

Główna notatka zawiera aktualny kontekst, cel i najważniejsze informacje. Nie musi zawierać ręcznie utrzymywanej listy wszystkich plików.

Podfoldery są opcjonalne.

W większych inicjatywach dochodowych stosujemy:

**BizDev** — marketing, sprzedaż, pozyskiwanie odbiorców, komunikacja, kampanie i treści marketingowe.

**Delivery** — produkty, usługi i materiały dostarczane odbiorcom, także bezpłatnie.

**Controlling** — finanse, wyniki, KPI, analizy efektywności i decyzje zarządcze.

Profile social media są zasadniczo kanałami dystrybucji marki, nie osobnymi inicjatywami. Oddzielną inicjatywę tworzymy, gdy profil ma własne cele i niezależną działalność.

### 2 Resources — materiały wielokrotnego użytku

Zasoby przechowują informacje, które mogą być przydatne niezależnie od jednego projektu.

Przykłady:

- notatki z książek;
    
- modele i metody działania;
    
- inspiracje;
    
- ciekawe strony internetowe;
    
- pomysły nierozpoczętych przedsięwzięć;
    
- prasówki i opracowania;
    
- wiedza techniczna;
    
- doświadczenia i lekcje z zakończonych projektów.
    

Nie tworzymy obowiązkowego drzewa kategorii tematycznych.

Jedna informacja powinna mieć jedno źródło, a różne inicjatywy mogą odwoływać się do niego linkami.

Zasoby zawierają również podfolder `_System`, służący do przechowywania dokumentacji architektury, konfiguracji, szablonów, widoków i agentów.

### 3 Notes — własne zapiski

Notatki obejmują treści osobiste, refleksje, własną twórczość i luźne zapiski, które nie są zasobami referencyjnymi ani dokumentacją aktywnej inicjatywy.

Przykłady:

- prywatne poematy;
    
- osobiste przemyślenia;
    
- dziennik;
    
- wspomnienia;
    
- własne obserwacje.
    

Podfolder `Journal` zawiera notatki dzienne w formacie:

`YYYY-MM-DD.md`

AI nie analizuje Notatek w ramach rutynowych przeglądów. Wyszukiwanie osobistych zapisków wymaga wyraźnego polecenia użytkownika.

Wartościowe wnioski z Notatek można wyodrębnić do Zasobów po zatwierdzeniu, zachowując odnośnik do źródła.

### 4 Tasks — zarządzanie działaniami

Każde zadanie jest osobną notatką Markdown.

Podstawowym narzędziem zarządzania zadaniami jest TaskNotes.

Zadania mogą być powiązane z inicjatywami, mieć terminy, priorytety i statusy.

Nie tworzymy równoległych ręcznie utrzymywanych rejestrów zadań.

AI powinno przestrzegać formatu i właściwości obsługiwanych przez aktualną wersję TaskNotes.

Pomysł nie jest automatycznie zadaniem. Utworzenie zadania powinno wynikać z wyraźnego zamiaru wykonania działania.

### 5 Archive — zamknięte przedsięwzięcia

Archiwum przechowuje świadomie wycofane z bieżącego obiegu inicjatywy i materiały historyczne.

Wiek informacji nie jest kryterium archiwizacji.

Stary wpis blogowy może nadal być aktywnym zasobem. Zakończona inicjatywa może natomiast zawierać wartościową wiedzę, którą warto wyodrębnić przed archiwizacją.

Archiwum nie jest przeszukiwane ani analizowane domyślnie.

**Dostęp AI do Archiwum wymaga osobnego zatwierdzenia dla konkretnego zadania i zakresu.**

## 4. Polityka działania AI

| Folder               | Rutynowa analiza    | Wyszukiwanie                         | Porządkowanie            |
| -------------------- | ------------------- | ------------------------------------ | ------------------------ |
| 0 Inbox | Tak                 | Tak                                  | Po akceptacji            |
| 1 Initiatives/Income-generating | Nie                 | Na żądanie                           | Według zakresu polecenia |
| 1 Initiatives/Personal  | Nie                 | Wyraźne polecenie prywatne           | Według zakresu polecenia |
| 2 Resources | Nie                 | Na żądanie                           | Według zakresu polecenia |
| 3 Notes | Nie                 | Wyraźne polecenie dotyczące zapisków | Po akceptacji            |
| 4 Tasks | W ramach planowania | Tak                                  | Według polecenia         |
| 5 Archive | Nie                 | Po osobnej zgodzie                   | Po osobnej zgodzie       |

Wszystkie działania AI podlegają następującym zasadom:

- Nie usuwaj informacji bez zgody.
    
- Nie przeprowadzaj masowych reorganizacji bez zgody.
    
- Nie nadpisuj historii decyzji nowymi decyzjami bez zachowania kontekstu.
    
- Nie twórz niepotrzebnych duplikatów.
    
- Nie analizuj danych osobistych w ramach zwykłych analiz biznesowych.
    
- Nie rozszerzaj dostępu do Archiwum bez zgody.
    
- Wykonuj rutynowe zapisy w znanym kontekście bez zbędnych pytań.
    
- Jeśli lokalizacja jest niejednoznaczna, zaproponuj klasyfikację.
    

Polityka README określa zachowanie agentów, ale nie jest techniczną kontrolą dostępu. Wyszukiwarki i konektory muszą respektować te granice, również podczas indeksowania.

## 5. Algorytm wyszukiwania progresywnego

AI nie powinno rozpoczynać wyszukiwania od przeglądania całego Second Brain.

### Poziom 1 — dokładny kontekst

Ustal intencję, inicjatywę, temat, datę i typ informacji.

Jeżeli znana jest lokalizacja, rozpocznij od niej.

Dla zadań korzystaj z TaskNotes lub precyzyjnego wyszukiwania po właściwościach.

### Poziom 2 — wyszukiwanie w dozwolonych zasobach

Jeśli pierwszy zakres jest niewystarczający, rozszerz poszukiwania na powiązane inicjatywy i Zasoby.

Preferuj wyszukiwanie hybrydowe:

- strukturalne;
    
- po słowach kluczowych;
    
- semantyczne.
    

Pobieraj tylko trafne wyniki i niezbędne fragmenty.

### Poziom 3 — rozszerzenie zakresu

Jeśli wyniki nie wystarczają, rozszerz wyszukiwanie w obrębie źródeł, do których istnieje zgoda.

Nie interpretuj niewielkiej liczby wyników automatycznie jako błędu. Oceń, czy odpowiadają one na rzeczywiste pytanie.

### Poziom 4 — propozycja analizy Archiwum

Jeśli odpowiedź może być niepełna, przedstaw dotychczasowe ustalenia i zaproponuj rozszerzenie wyszukiwania na Archiwum.

Przykład:

„Znalazłem materiały dotyczące tego tematu w dostępnych inicjatywach i Zasobach. Wyniki mogą być niepełne. Czy mam dodatkowo przeszukać Archiwum?”

Nie przeszukuj Archiwum przed zatwierdzeniem.

### Zasada aktualności

Data publikacji, data wydarzenia i data modyfikacji pliku to różne informacje.

Nie traktuj daty importu do Obsidiana jako daty powstania materiału.

Nie zakładaj, że informacja nowsza automatycznie unieważnia starszą.

Informacja archiwalna może być wartościowa, a informacja z aktywnego projektu może być nieaktualna.

## 6. Metadane i linkowanie

Człowiek nie ma obowiązku ręcznego uzupełniania YAML.

AI może utrzymywać metadane, jeśli wspierają wyszukiwanie, zarządzanie zadaniami lub działanie widoków.

Przykładowe właściwości:

- `type`
    
- `status`
    
- `summary`
    
- `source`
    
- `initiative`
    
- `reviewed`
    

Nie wszystkie pola są potrzebne w każdej notatce.

Brak frontmatter nie jest błędem.

TaskNotes zachowuje własny schemat właściwości.

Preferujemy linki do źródeł zamiast kopiowania całych dokumentów do wielu lokalizacji.

Nie tworzymy dodatkowych indeksów Markdown, jeśli wyszukiwarka i Bases mogą zapewnić ten sam rezultat bez ręcznej konserwacji.

## 7. Agenci AI

Agenci są integralną częścią Tin AIr.

Każdy agent ma określoną odpowiedzialność i korzysta z wyspecjalizowanych skilli, ładowanych wyłącznie wtedy, gdy są potrzebne.

Dokumentacja agentów znajduje się w:

`2 Resources/_System/Agenci/`

### Standard organizacji

```
2 Resources/_System/Agenci/
├── Archiwista/
│   ├── AGENT.md
│   └── skills/
│       ├── inbox-curator/
│       │   └── SKILL.md
│       ├── knowledge-curator/
│       │   └── SKILL.md
│       ├── project-archivist/
│       │   └── SKILL.md
│       └── knowledge-auditor/
│           └── SKILL.md
└── [Inny agent]/
    ├── AGENT.md
    └── skills/
        └── [Nazwa skilla]/
            └── SKILL.md
```

Przedstawione skille Archiwisty są planowaną strukturą i nie oznaczają automatycznie, że wszystkie zostały wdrożone.

### AGENT.md — opis agenta

Każdy agent posiada jeden główny plik `AGENT.md`, zawierający:

1. **Tożsamość i cel** — kim jest agent i jaki rezultat ma zapewniać.
    
2. **Odpowiedzialność** — za co odpowiada.
    
3. **Granice odpowiedzialności** — czego nie powinien robić.
    
4. **Dostępne skille** — krótka lista nazw i ich zastosowań.
    
5. **Zasady uruchamiania** — kiedy agent powinien użyć danego skilla.
    
6. **Uprawnienia** — jakie informacje i operacje są dozwolone.
    
7. **Zatwierdzenia** — które działania wymagają akceptacji.
    
8. **Reguły współpracy** — kiedy przekazuje zadanie innemu agentowi.
    

AGENT.md nie powinien zawierać rozbudowanych instrukcji realizacji wszystkich procedur. Te należą do skilli.

### SKILL.md — opis umiejętności

Każdy skill powinien mieć własny folder i plik `SKILL.md`.

Zalecany standard:

```
---
name: skill-name
description: >
  Kiedy używać skilla, jaki problem rozwiązuje
  i czego nie obejmuje.
---
```

Treść skilla opisuje:

1. **Cel** — oczekiwany rezultat.
    
2. **Warunki uruchomienia** — jakie zadania kwalifikują się do użycia.
    
3. **Wejścia** — jakie informacje są potrzebne.
    
4. **Procedurę** — kolejne kroki wykonania.
    
5. **Wyjścia** — co ma zostać zwrócone lub zapisane.
    
6. **Ograniczenia** — czego nie wolno wykonywać.
    
7. **Zasady akceptacji** — kiedy agent musi zapytać użytkownika.
    
8. **Weryfikację** — jak sprawdzić poprawność rezultatu.
    

Nazwy skilli powinny być krótkie, opisowe i jednoznaczne.

Opis w metadanych ma pozwalać AI rozpoznać zastosowanie skilla bez czytania całej instrukcji.

### Ładowanie instrukcji

Stosujemy progresywne ładowanie kontekstu:

1. Agent korzysta ze wspólnego standardu README.
    
2. Odczytuje swoją główną instrukcję.
    
3. Wybiera potrzebny skill na podstawie nazwy i opisu.
    
4. Ładuje szczegółowy SKILL.md dopiero wtedy, gdy jest potrzebny.
    
5. Nie ładuje innych skilli bez uzasadnienia.
    

Unikamy powielania długich zasad między README, AGENT.md i SKILL.md.

README pozostaje źródłem reguł architektury.

AGENT.md definiuje odpowiedzialność agenta.

SKILL.md definiuje konkretną procedurę.

Jeżeli platforma uruchomieniowa wymaga odrębnej lokalizacji skilli lub dodatkowego pliku manifestu, należy utrzymać zgodność z jej mechanizmem. Sama obecność SKILL.md w Obsidianie nie gwarantuje automatycznego odkrywania ani wykonywania skilla.

## 8. Archiwista

**Archiwista jest kluczowym agentem utrzymania Tin AIr.**

Odpowiada za wspieranie organizacji wiedzy, porządkowania Inbox, zachowywania wartościowych informacji i archiwizowania zamkniętych inicjatyw.

Szczegółowe obowiązki, procedury, ograniczenia i zasady jego uczenia znajdują się wyłącznie w jego dokumentacji i skillach:

`2 Resources/_System/Agenci/Archiwista/`

README nie definiuje operacyjnych instrukcji Archiwisty.

Archiwista podlega wszystkim nadrzędnym zasadom dostępu, prywatności i zatwierdzania określonym w niniejszym dokumencie.

## 9. Obsidian i pluginy

Preferowany zestaw:

**Natywne:**

- Bases — widoki danych i inicjatyw.
    
- Daily Notes — dziennik.
    
- Templates — szablony dokumentów.
    
- Properties — właściwości notatek.
    

**Community:**

- TaskNotes — zadania jako osobne notatki Markdown.
    

Nowe pluginy społecznościowe należy wprowadzać tylko wtedy, gdy rozwiązują konkretny problem i spełniają kryterium popularności (minimum milion potwierdzonych pobrań lub instalacji), aktywnego utrzymania i zgodności z Obsidianem.

## 10. Zasady bezpieczeństwa i integralności

- Nie usuwaj danych bez zgody.
    
- Nie reorganizuj masowo struktury bez akceptacji.
    
- Nie przenoś zakończonej inicjatywy bez sprawdzenia wartościowej wiedzy.
    
- Nie zmieniaj historycznej przynależności publikacji do marki tylko dlatego, że zmieniła się nazwa profilu społecznościowego.
    
- Nie traktuj plików starszych niż określona data jako automatycznie archiwalnych.
    
- Nie twórz nowych inicjatyw dla każdego luźnego pomysłu.
    
- Nie zamieniaj wszystkich pomysłów w zadania.
    
- Nie zakładaj, że źródło jest aktualne wyłącznie dlatego, że znajduje się poza Archiwum.
    
- Po przenoszeniu plików sprawdzaj linki.
    
- Przy operacjach masowych preferuj możliwość odtworzenia wcześniejszego stanu.
    

## 11. Test akceptacyjny

System spełnia założenia, jeżeli:

1. Użytkownik może szybko zapisać myśl bez klasyfikowania.
    
2. AI proponuje uporządkowanie Inbox, wymagając akceptacji zmian.
    
3. Aktualne inicjatywy są widoczne bez ręcznego prowadzenia listy.
    
4. Zadania działają jako osobne pliki Markdown.
    
5. Wiedza może być wykorzystywana przez wiele inicjatyw.
    
6. AI wyszukuje informacje progresywnie i oszczędnie.
    
7. Osobiste i Notatki nie są analizowane przypadkowo w kontekście biznesowym.
    
8. Archiwum wymaga osobnej zgody.
    
9. Agenci mają jasne odpowiedzialności i instrukcje.
    
10. Skille są ładowane tylko wtedy, gdy są potrzebne.
    
11. System pozostaje użyteczny lokalnie bez obowiązkowej chmury.
    
12. Użytkownik nie musi ręcznie utrzymywać skomplikowanej architektury.
    

## 12. Q&A — scenariusze i reguły decyzyjne

Ta sekcja wyjaśnia sposób korzystania z Tin AIr na przykładach.

**Zasada ogólna:** klasyfikujemy informacje według ich funkcji i przeznaczenia, a nie wyłącznie tematu, wieku czy formatu.

Podane ścieżki są przykładami lokalizacji. Podfoldery tworzymy tylko wtedy, gdy rzeczywiście pomagają w organizacji.

### Przechwytywanie i klasyfikacja

#### 1. Gdzie zapisać luźną myśl, jeśli nie wiem jeszcze, do czego należy?

Do `0 Inbox`.

Nie trzeba wybierać folderu docelowego ani wypełniać metadanych. AI może później zaproponować klasyfikację, ale nie powinno samodzielnie przenosić informacji bez zatwierdzenia.

#### 2. Czy Inbox jest miejscem trwałego przechowywania pomysłów?

Nie.

Inbox służy do przechwytywania informacji wymagających późniejszego uporządkowania.

Pomysły, które warto zachować, ale których nie zamierzasz jeszcze realizować, mogą trafić do `2 Resources/Pomysły`.

#### 3. Gdzie zapisać pomysł na produkt dla istniejącej inicjatywy?

W odpowiedniej inicjatywie, zwykle w `Delivery`, jeśli dotyczy produktu, usługi lub materiału dostarczanego odbiorcom.

Przykład:

`1 Initiatives/Income-generating/Nazwa inicjatywy/Delivery/`

Pomysł pozostaje pomysłem. Nie tworzymy automatycznie zadania ani nowego projektu.

#### 4. Gdzie zapisać pomysł na zupełnie nowy biznes lub markę?

Jeżeli nie podjęto decyzji o realizacji, w `2 Resources/Pomysły`.

Dopiero kiedy przedsięwzięcie staje się obszarem regularnej aktywności, można utworzyć nową inicjatywę.

#### 5. Gdzie zapisać pomysł na prywatną podróż?

Jeżeli to tylko luźny pomysł, w `2 Resources/Pomysły`.

Jeśli planowanie podróży stało się konkretnym przedsięwzięciem, materiały mogą trafić do `1 Initiatives/Personal`.

Jeżeli chodzi o konkretną czynność, np. rezerwację noclegu, można utworzyć zadanie w TaskNotes.

#### 6. Kiedy pomysł staje się zadaniem?

Wtedy, kiedy istnieje intencja wykonania konkretnego działania.

„Może kiedyś napiszę ebook” to pomysł.

„Przygotować konspekt ebooka do piątku” to zadanie.

AI nie powinno automatycznie zamieniać pomysłów na zobowiązania.

### Wiedza, notatki i materiały

#### 7. Gdzie przechowywać notatki z przeczytanej książki?

W `2 Resources`, opcjonalnie w podfolderze `Książki`.

Wiedza z książki może być wykorzystana przez wiele inicjatyw, dlatego nie powinna być przypisana wyłącznie do jednej.

#### 8. Gdzie przechowywać własne wiersze, poematy i inne utwory?

W `3 Notes`, ewentualnie w podfolderze `Twórczość`.

Jeśli twórczość staje się regularnie rozwijanym przedsięwzięciem, można utworzyć dla niej inicjatywę osobistą, ale nie jest to obowiązkowe.

#### 9. Gdzie zapisać ciekawą stronę internetową z komentarzem o dobrym rozwiązaniu projektowym?

W `2 Resources/Inspiracje` albo bezpośrednio w `2 Resources`.

Notatka powinna zawierać link oraz krótką informację, co jest wartościowe i dlaczego.

Jeśli inspiracja jest uniwersalna, nie przypisujemy jej do jednej inicjatywy.

#### 10. Gdzie zapisać prasówkę przygotowaną przez agenta?

W `2 Resources`, opcjonalnie w podfolderze `Prasówki`.

Prasówka powinna mieć czytelną datę i odnośniki do źródeł, jeśli są dostępne.

Data prasówki nie jest gwarancją aktualności zawartych w niej informacji. AI powinno weryfikować aktualność doniesień przed wykorzystaniem ich jako opisu obecnego stanu rzeczy.

#### 11. Gdzie zapisać osobistą refleksję o udanym dniu?

W `3 Notes/Journal/YYYY-MM-DD.md`.

Nie trzeba tworzyć osobnej inicjatywy, zadania ani notatki wiedzy.

#### 12. Gdzie zapisać lekcję wynikającą z własnego doświadczenia?

To zależy od jej funkcji.

- Jednorazowa refleksja → `3 Notes`.
    
- Wniosek dotyczący konkretnego przedsięwzięcia → odpowiednia inicjatywa.
    
- Uniwersalna zasada, którą można zastosować ponownie → `2 Resources`.
    

Nie trzeba automatycznie tworzyć kilku kopii. Można zachować oryginał i powiązać go z wyodrębnionym wnioskiem.

#### 13. Czym różnią się Notatki od Zasobów?

**Notatki** przechowują przede wszystkim własne zapiski, doświadczenia, refleksje i twórczość.

**Zasoby** przechowują informacje do ponownego wykorzystania: wiedzę, opracowania, inspiracje, metody i pomysły.

Nie każda osobista notatka jest zasobem wiedzy, ale może nim zostać, jeśli zawiera uniwersalny wniosek.

### Inicjatywy i marki

#### 14. Czy każda aktywność musi być inicjatywą?

Nie.

Inicjatywa to obszar regularnej aktywności. Pojedynczy pomysł, notatka czy zadanie nie uzasadniają tworzenia nowej inicjatywy.

Inicjatywy mogą być długoterminowe i nie muszą posiadać daty zakończenia.

#### 15. Czy każde konto społecznościowe powinno być osobną inicjatywą?

Nie.

Profil jest zwykle kanałem dystrybucji istniejącej marki.

Jedna marka może korzystać z kilku kanałów, np. YouTube, LinkedIn, Facebook i Instagram.

Osobna inicjatywa jest uzasadniona, gdy dany profil jest rzeczywiście niezależnym przedsięwzięciem, posiadającym własne cele i proces działania.

#### 16. Gdzie przechowywać opublikowany post w mediach społecznościowych?

W inicjatywie odpowiadającej marce, zwykle w `BizDev`.

Data publikacji nie decyduje o przeniesieniu do Archiwum.

Opublikowany post pozostaje elementem dorobku marki, nawet jeśli powstał wiele lat temu.

#### 17. Gdzie przechowywać post zaplanowany na przyszłość?

W `BizDev` odpowiedniej inicjatywy.

Status publikacji można utrzymywać przy pomocy metadanych, jeśli jest to potrzebne do filtrowania i zarządzania treściami.

Nie trzeba tworzyć osobnych folderów na każdą datę publikacji.

#### 18. Gdzie umieścić post o prywatnych przemyśleniach opublikowany na profilu zawodowym?

Treść przeznaczona do publikacji należy do inicjatywy odpowiadającej marce lub profilowi, w ramach którego jest publikowana.

Osobista tematyka nie oznacza automatycznie, że materiał powinien znajdować się w `3 Notes`.

Oryginalna refleksja może pozostać w Notatkach, a materiał publikacyjny może być z nią powiązany linkiem.

#### 19. Co zrobić, gdy jedna treść jest publikowana w kilku kanałach?

Preferujemy jeden materiał źródłowy i informacje o kanałach dystrybucji.

Nie tworzymy wielu identycznych kopii tylko dlatego, że treść została opublikowana na kilku platformach.

Odrębne pliki są uzasadnione, gdy wersje materiału istotnie się różnią.

#### 20. Gdzie umieszczać informacje o przyjaciołach, rodzinie, hobby i pomysłach na prezenty?

Jeżeli są częścią regularnie prowadzonego obszaru życia, w `1 Initiatives/Personal`.

Pojedyncze prywatne refleksje mogą znajdować się w `3 Notes`.

Nie należy zapisywać nadmiernych informacji o innych osobach. AI powinno korzystać z takich materiałów tylko przy wyraźnym poleceniu dotyczącym życia prywatnego.

### Archiwum i odzyskiwanie wiedzy

#### 21. Czy zakończony projekt musi trafić do Archiwum?

Zasadniczo tak, jeśli został świadomie zamknięty i nie jest już aktywnie prowadzony.

Przed archiwizacją należy jednak sprawdzić, czy zawiera wartościową wiedzę, którą warto udostępnić w Zasobach.

Nie przenosimy automatycznie wszystkich zakończonych materiałów bez oceny ich kontekstu.

#### 22. Czy stara publikacja powinna automatycznie trafić do Archiwum?

Nie.

Wiek materiału nie decyduje o archiwizacji.

Publikacja sprzed kilku lat może pozostawać istotną częścią dorobku aktywnej marki i być dostępna w standardowym wyszukiwaniu.

#### 23. Co zrobić z zamkniętą marką posiadającą wiele wartościowych artykułów?

Można przenieść dokumentację dawnej marki do Archiwum, ale przedtem warto przeprowadzić przegląd dorobku.

AI może zaproponować wyodrębnienie:

- wartościowych historii;
    
- ponadczasowych wniosków;
    
- metod działania;
    
- materiałów nadających się do ponownego wykorzystania;
    
- inspiracji dla obecnych przedsięwzięć.
    

Materiały te mogą trafić do Zasobów wraz z odniesieniami do oryginałów.

Nie należy kopiować wszystkiego bez selekcji.

#### 24. Czy nieaktualna instrukcja techniczna powinna trafić do Archiwum?

Niekoniecznie.

Nieaktualność i archiwizacja to dwa różne pojęcia.

Instrukcja może pozostać w Zasobach z oznaczeniem nieaktualności, jeżeli nadal ma znaczenie referencyjne.

Archiwum przechowuje materiały świadomie wycofane z bieżącego obiegu, a nie wszystkie dokumenty wymagające weryfikacji.

#### 25. Co zrobić z wartościową wiedzą pochodzącą z zakończonego projektu?

Wyodrębnić uniwersalne wnioski do `2 Resources`, zachowując powiązania z dokumentacją źródłową.

Oryginalny projekt może zostać przeniesiony do Archiwum.

Dostępność wyodrębnionej wiedzy nie oznacza automatycznego dostępu do całego Archiwum.

### Wyszukiwanie przez AI

#### 26. W jakiej kolejności AI powinno przeszukiwać system?

Najpierw należy ustalić intencję pytania i możliwie najwęższy kontekst.

Typowa kolejność:

1. Konkretna wskazana notatka, inicjatywa lub zadanie.
    
2. Powiązane, dozwolone zasoby wiedzy i inne odpowiednie inicjatywy.
    
3. Szersze wyszukiwanie semantyczne i strukturalne w dozwolonym zakresie.
    
4. Propozycja sprawdzenia Archiwum, jeśli wyniki mogą być niewystarczające.
    

Nie stosujemy jednego sztywnego porządku folderów dla każdego zapytania.

#### 27. Czy pytanie o informacje z dawnego roku oznacza automatycznie przeszukiwanie Archiwum?

Nie.

AI rozpoczyna od dozwolonych zasobów i filtruje wyniki według odpowiedniego okresu.

Dopiero jeśli wyniki są niewystarczające, może zaproponować rozszerzenie wyszukiwania na Archiwum.

Przed zapytaniem o zgodę powinno przedstawić już znalezione informacje.

#### 28. Czy AI powinno przeszukiwać Archiwum, jeśli przypuszcza, że znajduje się tam lepsza odpowiedź?

Nie bez zgody.

Może wyjaśnić, dlaczego przeszukanie Archiwum byłoby przydatne, ale decyzja należy do użytkownika.

#### 29. Czy AI może szukać informacji osobistych podczas analizy biznesowej?

Nie.

Folder `1 Initiatives/Personal` pozostaje poza domyślnym zakresem analiz biznesowych.

Podobnie `3 Notes` nie powinien być rutynowo wykorzystywany do analiz niezwiązanych z osobistymi zapiskami.

#### 30. Co jeśli AI znajduje mało wyników?

Mała liczba wyników nie oznacza automatycznie problemu.

AI powinno ocenić, czy znalezione materiały wystarczają do odpowiedzi.

Jeżeli użytkownik pyta o jeden konkretny dokument, jeden trafny wynik może być wystarczający.

Jeżeli prosi o kompleksową analizę dorobku, mały zbiór wyników może uzasadniać rozszerzenie wyszukiwania.

#### 31. Czy AI powinno czytać całe foldery w celu odnalezienia informacji?

Nie, jeśli wystarcza precyzyjne wyszukiwanie.

Preferowane są:

- filtrowanie po ścieżkach;
    
- wyszukiwanie po słowach kluczowych;
    
- wyszukiwanie semantyczne;
    
- analiza trafnych fragmentów.
    

Pełny przegląd folderu jest uzasadniony przy zadaniach wymagających kompletnej inwentaryzacji, np. archiwizacji całej inicjatywy, i tylko w dozwolonym zakresie.

### Metadane, agenci i utrzymanie

#### 32. Czy każda notatka musi posiadać metadane YAML?

Nie.

Człowiek może zapisywać zwykły Markdown.

AI utrzymuje metadane tylko tam, gdzie są przydatne do wyszukiwania, filtrowania lub automatyzacji.

TaskNotes korzysta z własnego wymaganego schematu.

#### 33. Czy potrzebny jest osobny indeks wszystkich notatek?

Nie jako obowiązkowy element architektury.

Tin AIr preferuje wyszukiwanie strukturalne i semantyczne oraz widoki Bases.

Dodatkowe indeksy mogą powstawać, jeśli rozwiązują konkretny problem, ale nie powinny wymagać ręcznego utrzymywania.

#### 34. Gdzie zapisać korektę dotyczącą działania agenta AI?

W kontekście odpowiedniego agenta:

`2 Resources/_System/Agenci/Nazwa agenta/`

Jednorazową korektę należy odróżnić od trwałej reguły.

Jeśli poprawka zmienia oczekiwane zachowanie, AI może zaproponować aktualizację `AGENT.md` lub odpowiedniego `SKILL.md`.

Nie należy automatycznie zamieniać każdej obserwacji w nową instrukcję.

#### 35. Czy Archiwista może samodzielnie reorganizować cały Second Brain?

Nie.

Może analizować dozwolone obszary i przygotowywać propozycje porządkowania.

Przeniesienia z Inbox, masowe reorganizacje, archiwizacja i usuwanie danych wymagają zatwierdzenia zgodnie z polityką systemu.

#### 36. Czy agent może uczyć się na poprawkach użytkownika?

Tak, przez gromadzenie przykładów decyzji i analizę powtarzających się korekt.

Nie wymaga to automatycznie trenowania nowego modelu.

Nowe reguły powinny być zatwierdzane przed wprowadzeniem do instrukcji agenta. Szczegółowe procedury uczenia należą do dokumentacji danego agenta, nie do README.

#### 37. Czy zmiana nazwy profilu oznacza utworzenie nowej marki?

Nie.

Profil społecznościowy i marka są odrębnymi pojęciami.

Zmiana nazwy profilu nie powinna automatycznie zmieniać historycznej przynależności wcześniej opublikowanych treści.

#### 38. Czy każda inicjatywa musi mieć foldery BizDev, Delivery i Controlling?

Nie.

Ten standard jest przeznaczony przede wszystkim dla większych inicjatyw dochodowych.

W małych inicjatywach wystarczy główna notatka i niezbędne materiały.

Nie tworzymy pustych folderów wyłącznie dla zachowania symetrii.

#### 39. Czy można korzystać z Tin AIr bez chmury?

Tak, podstawowe informacje są lokalnymi plikami Markdown i mogą być przeglądane w Obsidianie bez internetu.

Synchronizacja przez Git lub Obsidian Sync jest opcjonalna.

Działanie agentów AI może wymagać dodatkowej infrastruktury, zależnie od wykorzystywanego modelu i konektorów.

#### 40. Czy AI powinno pytać o zgodę na każdą operację?

Nie.

Proste zapisy w jednoznacznie wskazanym kontekście mogą być wykonywane samodzielnie.

Zgoda jest wymagana dla operacji wskazanych w polityce systemu, w szczególności przenoszenia informacji z Inbox, masowej reorganizacji, usuwania i analizy Archiwum.

Celem jest ograniczenie niepotrzebnych pytań bez rezygnowania z kontroli nad ważnymi zmianami.

---

**Tin AIr — Less organizing. More thinking.**