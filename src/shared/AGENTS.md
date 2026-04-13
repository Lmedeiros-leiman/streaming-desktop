# AGENTS.md

This directory follows the rules in [`../../AGENTS.md`](../../AGENTS.md).

Architectural reference: [`../../../Docs/arquitetura-appshell-desktop.md`](../../../Docs/arquitetura-appshell-desktop.md)

## Local Scope

- `shared` exists for code that is truly reusable across `app` and `features`.
- It may contain base UI, types, technical contracts, helpers, and reusable adapters.
- Do not place feature-specific business logic in `shared`.
- `shared` may not depend on `app` or `features`.
