# AGENTS.md

This directory follows the rules in [`../../AGENTS.md`](../../AGENTS.md).

Architectural reference: [`../../../Docs/arquitetura-appshell-desktop.md`](../../../Docs/arquitetura-appshell-desktop.md)

## Local Scope

- `app` is responsible for bootstrap, providers, routes, and `AppShell` composition.
- Desktop window integrations should consume the bridge exposed by `preload`.
- Do not move feature domain logic into `app`.
- Global pages may live here, but the feature implementation itself remains inside `features`.
