# Core changes

## Core assembly

- Added the Core Router, shared standard, role entry point, Planner and Architect.
- Adapted the Archivist and its procedures for this vault.
- Added the routing tool to MCP. The tool reads the matching canonical instruction and shared context from the selected vault.
- Established a portability and release gate for the local checkout. See the [release checklist](../../../../../docs/core-release.md).

## Mandatory routing and Codex integration

- Router and Standard 1.1.0 require the selected registered agent to run and the selected procedure to be read and applied. Required agents and procedures have a consent gate.
- Project registrations cover the three Core roles. Optional global integration previews the active Codex instruction file and updates only the TAP block after approval. Repeated setup reuses the same block.

## 2026-12-13 — English vault folder names

- Renamed the starter vault folders and updated the references in Obsidian, TaskNotes setup, Core registrations and MCP. The default listing and search continue to skip private areas under both sets of names. Git also ignores local private notes under either layout.
- Verified the six vault folders, Obsidian configuration, affected links, Git privacy rules and the MCP smoke tests. Baseline for rollback is `aaaef7fb4cdad94f4dc068d76722acb6dbe8b93a`.
