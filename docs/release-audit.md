# First-release content and license review

Initial review on 2026-12-09. Release content rechecked on 2026-12-11.

## First commit

- Include TAP documentation, Core instructions, the three project-scoped Codex role definitions, synthetic examples, task views, final graphics, MCP source, examples, tests and the lockfile. Include the starter settings for Folders to Graph, QuickAdd and Templater.
- Keep installed plugins, themes, npm packages, model files and the old tunnel outside Git. The Quick Start directs the reader to install TaskNotes from the Obsidian catalog. Other plugins can be added there as needed.
- Keep private notes and archives, caches, credentials, machine-specific configurations, legacy private templates and older artwork drafts outside the public commit. Empty starter folders remain available in the checkout.

## Obsidian components reviewed

| Component | Local version | Observed upstream license | Evidence |
| --- | --- | --- | --- |
| Folders to Graph | 1.2.0 | MIT | [Version license](https://github.com/ratibus11/folders2graph/blob/1.2.0/LICENSE) |
| Local Backup | 0.2.5 | MIT | [Version license](https://github.com/velviagris/obsidian-local-backup/blob/0.2.5/LICENSE) |
| Local REST API with MCP | 5.3.0 | MIT | [Version license](https://github.com/coddingtonbear/obsidian-local-rest-api/blob/5.3.0/LICENSE) |
| Tasks | 8.4.0 | MIT | [Version license](https://github.com/obsidian-tasks-group/obsidian-tasks/blob/8.4.0/LICENSE) |
| Trash Explorer | 1.2.4 | MIT | [Version license](https://github.com/proog/obsidian-trash-explorer/blob/1.2.4/LICENSE) |
| Quick Explorer | 0.2.21 | ISC | [Version license](https://github.com/pjeby/quick-explorer/blob/0.2.21/LICENSE) |
| QuickAdd | 2.28.0 | MIT | [Version license](https://github.com/chhoumann/quickadd/blob/2.28.0/LICENSE) |
| TaskNotes | 4.15.0 | MIT | [Version license](https://github.com/callumalpass/tasknotes/blob/4.15.0/LICENSE) |
| Templater | 2.25.1 | AGPL-3.0-only | [Version package metadata](https://github.com/SilentVoid13/Templater/blob/2.25.1/package.json) |
| YTranscript | 1.4.0 | MIT | [Version license](https://github.com/lstrzepek/obsidian-yt-transcript/blob/1.4.0/LICENSE) |
| GitHub Theme | 1.1.6 | MIT | [Version license](https://github.com/krios2146/obsidian-theme-github/blob/1.1.6/LICENSE) |
| Minimal | 7.7.19 | MIT | [Version license](https://github.com/kepano/obsidian-minimal/blob/7.7.19/LICENSE) |
| Pure | 0.1.7 | MIT upstream | [Default branch only](https://github.com/lychileng/Obsidian-Theme-Pure/blob/HEAD/LICENSE) |
| Chime | 1.4.42 | MIT upstream | [Default branch only](https://github.com/Bluemoondragon07/chime-theme/blob/HEAD/LICENSE) |

The five enabled MIT plugin copies were compared with same-version release assets. Their main.js contents differed even after normalizing line endings. The review did not establish the provenance of those installed copies. The starter therefore uses official plugin installation instead of repackaging the installed binaries.

The local MCP install contained 53 package/version pairs. Their metadata includes MIT, ISC, BSD, Apache-2.0 and Blue Oak terms. The Windows sharp package declares Apache-2.0 and LGPL-3.0-or-later. TAP ships dependency declarations and the lockfile; it leaves installed packages outside Git.

## TAP Core license

The TAP release includes its own MCP source. The original implementation was developed for Tin AIr's local workflow and later adapted for the public Core. Version `2.6.0-tap.1` ships the general vault, search, routing and TaskNotes tools from the 2.6.0 baseline. Dependency packages continue to be installed separately from the lockfile.

An isolated release copy passed dependency installation from the lockfile, Core routing, word search and a model download followed by semantic search. A separate Codex profile confirmed that project configuration is skipped before trust and that Codex starts MCP and finds the Core entry note after trust. This exposed and fixed a race between initial indexing and the first search.

The starter vault opened in an isolated Obsidian 1.15.1 profile. TaskNotes 5.2.0 ran on a separate loopback port. Its token moved to Obsidian SecretStorage, so Core now accepts an explicit token in the ignored local adapter file and retains the legacy fallback. Codex verified the returned vault path, read the two open example tasks and resolved Archivist, Planner and Architect with their source notes. Claude Code 2.1.341 reported pending approval and then confirmed the MCP connection after approval in a disposable client profile. The Claude check covered the connection without a signed-in model conversation.

The owner approved CC BY-NC 4.0 for original documentation and starter materials and PolyForm Noncommercial 1.0.0 for original MCP software and scripts. The repository includes both official license texts and a scope notice. [TAP license scope and texts](../LICENSE.md)

The release review aligned both READMEs on the starter scope, setup options, TaskNotes and what is verified. The Git candidate scan found no protected notes beyond empty directory placeholders and no matches for the credential patterns, personal Windows paths or private names checked. The public installation can obtain plugins and themes directly from Obsidian.
