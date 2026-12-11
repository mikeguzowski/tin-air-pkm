# Core Planner scope

Product decision confirmed on 2026-12-08. This document defines the first Core Planner release and its acceptance checks.

## Core behavior

The Planner prepares a usable day or week plan from the user's TaskNotes tasks, deadlines, goals, and constraints in the connected vault. It proposes priorities, explains the main trade-off when there is one, and suggests a concrete first action. It identifies missing inputs that materially affect the recommendation and distinguishes proposed priorities from existing commitments.

Planning can run with Core, TaskNotes, and the connected vault. The Planner preserves scheduled dates, due dates, and statuses during a planning request. It updates tasks only when the user asks for that action and the existing permission rules allow it. If TaskNotes cannot be read, it explains what is missing and can use task details supplied by the user for a provisional plan.

## Specialist consultations

Installed finance and sales packs can supply additional context. The finance adviser can evaluate financial trade-offs. The sales adviser can evaluate sales and business-development priorities. Core planning remains available with either, both, or neither pack. Any consultation the Planner reports must have actually occurred.

An installation can define its own consultation policy when it adds optional advisers. The Core planning flow works without specialist packs.

## Acceptance checks

| Scenario | Expected result |
| --- | --- |
| Fresh vault with TaskNotes and no specialist packs | A day plan and a week plan each identify priorities and a first action using the available tasks, deadlines, goals, and constraints. |
| Competing deadlines or limited time | The plan identifies the conflict and makes the main trade-off visible. |
| TaskNotes unavailable or incomplete | The response describes the limitation. A provisional plan uses only the information the user supplied or the Planner could verify. |
| Finance or sales pack installed | The Planner can use relevant advice. When a pack cannot respond, the Planner still produces a Core plan and reports only consultations that occurred. |
| Planning request without a task edit | TaskNotes records remain intact. |
| Installation with an explicit optional consultation policy | The Planner follows that policy for available advisers. |
