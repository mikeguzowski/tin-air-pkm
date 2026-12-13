---
name: tin-instruction-change
description: Apply an approved Tin AIr system change, preserve rollback and verify the resulting installation.
---

# System instruction change

Version 1.0.0. Follow the [Core standard](../../Standard.md).

1. Confirm the scope, inspect the current sources and identify conflicting or affected roles, skills, routing, adapters and tests.
2. Before overwriting, save a recoverable snapshot and hashes. Recheck current versions and preserve intervening user changes. Explicit approval of the concrete change authorizes its implementation.
3. Edit the canonical source and its affected links or adapters. Keep credentials, private paths and production history out of the public templates. Record the change and version.
4. Verify read-back, links, exact routing and checks at each affected client. Use an isolated copy for destructive or write-based checks. Report actual tests and pending checks separately.
