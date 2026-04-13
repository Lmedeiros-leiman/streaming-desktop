# AGENTS.md

This directory follows the rules in [`../../AGENTS.md`](../../AGENTS.md).

Architectural reference: [`../../../Docs/arquitetura-appshell-desktop.md`](../../../Docs/arquitetura-appshell-desktop.md)

## Local Scope

- Each folder in `features/` represents a feature or subdomain of the app.
- Each feature should be self-contained across `domain`, `services`, `presentation`, and `repositories`.
- `services` act as the frontend viewmodel and expose `{ state, status, actions }`.
- Features may depend only on themselves and `shared`.
