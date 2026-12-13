# Tin AIr Core entry point

| Entry | Instructions |
| --- | --- |
| Router | [Intent and role mapping](Router.md) |
| Archivist | [Knowledge and Inbox](../Archiwista/AGENT.md) |
| Planner | [Tasks and priorities](../Planista/AGENT.md) |
| Architect | [System architecture and role lifecycle](../Architekt/AGENT.md) |

Use the [Core standard](Standard.md), [shared memory](Memory.md) and [vault access policy](../../../../README.md). Role folders retain their existing filesystem identifiers. Display names are English.

Use the [Core Router](Router.md) for explicit assignment and routing by intent. The coordinator launches the registered role or reads and applies the selected procedure. Project Codex registrations are in `.codex/agents/` at the checkout root. The matching project instructions work independently of global Codex setup. Handle explicit parking requests through the [parking procedure](skills/tin-park/SKILL.md) before the next intent.
