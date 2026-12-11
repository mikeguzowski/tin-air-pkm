# Vault sync decision / Decyzja o synchronizacji

## English

**Status: open.** TAP works with local files. Choose a sync mechanism based on how you want to use your own vault. The public TAP repository distributes the starter and its updates.

| Option | Useful when | What to decide |
| --- | --- | --- |
| Obsidian Sync | You want the same vault on desktop and mobile with syncing integrated into Obsidian. | Subscription, devices, which attachments and settings to sync, and secure storage of the end-to-end encryption password. [Obsidian Sync](https://obsidian.md/sync) · [Encryption and recovery](https://obsidian.md/help/sync/security) |
| Git with a private GitHub repository | You want an explicit history of file changes and already work with commits. | When and how to commit, how to handle concurrent edits and attachments, which devices are practical, and which local files must stay outside the history. [About Git](https://docs.github.com/en/get-started/using-git/about-git) · [Repository visibility](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories#about-repository-visibility) |
| Local vault with backups | You mostly use one device and need recovery more than cross-device sync. | Backup frequency, location, and how to test a restore. |

**A sensible starting point to consider:** keep the public TAP template on GitHub and sync your own vault separately if you need it. Pick one primary sync mechanism for your notes. Test simultaneous edits, a task change and restoration of a file in a small test vault before switching your main one.

## Polski

**Status: do decyzji.** TAP działa na lokalnych plikach. Mechanizm synchronizacji wybierasz dla własnego vaulta. Publiczne repozytorium TAP służy do udostępniania szablonu i jego aktualizacji.

| Opcja | Kiedy pasuje | Co ustalić |
| --- | --- | --- |
| Obsidian Sync | Chcesz mieć ten sam vault na komputerze i telefonie, z synchronizacją w Obsidianie. | Koszt subskrypcji, urządzenia, zakres załączników i ustawień oraz bezpieczne przechowywanie hasła szyfrowania end-to-end. [Obsidian Sync](https://obsidian.md/sync) · [Szyfrowanie i odzyskiwanie](https://obsidian.md/help/sync/security) |
| Git z prywatnym repozytorium na GitHubie | Chcesz mieć historię zmian plików i na co dzień pracujesz z commitami. | Kiedy wykonywać commity, jak obsłużyć równoległe zmiany i załączniki, na jakich urządzeniach to zadziała i które pliki muszą pozostać poza historią. [Jak działa Git](https://docs.github.com/en/get-started/using-git/about-git) · [Widoczność repozytorium](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories#about-repository-visibility) |
| Lokalny vault z kopiami zapasowymi | Pracujesz głównie na jednym urządzeniu, a zależy Ci przede wszystkim na odzyskaniu plików. | Częstotliwość kopii, miejsce przechowywania i próbę odtworzenia. |

**Wariant do rozważenia:** publiczny szablon TAP trzymamy na GitHubie, a własny vault synchronizujesz osobno, jeśli tego potrzebujesz. Wybierz jeden główny mechanizm synchronizacji notatek. Na testowym vaulcie sprawdź równoległą edycję, zmianę zadania i odzyskanie pliku, zanim przełączysz swój główny vault.
