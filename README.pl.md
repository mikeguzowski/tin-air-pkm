# Tin AIr PKM (TAP)

[English](README.md)

Otwórz Obsidiana i zobacz w jednym miejscu zlecenia klientów, własne projekty i prywatne plany. Tin AIr PKM daje solo founderom i twórcom miejsce na decyzje, zadania i notatki związane z każdą inicjatywą. Gdy wracasz do tematu, AI może sięgnąć do kontekstu z pamięci, którą sam zarządzasz.

## Szybki start

Wklej to do **Codexa** albo **Claude Code**.

> Wykonaj instrukcje Quick Start z README pod adresem https://github.com/mikeguzowski/tin-air-pkm. Zacznij od pytań w tym czacie i przy każdej odpowiedzi wyjaśnij, co uruchomi. Potem skonfiguruj Tin AIr lokalnie i sprawdź funkcje, które wybiorę. Jeśli któryś krok wymaga mojego działania w aplikacji, poprowadź mnie przez niego.

Agent zapyta, czy chcesz korzystać z wyszukiwania w samym Obsidianie, czy także szukać notatek przez AI. Wyszukiwanie przez AI po słowach uruchamia lokalny serwer MCP. Wyszukiwanie także po znaczeniu pobiera model i buduje indeks na Twoim urządzeniu. Drugie pytanie dotyczy zadań i planu dnia. Jeśli je wybierzesz, agent pomoże włączyć TaskNotes, a przy wybranym połączeniu z AI połączy je z czatem. [Pełna instrukcja Quick Start](README.md#quick-start-instructions-for-the-agent)

Na koniec agent zapyta, czy chcesz od razu coś zapisać w Second Brainie. Możesz podać pomysł, decyzję lub link albo pominąć ten krok. Jeśli wybierzesz zapis przez AI, agent pokaże proponowane miejsce, zapisze treść po Twojej zgodzie, odczyta ją ponownie i poda link lub ścieżkę. W samym Obsidianie poprowadzi Cię przez utworzenie notatki.

Quick Start obejmuje konfigurację MCP w **Claude Code**. Instrukcje projektu wczytuje `CLAUDE.md`. Delegowanie do ról Core wymaga dodania ich w formacie Claude Code. [Konfiguracja Claude Code](README.md#use-tap-with-claude-code)

[Pierwsza godzina po instalacji](docs/first-hour.md#polski) prowadzi od pierwszego prawdziwego planu do synchronizacji, pracy z Routerem, Radaru, Daily Runway i opcjonalnego dostępu zdalnego.

<img src="docs/images/tin-air-local-ai-native-pkm.png" width="360" alt="Tin AIr — zamknięty lokalny obieg informacji w puszce">

## Co to jest Tin AIr PKM

**TAP oznacza Tin AIr PKM**, a PKM to zarządzanie wiedzą osobistą (*Personal Knowledge Management*). Nazwa **Tin AIr** składa się z angielskich nazw sześciu kategorii, według których działa vault.

| Folder | Kiedy go użyć | Przykład |
| --- | --- | --- |
| **`0 Inbox`** | Zapisz materiał od razu, kiedy jeszcze nie wiesz, do czego się przyda. Wróć do niego później samodzielnie lub z Archiwistą. | Link do artykułu, uwaga po rozmowie albo pomysł na film. |
| **`1 Initiatives`** | Daj każdemu aktywnemu projektowi lub stałemu obszarowi własne miejsce na cel, decyzje i powiązane notatki. | Wdrożenie u klienta w `Income-generating` i rodzinny wyjazd w `Personal`. |
| **`2 Resources`** | Przechowuj materiały, po które możesz sięgnąć w wielu projektach. Powiąż je linkami z inicjatywami, w których pomagają. | Checklista rozmowy z klientem, której używasz w kilku zleceniach. |
| **`3 Notes`** | Zapisuj własne przemyślenia, wersje robocze i obserwacje. Tu jest też miejsce na notatki dzienne i dziennik. | Refleksja po tygodniu pracy albo szkic własnego tekstu. |
| **`4 Tasks`** | Prowadź w TaskNotes konkretne działania, które zamierzasz wykonać. Powiąż zadanie z projektem i dodaj termin, gdy jest potrzebny. | „Wyślij klientowi brief w piątek” z linkiem do projektu wdrożenia. |
| **`5 Archive`** | Zachowuj zakończone inicjatywy i dokumenty, do których możesz kiedyś wrócić. | Zamknięte zlecenie wraz z historią decyzji. |

**Każdy aktywny projekt ma swoje miejsce.** Otwierasz `1 Initiatives` i w jednym widoku masz zlecenia klientów, własny produkt i prywatne plany. Każdy projekt ma swój kontekst, zadania do niego prowadzą, a materiały wspólne możesz wykorzystywać w kilku projektach. Gdy projekt się kończy, nadal wiesz, gdzie są jego decyzje i dokumenty.

![Pomysł trafia do Inboxa. Po przejrzeniu przechodzi do Zadań, Notatek, Inicjatyw lub Zasobów. Zamknięte inicjatywy trafiają do Archiwum.](docs/images/folder-flow-pl.png)

[Struktura vaulta i zasady dostępu](TAP%20Second%20Brain/README.md)

## Co zakłada Tin AIr

- **Używasz Obsidiana i masz lokalny vault.** To folder na Twoim urządzeniu, a notatki w nim są plikami Markdown, które edytujesz w Obsidianie.
- **Projekty, notatki i zadania mają ustalone miejsca.** Foldery, linki i kilka właściwości pomagają Tobie i AI znaleźć kontekst projektu. Router i wspólne instrukcje mówią podłączonemu AI, jak z niego korzystać.
- **Ty zarządzasz pamięcią.** Decydujesz, co do niej trafia, gdzie AI może szukać informacji i na jakie zmiany się zgadzasz.

Wyszukiwanie przez AI i TaskNotes wybierasz niezależnie w kreatorze. Synchronizację i dostęp zdalny możesz skonfigurować później. Vault i indeks wyszukiwania są lokalne. Jeśli korzystasz z chmurowego klienta AI, może on przetwarzać otrzymane fragmenty zgodnie ze swoimi ustawieniami.

## Jaki problem rozwiązuje

Przy samodzielnym prowadzeniu biznesu albo budowaniu marki osobistej kontekst jednej sprawy potrafi się rozjechać między czaty, notatki, zadania i pliki projektu. Decyzja o premierze zostaje w rozmowie z AI, szkic jest w osobnej notatce, a następny krok pamiętasz tylko Ty. Po tygodniu albo w nowym czacie trzeba to wszystko odtworzyć.

Tin AIr PKM daje temu kontekstowi trwałe miejsce. **Ty zarządzasz pamięcią w Obsidianie.** Decydujesz, co zapisać, co poprawić i co udostępnić AI. Różne role AI dostają instrukcje, które mówią im, gdzie szukać kontekstu i jak z nim pracować. Decyzję możesz zapisać raz w projekcie, a potem powiązać ją z listą zadań i briefem treści. Kolejny czat może sięgnąć do tego samego źródła.

## Co jasna struktura daje Tobie i AI

Foldery dają Wam wspólny punkt startu. Kiedy mówisz „Ułóż plan premiery dla klienta”, Planista może zacząć od notatki tej inicjatywy, sprawdzić powiązane otwarte zadania i odczytać zapisane terminy. Kiedy pytasz „Z czego mogę skorzystać w newsletterze?”, Archiwista zaczyna od Zasobów i materiałów przypisanych do projektu. AI ma mniej rzeczy do zgadywania, a Ty możesz sprawdzić, skąd bierze się odpowiedź.

Prywatne i dochodowe projekty w jednym miejscu pomagają Ci planować bardziej realistycznie. Ty decydujesz, czy prywatne zobowiązanie ma wpłynąć na plan pracy i jaki kontekst chcesz przekazać. Domyślne wyszukiwanie Core pomija Osobiste, Notatki i Archiwum. Układ folderów pomaga AI trafić we właściwe miejsce, a Ty ustalasz zakres dostępu.

Zacznij od jednego projektu. Załóż mu miejsce w `1 Initiatives`, zapisz cel i aktualną decyzję, a potem podlinkuj najbliższe zadanie. Gdy następnym razem otworzysz czat, poproś o plan dla tego projektu. Masz już do czego wrócić.

## Dla kogo jest

- **Solo founderzy i samodzielni konsultanci** mogą ogarniać zobowiązania wobec klientów, pracę nad produktem i priorytety firmy w jednym kontekście.
- **Osoby budujące markę osobistą** mogą wracać do swoich pomysłów, notatek i doświadczeń, żeby wykorzystać je w newsletterach, artykułach i filmach.
- **Osoby łączące projekty zawodowe ze sprawami osobistymi** mogą przechowywać oba obszary w jednym miejscu i decydować o dostępie AI do każdego z nich.

## Jak AI korzysta z Second Braina

Obsidian jest miejscem pracy z vaultem. TaskNotes nadaje zadaniom wspólny format. Lokalny MCP łączy klienta AI z vaultem i TaskNotes. Router dobiera do polecenia rolę lub procedurę, a instrukcje mówią AI, jak pracować na tej architekturze informacji. Zasady dostępu i akceptacji zmian nadal obowiązują.

![Dajesz polecenie w Codexie albo Claude Code. Router dobiera instrukcję roli. MCP korzysta z vaulta Obsidiana i TaskNotes. Ty zarządzasz wiedzą i akceptujesz zmiany.](docs/images/ai-architecture-pl.png)

| Rola w Core | W czym pomaga |
| --- | --- |
| **Archiwista** | Porządkuje Inbox, odzyskuje przydatną wiedzę i wiąże ją z właściwą inicjatywą. |
| **Planista** | Układa wykonalny dzień lub tydzień na podstawie zadań, celów i ograniczeń. Proponuje priorytety i pierwszy krok. |
| **Architekt** | Sprawdza konfigurację, routing oraz procedury tworzenia i aktualizowania ról. |

## Przykładowe scenariusze

| Scenariusz | Przykładowe polecenie | Wynik |
| --- | --- | --- |
| **Premiera produktu obok pracy dla klientów** | „Ułóż plan tygodnia na podstawie notatek z premiery i otwartych zadań. Mam sześć godzin.” | Priorytety, wskazanie trudnego wyboru przy konflikcie i konkretny pierwszy krok. Istniejące terminy pozostają zapisane zgodnie z Twoimi ustaleniami. |
| **Materiały do ważnego wydania newslettera lub filmu** | „Odzyskaj wiedzę z notatek tej inicjatywy. Wyciągnij trzy warte rozwinięcia pomysły i pokaż źródło każdego.” | Krótka lista tematów, linki do źródeł i propozycja ujęcia każdego pomysłu. |
| **Powrót do zaparkowanej oferty lub decyzji produktowej** | „Zaparkuj ten temat. Zapisz, co ustaliliśmy, co jest otwarte i od czego mam zacząć po powrocie.” | Punkt wznowienia w TaskNotes, do którego można wrócić w innym czacie. |
| **Przegląd konfiguracji i zasad pracy AI** | „Zaudytuj architekturę Tin AIr. Sprawdź, z którego vaulta korzystają narzędzia i gdzie są instrukcje planowania i organizowania wiedzy.” | Audyt w trybie odczytu, z konkretnymi ustaleniami i odnośnikami do plików. |

![Na sześć godzin pracy nad premierą Planista odczytuje cele i zadania, proponuje priorytety i czeka na zgodę przed zmianą pól zadania.](docs/images/launch-workflow-pl.png)

## Synchronizacja vaulta

Możesz używać TAP lokalnie. Jeśli chcesz mieć swoje notatki na kilku urządzeniach, [porównanie Obsidian Sync i GitHuba](docs/sync-decision.md#polski) zbiera różnice i pytania do rozważenia.

## Instalacja Obsidiana

1. Zainstaluj [Obsidiana](https://obsidian.md/download).
2. Pobierz lub sklonuj całe repozytorium. Zachowaj ukryty folder `.obsidian` w `TAP Second Brain`.
3. W Obsidianie wybierz **Open folder as vault / Otwórz folder jako vault** i wskaż `TAP Second Brain`.
4. Jeśli chcesz zarządzać zadaniami w TAP, w zaufanej kopii vaulta otwórz **Ustawienia → Wtyczki społecznościowe → Przeglądaj**. Zainstaluj i włącz **TaskNotes**. Pozostałe dodatki wybierz z listy poniżej.
5. Otwórz [opis metody Tin AIr](TAP%20Second%20Brain/README.md), utwórz notatkę w `0 Inbox` i wypróbuj wyszukiwanie.
6. Jeśli korzystasz z TaskNotes lub integracji MCP, zastosuj ustawienia lokalne opisane poniżej.

Obsidian działa bez MCP. Git, chmura i AI są opcjonalne. Kopia zapasowa powinna istnieć niezależnie od synchronizacji. Repozytorium Git zaczyna się w głównym folderze Tin AIr PKM i obejmuje również vault.

## Struktura vaulta

| Folder | Cel |
|---|---|
| 0 Inbox | Szybkie przechwytywanie myśli i materiałów przed klasyfikacją. |
| 1 Initiatives | Aktywne działania dochodowe i osobiste. |
| 2 Resources | Wiedza wielokrotnego użytku: książki, narzędzia, pomysły, wiedza. |
| 2 Resources/_System | Agenci i szablony systemowe w folderze Templates. |
| 3 Notes | Notatki i dziennik w podfolderze `Journal`. |
| 4 Tasks | Zadania TaskNotes; obecne ustawienie: 4 Tasks/Tasks. |
| 5 Archive | Zakończone i nieaktywne materiały. |
| .obsidian | Ustawienia, wtyczki, wygląd i skróty. |

Notatka dzienna: `3 Notes/Journal/YYYY-MM-DD.md`, szablon `2 Resources/_System/Templates/Daily Note.md`. Rdzeń ma m.in. wyszukiwanie, graf, linki zwrotne, Canvas, właściwości, Bases, zakładki, przestrzenie robocze i odzyskiwanie plików. Obsidian Sync i Publish są wyłączone w zapisanej konfiguracji.

## Wtyczki Obsidiana

Lista pokazuje wtyczki użyte do przygotowania ustawień. Publiczna kopia zawiera ustawienia, a pakiety wtyczek i motywów instalujesz z katalogu Obsidiana. Podane wersje opisują sprawdzaną lokalną kopię.

| Wtyczka | Wersja w TAP | Cel |
|---|---|---|
| QuickAdd | 2.28.0 | Szybkie dodawanie notatek i uruchamianie makr. |
| Local REST API with MCP | 5.3.0 | Lokalny REST API i MCP vaulta; osobna integracja od serwera w folderze MCP. |
| Templater | 2.25.1 | Szablony i skrypty tworzące treść notatek. |
| Quick Explorer | 0.2.21 | Szybka nawigacja po folderach i sąsiednich plikach. |
| Folders to Graph | 1.2.0 | Widok grafu uwzględniający strukturę folderów. |
| Trash Explorer | 1.2.4 | Przeglądanie i odzyskiwanie plików z kosza vaulta. |
| TaskNotes | 5.2.0 | Zadania jako notatki, kalendarz, pomodoro, śledzenie czasu i API. |

W Quick Start do pracy z zadaniami używamy TaskNotes. Pozostałe dodatki są opcjonalne.

## Skróty klawiszowe

Pełny wykaz wraz z historycznymi wpisami i konfliktami: [docs/skroty-klawiszowe.md](docs/skroty-klawiszowe.md).

| Skrót Windows | Działanie |
|---|---|
| Ctrl+Spacja | Paleta poleceń |
| Alt+N | Menu QuickAdd |
| Alt+V | Dodanie wpisu do Quick Notes w Inboxie |
| Alt+A | Utworzenie szkicu newslettera w Inboxie |
| Ctrl+N | Nowa notatka z unikalną nazwą (core: zk-prefixer) |
| Alt+O lub Alt+' | Szybkie otwieranie notatek |
| Ctrl+F lub Alt+F | Szukanie w notatce |
| Ctrl+Shift+F, Ctrl+E lub Alt+E | Wyszukiwanie w vaulcie |
| Ctrl+R | Szukanie i zamiana |
| Alt+D | Notatka dzienna |
| Alt+B | Wstawienie szablonu Templater |
| Alt+X | Pokaż bieżący plik w eksploratorze |
| Alt+W / Alt+S | Poprzedni / następny plik w Quick Explorer |
| Alt+Z | Przeglądanie vaulta w Quick Explorer |
| Alt+← / Alt+→ | Wstecz / dalej |
| Alt+/ | Ustawienia |
| Alt+, | Właściwości bieżącej notatki |
| Alt+Q | Wczytanie przestrzeni roboczej |

Na macOS `Mod` odpowiada Cmd.

## MCP i dostęp zdalny

Dołączony serwer MCP łączy klienta AI z vaultem `TAP Second Brain`. Dokumentacja obejmuje konfigurację klienta, API TaskNotes i indeksowanie. Opcje zdalnej pracy opisuje przewodnik po instalacji. [Konfiguracja MCP](MCP/README.md) · [Dostęp zdalny](docs/first-hour.md#5-kontynuuj-pracę-z-telefonu-lub-drugiego-komputera)

## Konfiguracja vaulta i ustawienia lokalne

- Nowe notatki, szybkie zapiski i szkice QuickAdd trafiają do `0 Inbox`. Załączniki trafiają do `2 Resources/_System/Attachments`, a Obsidian Templates i Templater używają `2 Resources/_System/Templates`.
- TaskNotes zapisuje zadania w `4 Tasks/Tasks` i korzysta z `5 Archive/Tasks` przy archiwizacji. Ustaw status początkowy `open`. Jeśli łączysz TaskNotes z AI, zachowaj dotychczasowy port tego vaulta. Dla świeżej konfiguracji wybierz `8080`, jeśli jest wolny. Token wklej do lokalnego pliku zgodnie z Quick Startem. [Instrukcja połączenia](README.md#set-up-what-the-user-chose)
- Repozytorium pomija lokalne dane TaskNotes i Local REST API, stan integracji synchronizacji, indeks wyszukiwania i kosz.

## Stan wydania

Core obejmuje vault startowy, przykładowe dane, Router, trzy role i serwer MCP. Wyniki prób, zawartość pakietu i licencje znajdziesz w dokumentacji wydania. [Checklista](docs/core-release.md) · [Przegląd zawartości](docs/release-audit.md)

## Licencje

Oryginalna dokumentacja i materiały startowe TAP są na licencji **CC BY-NC 4.0**. Oryginalny kod MCP i skrypty są na licencji **PolyForm Noncommercial 1.0.0**. [Zakres i pełne teksty licencji](LICENSE.md)

## Codex i opcjonalna integracja globalna

Otwórz główny katalog TAP jako zaufany projekt Codexa. Instrukcja projektu i zarejestrowane role Core obowiązują także po odmowie integracji globalnej. Przy instalacji i po aktualizacji możesz uruchomić w terminalu `node MCP/integrate-codex.mjs`. Polecenie pokaże aktywną ścieżkę w CODEX_HOME i dokładną różnicę. Dopiero po wpisaniu `yes` zaktualizuje zarządzany blok i poda ścieżkę kopii istniejącego pliku. Odmowa i brak terminala pomijają zapis. Szczegóły w [Quick Start](README.md#use-tap-with-codex).

**PS** Zarządzam kilkoma biznesami, a wszyscy moi agenci AI, którzy wspierają mnie w sprzedaży, finansach, marketingu i planowaniu, działają na bazie Tin AIr.

Jeśli chcesz zbudować podobny zespół agentów dla swojej firmy, dostosować Tin AIr do swoich potrzeb lub stworzyć na jego bazie coś nowego, napisz do mnie na [tinair@michalguzowski.pl](mailto:tinair@michalguzowski.pl) i opowiedz, co chcesz osiągnąć.
