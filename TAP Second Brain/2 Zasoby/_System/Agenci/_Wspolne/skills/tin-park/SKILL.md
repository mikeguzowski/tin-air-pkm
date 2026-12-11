---
name: tin-park
description: Save or read the point of resumption for a parked TaskNotes task.
---

# Park or resume work

Version 1.0.0. Apply the shared access rules and the [Planner TaskNotes procedure](../../../Planista/TaskNotes.md).

On an explicit park request, find the single matching open TaskNotes task. Ask which task to use if several match. If none matches, create one only when the user's park request authorizes that task. Save one section titled Point of resumption with a verified link or project and chat title, the current state, unresolved issues and the first next step. Add the exact tag `tin-park` and preserve existing fields. If the user supplies a return date, set `scheduled`; preserve `due` and existing dates otherwise. Verify by reading the task back. A combined park-and-switch request reports the park result before proceeding with the new intent.

A request to resume reads the matching task and its context. An explicit unpark request removes only the tag, with read-back. For a read-only parked report, retrieve every open non-archived task with the exact tag, check completeness and group by return date: today or overdue, future, or no date. Show the first next step where recorded. Report incomplete data distinctly from a confirmed empty result.
