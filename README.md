# Tin AIr PKM (TAP)

[Polski](README.pl.md)

See your client work, your own projects and your personal plans in one workspace. Tin AIr PKM gives solo founders and creators a place in Obsidian for the decisions, tasks and notes that go with each project. When you return to a topic, the AI can pick up the context from the memory you manage.

## Quick Start

Paste this into **Codex** or **Claude Code**.

> Follow the Quick Start in the README at https://github.com/mikeguzowski/tin-air-pkm. Start with the setup questions in this chat, explain what each choice enables, then configure Tin AIr locally and verify the features I choose. Guide me through any app steps that need my interaction.

[Read the complete Quick Start instructions](#quick-start-instructions-for-the-agent)

[First hour after setup](docs/first-hour.md#english)

<img src="docs/images/tin-air-local-ai-native-pkm.png" width="360" alt="Tin AIr — a sealed tin with a local information loop">

## What Tin AIr PKM is

**TAP means Tin AIr PKM.** PKM is personal knowledge management. The name **Tin AIr** comes from the six categories that organize the vault. Each category answers a different question about your work.

| Folder | When to use it | Example |
| --- | --- | --- |
| **`0 Inbox`** | Capture something quickly when you are still deciding where it belongs. Review it later, yourself or with the Archivist. | A link to an article, a thought after a call or an idea for a video. |
| **`1 Initiatives`** | Give each active project or ongoing responsibility a home. Keep its goals, decisions and relevant notes together. | A paid client launch in `Income-generating` and a family trip in `Personal`. |
| **`2 Resources`** | Save reference material you might use across projects. Link to it from wherever it is useful. | A discovery-call checklist you can reuse with several clients. |
| **`3 Notes`** | Write, think and reflect in your own words. This also houses your daily notes and journal. | A daily reflection, a rough draft or a lesson you are still working through. |
| **`4 Tasks`** | Keep actions you have decided to take in TaskNotes. Link a task to its initiative and add a date if one matters. | “Send the launch brief on Friday,” linked to the client launch. |
| **`5 Archive`** | Retain closed initiatives and records you may need later. Move something here when you have retired it. | A delivered engagement and the decisions you want to be able to revisit. |

**Give every active project a home.** Open `1 Initiatives` and you can see your paid engagements, your own product, and your personal plans in one workspace. Each project has a home for its context. Tasks can link back to that home, while reusable material stays in Resources and can serve several projects. When a project ends, its history still has a place.

![A captured idea enters the Inbox. Review sends it to Tasks, Notes, Initiatives, or Resources. Closed initiatives move to Archive.](docs/images/folder-flow-en.png)

[Vault structure and access policy](TAP%20Second%20Brain/README.md)

## What Tin AIr assumes

- **You use Obsidian and keep a local vault.** The vault is a folder on your device. Notes are Markdown files that you can edit in Obsidian.
- **Projects, tasks and notes have agreed places.** Folders, links and a small set of properties give you and the AI the same ways to find project context. The Router and shared instructions tell the connected AI how to work with it.
- **You manage the memory.** You decide what to save, which areas the AI may read, and which changes it may make.

The Quick Start lets you choose AI search and TaskNotes separately. Sync and remote access can be set up later. Local storage and indexing apply to the vault and search. A cloud AI client may process excerpts it receives according to its own settings.

## The problem it solves

When you run a business or build a personal brand on your own, the same work can spread across AI chats, notes, tasks and project files. A launch decision sits in a chat, a draft lives in a note, and the next step stays in your head. Each time you return to the work or open a new chat, you have to reconstruct the context.

TAP gives that context a lasting home. **You manage the memory in Obsidian.** You decide what to save, where to put it, what to keep private, and when information is out of date. Connected AI roles follow shared instructions for finding the relevant sources and using them. For example, an approved decision can live in one project note and be linked from a launch checklist or a content brief. Future chats can pick up the decision from that same source.

## Why the structure helps you and your AI

A clear folder structure gives both of you a starting point. When you say “Plan the client launch,” the Planner can begin with that initiative, pull the linked open tasks and check the recorded deadlines. When you say “Find a source for the newsletter,” the Archivist can start with Resources and the notes linked to the project. The AI has fewer places to guess, and you can see where its answer came from.

Having personal and income-generating projects in the same workspace makes it easier to plan realistically. You can decide whether a private commitment should affect a work plan and share only the relevant constraint. Core excludes personal initiatives, notes and the archive from its default search. The folder structure tells the AI where to look, and you determine what it may access.

Start with one project: give it a home in `1 Initiatives`, write down its goal and current decision, and link its next task. The next time you open a chat, ask for a plan for that project. You can pick up the work from the saved context instead of rebuilding it.

## Who it is for

- **Solo founders and independent consultants** can manage client commitments, product work and business priorities with the decisions that explain them.
- **People building a personal brand** can turn ideas, past notes and project experience into a reusable body of material for articles, newsletters or videos.
- **Anyone managing work and personal commitments in the same workspace** can separate contexts and decide what the AI may read for each request.

## How the AI works with your Second Brain

Obsidian is where you read and edit the vault. If enabled, TaskNotes gives tasks a consistent format and the local MCP connection gives a compatible AI client search and vault tools. Enabling both lets the AI work with TaskNotes as well. The Router selects a role or shared procedure, then loads the relevant instructions and context. Changes follow the access and approval rules of the vault.

![You work in Codex or Claude Code. The Router loads role instructions. MCP tools read the Obsidian vault and TaskNotes. You maintain the vault and approve changes.](docs/images/ai-architecture-en.png)

| Core role | What it helps you do |
| --- | --- |
| **Archivist** | Organize the Inbox, recover useful material and connect it to the relevant initiative. |
| **Planner** | Turn open tasks, constraints and goals into a workable day or week, with priorities and a first action. |
| **Architect** | Review the setup and maintain the rules, routing and procedures that make the system work. |

## Workflows you can run

| Workflow | Example request | What you get |
| --- | --- | --- |
| **Plan a launch week around client commitments** | “Plan my week for this launch. Use the project notes and open tasks. I have six hours available.” | A prioritized plan, a trade-off when there is a conflict, and a first action. Existing dates stay in place until you ask to change them. |
| **Find material for a flagship newsletter or video** | “Recover knowledge from the notes linked to this initiative. Find three ideas worth developing and show the source for each.” | A shortlist with source notes and a proposed angle for each idea. |
| **Pause an offer or product decision and pick it up later** | “Park this topic. Save what we decided, what is unresolved and what I should do first when I come back.” | A point of resumption in TaskNotes that carries the context into a future chat. |
| **Review how your AI workspace is configured** | “Audit Tin AIr architecture. Check which vault the tools use and where the instructions for planning and organizing knowledge live.” | A read-only review of the setup, with specific findings and links to the relevant sources. |

![For a six-hour launch week, the Planner reads goals and tasks, proposes priorities and waits for approval before changing any task fields.](docs/images/launch-workflow-en.png)

## Core documentation

- [Vault structure and access policy](TAP%20Second%20Brain/README.md)
- [Sync choices for your vault](docs/sync-decision.md#english)
- [Router and shared Core instructions](TAP%20Second%20Brain/2%20Resources/_System/Agenci/_Wspolne/START.md)
- [Planner scope and acceptance checks](docs/core-planner.md)
- [MCP configuration reference](MCP/README.md) and [Obsidian shortcuts](docs/skroty-klawiszowe.md)
- [Manual Obsidian setup and optional plugin list](README.pl.md#instalacja-obsidiana) (Polish)

## Quick Start instructions for the agent

### Ask in chat before changing anything

Ask one question at a time in the user's language. Show what each answer does, wait for their choice, then continue.

1. **How do you want to find notes?**
   - **Only in Obsidian.** Open the vault for manual use and Obsidian search. Skip setting up the AI connection and its dependencies.
   - **Ask AI to search by words.** Install dependencies for the included MCP server and connect it locally to this AI client. The AI can search note titles, paths and text. This option skips the search model.
   - **Ask AI to search by words and meaning.** Set up the same local MCP connection and download a multilingual search model on first use. It can find related notes even when they use different words. The index is built on this device. If the model is unavailable, the server falls back to word search.
2. **Do you want tasks and a daily plan in Tin AIr?**
   - **Yes.** Install and enable TaskNotes in this vault for task lists and planning in Obsidian. If you also chose AI search, connect TaskNotes to the local MCP so the AI can read tasks and help plan your day.
   - **No.** Skip TaskNotes setup for this installation. If you chose AI search, the connection will offer note and routing tools without task tools.

### Set up what the user chose

Use the steps below, ordinary package-manager commands and direct edits to local configuration files. Skip Setup.ps1, Configure.ps1 and the watcher on this guided path. The optional Codex integration has its own command below. Keep changes local to this checkout.

1. **Find the checkout.** Reuse the local TAP checkout if it already exists. Otherwise run `git clone https://github.com/mikeguzowski/tin-air-pkm.git` and work from the new checkout's root. If the user explicitly supplied an alternate TAP repository, use that URL. Confirm that `MCP/server.mjs`, `MCP/pnpm-lock.yaml` and `TAP Second Brain/.obsidian` are there. The repository root and the Obsidian vault are different folders.
2. **Check the prerequisites and install the chosen dependencies.** The vault uses Obsidian desktop. For either AI search option, also check `node --version` and `pnpm --version`. The MCP server requires Node.js 24 or later and pnpm for dependency installation. Identify any missing prerequisite and help the user resolve it. For AI search, run this from the repository root:

   ```text
   pnpm --dir MCP install --frozen-lockfile --ignore-scripts
   ```

3. **Open the vault in Obsidian.** Choose **Open folder as vault** and select `TAP Second Brain`. If the user chose tasks, guide them through **Settings → Community plugins**. Obsidian asks the user to trust the vault and turn on community plugins before installing **TaskNotes** from **Browse**. Enable TaskNotes and set its task folder to `4 Tasks/Tasks`, its archive folder to `5 Archive/Tasks` and the initial status to `open`. If the user also chose AI search, open **HTTP API** in the TaskNotes settings. Enable it and keep the port already configured for this vault. Use `8080` for a fresh setup if it is free. If another service occupies that port, propose an available port for this vault and wait for confirmation. Configure the token in Obsidian without pasting it into the chat. Reload TaskNotes or reopen this vault after changing the API setting or port. [Obsidian community plugins](https://obsidian.md/help/community-plugins) · [TaskNotes HTTP API](https://tasknotes.dev/obsidian/HTTP_API/)
4. **Link TaskNotes to MCP if the user chose both.** Create or update `MCP/tasknotes.local.json` as shown below. Substitute the absolute vault path and the exact port from Obsidian. The file is local and Git-ignored. Use forward slashes in paths on Windows. Have the user copy the HTTP API token from TaskNotes settings directly into `apiToken` in this file. Older versions that store it in the plugin's `data.json` can omit `apiToken`. Keep the token out of the chat and terminal output.

   ```json
   {
     "vaultPath": "/absolute/path/Tin AIr PKM/TAP Second Brain",
     "port": 8080,
     "apiToken": "<paste the local TaskNotes HTTP API token here>"
   }
   ```

5. **If the user chose AI search, configure and start the included MCP server.** Use absolute paths to `node`, this checkout's `MCP/server.mjs` and this checkout's vault. Merge the entry into the project configuration and preserve existing servers. Load the configuration in the local client session so the client starts the process. The server communicates over stdio. The port in step 3 is for TaskNotes.

   The examples show word search with no task tools. For search by meaning, set `MCP_SEARCH_MODE` to `hybrid` and add `MCP_DOWNLOAD_MODEL` with the value `1`. Set `MCP_ENABLE_TASKNOTES` to `1` only if the user chose to connect TaskNotes. Use strings for these settings.

   **Codex** — in the trusted checkout's `.codex/config.toml`:

   ```toml
   [mcp_servers.tin_air]
   command = "/absolute/path/to/node"
   args = ["/absolute/path/Tin AIr PKM/MCP/server.mjs"]

   [mcp_servers.tin_air.env]
   OBSIDIAN_VAULT = "/absolute/path/Tin AIr PKM/TAP Second Brain"
   MCP_SEARCH_MODE = "lexical"
   MCP_ENABLE_TASKNOTES = "0"
   ```

   **Claude Code** — in `.mcp.json` at the checkout root:

   ```json
   {
     "mcpServers": {
       "tin_air": {
         "type": "stdio",
         "command": "/absolute/path/to/node",
         "args": ["/absolute/path/Tin AIr PKM/MCP/server.mjs"],
         "env": {
           "OBSIDIAN_VAULT": "/absolute/path/Tin AIr PKM/TAP Second Brain",
           "MCP_SEARCH_MODE": "lexical",
           "MCP_ENABLE_TASKNOTES": "0"
         }
       }
     }
   }
   ```

   If Codex skips the local configuration, ask the user to mark this checkout as trusted and reopen the project session. In Claude Code, ask the user to approve the project-scoped server if prompted. Resume verification after approval. These files contain machine-specific paths and are Git-ignored. [Codex MCP configuration](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp)

6. **Verify the selected features.** Confirm the vault opens in Obsidian. If tasks were enabled in Obsidian alone, open the two example tasks there. If AI search was enabled, call `resolve_agent` with `plan my week` and expect Planner. Use `hybrid_search` to find “Core entry point” in the vault. Check the returned index mode and `semantic_available`. If the model is still loading or unavailable, report the verified text search and the status of search by meaning. If TaskNotes was connected to AI, call `tasknotes_health` and check that its vault path matches this checkout. Call `tasknotes_list_tasks` and check that the two example tasks have status `open`. If the vault differs, check the selected Obsidian vault and its configured port before retrying. Report the result of each chosen feature.
7. **Try a read-only workflow.** With AI task access and a registered Planner, ask Planner for a short plan using the example tasks. It should put drafting before review and identify the first action. If Planner is unavailable, report that the delegated workflow needs its registration. You can still demonstrate the task list or ask the client to find a note and show its source. In Obsidian alone, open the vault README and pick one project to organize.

8. **In Codex, offer optional global integration.** On installation or update, run `node MCP/integrate-codex.mjs --preview` and show the active target and exact proposed patch. If a change is available, ask whether the user wants it and let them approve it in the interactive command below. With refusal or no way to ask, finish project setup without writing global instructions.

9. **Offer to save the user's first piece of information.** Once setup is verified, ask in the user's language: “Would you like to put something into your Second Brain now? It can be an idea, a project decision or a link. We can also skip this.” If the user agrees, ask what they want to save and show the proposed title and destination. Use `0 Inbox` for unclassified information. Wait for authorization for the actual content and destination before writing. With MCP connected, create the note in the verified vault and read it back through MCP. Report what was saved and give a link to the note when the client supports it, or its vault-relative path. If the read-back fails, report that the write could not be verified. For the Obsidian-only setup, guide the user to create the note in Obsidian.

### Use TAP with Codex

Open the TAP checkout root as a trusted Codex project. Its AGENTS.md and registered Core agents in .codex/agents define the project workflow. The project still routes and launches roles if you decline or skip global integration. With MCP unavailable, the coordinator uses the Core Router in the vault. A missing required role or procedure needs an explicit decision before dependent work.

Optional global integration is available on installation and after an update. Once the checkout has the new TAP files, run the same command from a real terminal if you want to review the global change:

```text
node MCP/integrate-codex.mjs
```

The command shows the active global path and exact proposed diff before asking for approval. It checks CODEX_HOME, or the default ~/.codex, and prefers a non-empty AGENTS.override.md. Approve only by typing `yes` yourself after reviewing the diff. Declining, reaching EOF or running without a terminal leaves the global file untouched. An unchanged block needs no write. If a file is updated, the command prints the backup path. The guided installer uses `--preview` for review. Approval and the write take place in the interactive command. Setup.ps1 calls the same integration and accepts `-SkipCodexIntegration`.

### Use TAP with Claude Code

Open Claude Code in the checkout root. [CLAUDE.md](CLAUDE.md) imports the project instructions. Step 5 shows how to connect Claude Code to the local TAP server, and step 9 uses the same server to save a note. The bundled Core subagent registrations are for Codex. For workflows that require delegation in Claude Code, register the required roles in `.claude/agents/` before running them. [Claude Code project subagents](https://code.claude.com/docs/en/sub-agents)

## After Quick Start

[The first hour with Tin AIr](docs/first-hour.md#english) walks you through your first real plan, vault sync, client instructions, Radar, Daily Runway and optional remote access.

## Release status

The starter includes the example vault, Router, three Core roles and the MCP server. The release notes describe package contents, verification results and licensing. [Release checklist](docs/core-release.md) · [Content review](docs/release-audit.md)

## License

Original documentation and starter materials use **CC BY-NC 4.0**. Original MCP code and scripts use **PolyForm Noncommercial 1.0.0**. [Scope and full license texts](LICENSE.md)

**P.S.** I run several businesses, and all the AI agents that support me in sales, finance, marketing, and planning are built on Tin AIr.

If you'd like to build a similar team of AI agents for your business, tailor Tin AIr to your needs, or create something new with it, email me at [tinair@michalguzowski.pl](mailto:tinair@michalguzowski.pl) and tell me what you'd like to achieve.
