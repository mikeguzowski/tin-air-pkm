# Role lifecycle

1. Identify the intent, owner, required tools and expected output. Inspect existing roles and skills for overlap.
2. For a new role, define responsibilities, boundaries, sources, procedures, optional dependencies and acceptance checks. Use a stable identifier and relative paths.
3. Update the Router, Core entry point and affected adapters when installing or updating a role. Keep only the relevant context in the role's instruction. Follow the system instruction change procedure for rollback and verification.
4. Before disabling a role, find callers, tools, links and workflows. Identify replacements, then update active entry points. Preserve the previous configuration and history. Permanent removal requires confirmed scope and recovery.
5. Verify the paths, resolved intent, selected vault, failed cases, and default behavior without optional packs. Record the result in Changes.
