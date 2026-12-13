# The first hour with Tin AIr / Pierwsza godzina z Tin AIr

[English](#english) · [Polski](#polski)

## English

Start with one real project after the [Quick Start](../README.md#quick-start-instructions-for-the-agent). You can do this in Obsidian alone. For an AI plan based on your task list, enable both AI search and TaskNotes. Add sync, recurring reports or remote control when they help you use the plan.

### 1. Start with one project and one task

Keep the sample notes while testing. Create an initiative in `1 Initiatives/Income-generating` for one current paid project, or in `1 Initiatives/Personal` for one personal project you explicitly want to work on. Give the initiative a note named after its folder. Record the outcome you want, the latest decision, and any real deadline. Add one or two open tasks in TaskNotes and link them to that initiative. Use `scheduled` for when you intend to act and `due` for the actual deadline.

> Plan my day for [project]. I have 90 minutes. Use the goal and linked open tasks. Give me the first action and flag any deadline. Keep TaskNotes unchanged.

Check that the Planner chose the intended project and linked back to real tasks. If the context is wrong, correct the project note or task link so the next chat starts with that correction.

### 2. Choose sync for your own vault

Use the [sync decision note](sync-decision.md#english) to pick one primary mechanism. A single-device setup can stay local with backups. For several devices, compare Obsidian Sync with a private GitHub repository. Test two-device edits and recovery on sample data before bringing in everything. Keep your personal vault and the public TAP template separate.

### 3. Make the client check the Router

- **Codex** uses the repository's [project instructions](../AGENTS.md). **Claude Code** imports the same instructions through [CLAUDE.md](../CLAUDE.md). Start in the repository root with the TAP MCP server configured. Ask “plan my day” once and verify that the client resolves it to Planner. [Claude Code project instructions](https://code.claude.com/docs/en/memory)
- **ChatGPT on the web** can use a project with an instruction and the Core's `Router.md` and `Standard.md` as project sources. Add the public instruction files for the roles you want to use, such as the Planner's AGENT.md and TaskNotes.md. If no TAP app is connected, this setup can pick a role from the uploaded rules and reason over sources you supply in the chat. [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- **Live vault access from ChatGPT web** requires a compatible connected MCP app and account or workspace permissions. ChatGPT web connects to remote MCP servers. The starter TAP server is local stdio. Set this up separately if you need it, using a supported secured connection and verifying both `resolve_agent` and the selected vault through `tasknotes_health`. TAP does not ship a ready-to-install public ChatGPT app. [Custom MCP connections in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

For the optional ChatGPT Project, paste this in **Project settings → Instructions**:

> For each new Tin AIr request, call the TAP app's `resolve_agent` with the full intent if the tool is available. If it is unavailable, use the project's Router.md and follow the selected role only when its instruction is available. Verify that the connected vault is the intended one before reading or updating live tasks. Without a verified connection, work only with the project sources and information I supply in this chat. Tell me when access is missing.

### 4. Try Radar and Daily Runway before scheduling

**Task Radar** answers “what is on my plate?” **Daily Runway** turns that list into “what should I do first?” Run both as one manual request at first:

> Planner, prepare today's Task Radar and Daily Runway in my local time. List open tasks scheduled for today, use due dates to show deadlines and overdue items separately, and list open parked tasks using the exact `tin-park` tag. Link each item to its task. Then suggest up to three priorities and one first action for my available time. Report unavailable sources separately from confirmed empty results. Keep TaskNotes unchanged and show the result in chat.

If it helps, ask the agent to save the brief to `2 Resources/Daily Runway/YYYY-MM-DD.md`. Approve the section it may update, and keep daily logs out of the task register. Add a content or project radar only when you can name its source and the decision it should support. Connect calendars or email separately if you want them included.

Once the manual run works, use **Scheduled** in the ChatGPT desktop app if your setup offers it. Select the local TAP project and reuse the verified prompt. Choose your own time and time zone, keep the host and app available for local files, and verify that the first run used the right vault. One scheduled morning brief is enough to start. [Scheduled tasks](https://learn.chatgpt.com/docs/automations)

### 5. Continue from your phone or another computer

- **Codex:** In ChatGPT desktop, open **Settings → Connections → Control this Mac or PC** and pair your phone with the QR code. On the phone, choose the connected computer and the TAP project. Keep the desktop app running on an awake, online host. [Codex remote connections](https://learn.chatgpt.com/docs/remote-connections)
- **Claude Code:** From the trusted TAP checkout, run `/remote-control` in the existing local Claude Code session. Use the displayed link or QR code to continue from your browser or phone. The original process must remain running. [Claude Code Remote Control](https://code.claude.com/docs/en/remote-control)

Try the read-only Planner request from the remote session, then confirm that it still reads the same TaskNotes vault.

## Polski

Po przejściu [Quick Start](../README.md#quick-start-instructions-for-the-agent) zacznij od jednego prawdziwego projektu. Możesz to zrobić w samym Obsidianie. Jeśli chcesz, by AI ułożyło plan na podstawie listy zadań, włącz wyszukiwanie przez AI i TaskNotes. Synchronizację, cykliczne raporty i dostęp zdalny możesz dodać, gdy pomagają Ci korzystać z planu.

### 1. Zacznij od jednego projektu i zadania

Przy próbie zachowaj przykładowe notatki. Załóż inicjatywę w `1 Initiatives/Income-generating` dla jednego projektu biznesowego albo w `1 Initiatives/Personal` dla projektu prywatnego, nad którym świadomie chcesz pracować z AI. W notatce o nazwie folderu zapisz oczekiwany wynik, ostatnią decyzję i rzeczywisty termin, jeśli go masz. Dodaj w TaskNotes jedno lub dwa otwarte zadania i powiąż je z inicjatywą. `scheduled` mówi, kiedy planujesz się tym zająć, a `due` oznacza termin wykonania.

> Zaplanuj mój dzień dla [nazwa projektu]. Mam 90 minut. Oprzyj się na celu i powiązanych otwartych zadaniach. Podaj pierwszy krok i wskaż ważne terminy. Zachowaj zadania w TaskNotes bez zmian.

Sprawdź, czy Planista sięgnął do właściwego projektu i podlinkował realne zadania. Jeśli zgubił kontekst, popraw notatkę projektu lub jego powiązanie z zadaniem. Wtedy kolejny czat zacznie od uzupełnionych danych.

### 2. Wybierz synchronizację własnego vaulta

Korzystasz z jednego urządzenia? Możesz zostać przy lokalnych plikach i kopiach zapasowych. Jeśli pracujesz na kilku urządzeniach, skorzystaj z [porównania Obsidian Sync i prywatnego repo GitHub](sync-decision.md#polski). Wybierz jeden mechanizm i sprawdź na przykładach zmianę pliku z dwóch urządzeń oraz odzyskanie poprzedniej wersji. Publiczny szablon TAP i Twój prywatny vault to osobne miejsca.

### 3. Ustaw sprawdzanie Routera przez klienta

- **Codex** ma w repozytorium instrukcję [AGENTS.md](../AGENTS.md), a **Claude Code** odczytuje tę samą instrukcję przez [CLAUDE.md](../CLAUDE.md). Otwórz klienta w głównym folderze TAP z działającym MCP. Poproś o plan dnia i sprawdź, czy Router wybierze Planistę. [Instrukcje projektu w Claude Code](https://code.claude.com/docs/en/memory)
- **ChatGPT w przeglądarce** może mieć Projekt Tin AIr. Dodaj jako źródła pliki Core `Router.md` i `Standard.md`, a w ustawieniach Projektu zapisz instrukcję poniżej. Dodaj też publiczne instrukcje ról, których chcesz używać, np. AGENT.md i TaskNotes.md Planisty. Bez połączonej aplikacji TAP ChatGPT może wybrać rolę z przekazanych reguł i pracować na udostępnionych materiałach. [Projekty w ChatGPT](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- **Dostęp do rzeczywistego vaulta z ChatGPT web** wymaga zgodnej aplikacji MCP i uprawnień konta lub workspace. ChatGPT web łączy się ze zdalnym MCP, a starter TAP działa lokalnie przez stdio. To osobna integracja. Po jej skonfigurowaniu sprawdź `resolve_agent` i ścieżkę vaulta przez `tasknotes_health`. TAP nie zawiera gotowej publicznej aplikacji ChatGPT do zainstalowania. [Własne połączenia MCP w ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

Instrukcja do wklejenia w **Ustawienia projektu → Instrukcje**:

> Przy każdym nowym poleceniu dotyczącym Tin AIr przekaż jego pełną intencję do `resolve_agent` w aplikacji TAP, jeśli narzędzie jest dostępne. W pozostałych przypadkach korzystaj z Router.md dodanego do Projektu i stosuj wybraną rolę, jeśli masz jej instrukcję. Przed odczytem lub zmianą zadań potwierdź, że masz dostęp do właściwego vaulta. Bez zweryfikowanego połączenia pracuj na źródłach Projektu i informacjach, które Ci podam. Powiedz mi, którego dostępu brakuje.

### 4. Wypróbuj Radar i Daily Runway

**Radar zadań** zbiera rzeczy, które wymagają uwagi. **Daily Runway** zamienia tę listę w odpowiedź na pytanie „od czego zaczynam?”. Na początek uruchom oba ręcznie jednym poleceniem:

> Planista, przygotuj na dziś Radar zadań i Daily Runway w mojej lokalnej strefie czasowej. Pokaż otwarte zadania zaplanowane na dziś. Osobno pokaż terminy i zaległości według pola due oraz otwarte zaparkowane sprawy z dokładnym tagiem `tin-park`. Podlinkuj zadania. Zaproponuj do trzech priorytetów i jeden pierwszy krok na dostępny czas. Oznacz brak dostępu osobno od potwierdzonego zera wyników. Pokaż wynik w czacie i zachowaj zadania bez zmian.

Jeśli raport się przydaje, poproś o zapis w `2 Resources/Daily Runway/YYYY-MM-DD.md` i wskaż sekcję, którą może aktualizować. Kolejny radar, np. treści lub projektów, ma sens, gdy potrafisz wskazać źródło i decyzję, którą raport ma ułatwiać. Poczta i kalendarz wymagają osobnego podłączenia.

Gdy ręczny raport działa, możesz dodać go w **Scheduled** w aplikacji ChatGPT na komputerze, jeśli opcja jest dostępna. Wskaż lokalny projekt TAP i użyj sprawdzonego polecenia. Wybierz porę i strefę czasową, zostaw dostępny komputer i aplikację, a w pierwszym przebiegu potwierdź właściwy vault. Na początek wystarczy jeden poranny raport. [Zadania zaplanowane](https://learn.chatgpt.com/docs/automations)

### 5. Kontynuuj pracę z telefonu lub drugiego komputera

- **Codex:** w aplikacji ChatGPT na komputerze otwórz **Settings → Connections → Control this Mac or PC** i sparuj telefon kodem QR. Na telefonie wybierz ten komputer i projekt TAP. Komputer musi być wybudzony i podłączony do sieci, a aplikacja ma działać. [Zdalne połączenia Codexa](https://learn.chatgpt.com/docs/remote-connections)
- **Claude Code:** w istniejącej lokalnej sesji w zaufanym folderze TAP wpisz `/remote-control`. Otwórz wyświetlony link lub zeskanuj QR. Lokalna sesja musi dalej działać. [Remote Control w Claude Code](https://code.claude.com/docs/en/remote-control)

Na telefonie albo drugim komputerze powtórz odczytowy test z Planistą i upewnij się, że klient nadal korzysta z tego samego vaulta TaskNotes.
