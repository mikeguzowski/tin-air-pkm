# Lokalny MCP dla TAP

Oryginalny kod serwera, skrypty i testy są objęte PolyForm Noncommercial 1.0.0. [Zakres licencji TAP](../LICENSE.md)

Serwer TAP `2.6.0-tap.1` zawiera narzędzia plikowe, wyszukiwanie, routing ról i opcjonalny adapter TaskNotes. Domyślny vault to `../TAP Second Brain` względem pliku `server.mjs`. Rejestr źródeł w `2 Resources/_System/Source Registry.md` jest opcjonalny.

## Instalacja

[Quick Start](../README.md#quick-start-instructions-for-the-agent) prowadzi przez instalację w czacie. Po wybraniu połączenia z AI potrzebujesz Node.js 24 lub nowszego, pnpm i klienta MCP, np. Codexa albo Claude Code. Agent instaluje zależności z lockfile'a poleceniem `pnpm --dir MCP install --frozen-lockfile --ignore-scripts`. Do testu z katalogu głównego służy `node --test MCP/test/core.test.mjs`.

- Ustaw `MCP_SEARCH_MODE=lexical`, aby wyszukiwać po tytułach, ścieżkach i treści bez użycia modelu.
- Ustaw `MCP_SEARCH_MODE=hybrid` i `MCP_DOWNLOAD_MODEL=1`, aby wyszukiwać także po znaczeniu. Serwer pobierze model `Xenova/paraphrase-multilingual-MiniLM-L12-v2` do `models/` przy pierwszym użyciu i wykona indeksowanie lokalnie. Gdy model jest niedostępny, działa wyszukiwanie po słowach.
- Ustaw `MCP_ENABLE_TASKNOTES=0`, jeśli klient AI nie ma mieć narzędzi do zadań, lub `1`, by je włączyć i połączyć z TaskNotes w wybranym vaultcie.

Indeks SQLite zawiera treść notatek. Traktuj go jak dane vaulta.

## Podłączenie klienta MCP

W kliencie obsługującym stdio dodaj pełną ścieżkę do `node`, argument z pełną ścieżką do `MCP/server.mjs` i `OBSIDIAN_VAULT` wskazujące wybrany vault. Jeśli włączasz TaskNotes, wpisz tę samą ścieżkę w `MCP/tasknotes.local.json`. [Przykładowa konfiguracja](mcp.example.json)

Klient uruchamia proces i komunikuje się przez stdin/stdout; zwykłe uruchomienie node server.mjs w terminalu będzie czekało na komunikaty JSON-RPC. Sprawdź initialize, tools/list, a następnie odczyt znanej notatki. Nie uruchamiaj dwóch klientów używających tego samego portu API dla różnych vaultów.

## Routing i zakres wyszukiwania

Wywołaj resolve_agent z pełną intencją użytkownika. Narzędzie odczytuje Router.md z połączonego vaulta i zwraca jedną instrukcję przy jednoznacznym dopasowaniu. Domyślne listowanie i indeks pomijają Osobiste inicjatywy, Notatki i Archiwum. Bezpośredni odczyt wskazanego pliku podlega zasadom dostępu w README vaulta.

## TaskNotes

Jeśli chcesz zarządzać zadaniami przez AI, włącz HTTP API w ustawieniach TaskNotes. Zachowaj port skonfigurowany dla tego vaulta. Przy świeżej konfiguracji zacznij od `8080`, jeśli jest wolny. Skopiuj token HTTP API z ustawień TaskNotes do pola `apiToken` w lokalnym, ignorowanym przez Git pliku `MCP/tasknotes.local.json`. Starsze wersje zapisujące token w `.obsidian/plugins/tasknotes/data.json` mogą pominąć to pole. Obsidian z tym vaultem musi być otwarty. Adapter porównuje vault skonfigurowany w MCP ze ścieżką ustawioną dla TaskNotes i ścieżką zwróconą przez jego API. Przy rozbieżności odmawia operacji.

Operacje move i część diagnostyki wymagają Obsidian CLI. Domyślna ścieżka Windows to C:/Program Files/Obsidian/Obsidian.com; alternatywną ustaw przez OBSIDIAN_CLI. Dostępność CLI zależy od instalacji Obsidiana.

## Watcher indeksu

Serwer sam odświeża indeks przy starcie i co 120 sekund. Gdy klient MCP jest zamknięty, opcjonalnie uruchom:

~~~powershell
.\Watch-Index.ps1
~~~

To watcher oparty na okresowym skanowaniu, nie na zdarzeniach systemu plików. Wykonuje --index-only i ponawia po 120 sekundach; nie modyfikuje notatek. Zatrzymanie: Ctrl+C. Przy działającym serwerze drugi watcher zwykle nie jest potrzebny. Nic nie zostało dodane do autostartu ani uruchomione w tle.

## Dostęp z drugiego urządzenia

[Przewodnik pierwszej godziny](../docs/first-hour.md#polski) opisuje zdalną pracę przez Codexa i Claude Code.

## Zakres i weryfikacja

Nie skopiowano node_modules, modeli, baz SQLite, logów, profili osobistych i sekretów. Nowa kopia nie przełącza istniejącego połączenia usługi. Przed użyciem sprawdź instalację zależności, indeksowanie oraz odczyt przez własnego klienta. Funkcje zapisu MCP mogą zmieniać notatki — przyznaj uprawnienia zgodne z własną polityką. Zasady agenta dotyczące Archiwum i Osobistych nie są systemową izolacją dostępu.

Wynik `resolve_agent` wskazuje rolę lub procedurę. Za uruchomienie zarejestrowanego agenta albo odczyt i zastosowanie wskazanej procedury odpowiada klient zgodnie z [Routerem Core](../TAP%20Second%20Brain/2%20Resources/_System/Agenci/_Wspolne/Router.md). Dla instalacji i aktualizacji opcjonalnej integracji globalnej Codexa użyj [tej samej ścieżki zgody](../README.md#use-tap-with-codex).
