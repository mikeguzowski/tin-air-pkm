# Local Core and release gate

The first Core contains the vault structure and Obsidian configuration, the Router, Archivist, Planner, Architect, shared procedures, and the MCP integration. Optional role packs and private policies belong outside this baseline.

The [first-release content review](release-audit.md) records which files belong in the release. The [license notice](../LICENSE.md) records the approved scope and full texts.

Before publishing, verify:

- Three clean-vault workflows: curate the Inbox, plan a day or week using TaskNotes without optional advisers, and audit the architecture.
- Routing and bootstrap on the target client, exact vault binding and the TaskNotes connection in an open Obsidian vault.
- The intended Git file list, personal content, authentication material, and distribution permissions. Include the approved licensing notice and both license texts.
- Installation from a clean checkout, including the documented setup commands and required local TaskNotes configuration.

This checklist describes the local-to-public handoff. Running a local routing test does not constitute a release or a complete client workflow test.

## Local verification on 2026-12-08

- Installed the locked MCP dependencies and ran `node --test MCP/test/core.test.mjs`. It verifies role selection, ambiguous and unrelated requests, reviewed vault paths, and rejection of a mismatched TaskNotes vault.
- Connected TAP to its own TaskNotes API. The local checkout uses port 8081 because another vault already uses port 8080. Live health and the read-only task query reached `TAP Second Brain` and returned its two example tasks.
- For the local walkthrough, the Archivist can read the sample Inbox idea and propose `2 Resources` for the reusable idea. The Planner can read both example tasks and the project note and propose 30 minutes for the draft, followed by 20 minutes for the dependent review. The Architect resolves through MCP and can inspect the Core instructions in this checkout. These checks do not modify demo notes or tasks.
- The staging preview contained no protected note paths beyond a directory placeholder. The preflight scan of candidate text files found no matching user-local Windows paths or recognizable credential patterns. It is not a full secret or third-party license audit.
- At this stage the release-candidate files passed installation and smoke tests in a separate clean local copy. The license and client rehearsal outcomes are recorded in the later release review. No commit, remote, or push was created during Core assembly.

## Isolated client rehearsal

- Obsidian opened the starter vault in a separate profile with TaskNotes 5.2.0 listening on a test-only loopback port. Codex verified vault identity and read both open example tasks through MCP.
- The three Core intents resolved in Codex. The smoke test checked that the Inbox idea, sample project and architecture documentation were readable. Claude Code recognized the project server, showed it pending approval and connected after a test-only approval.
- See the [release audit](release-audit.md#tap-core-license) for the token compatibility fix and the verification scope.
