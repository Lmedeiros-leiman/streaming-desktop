# AGENTS.md

This directory documents the `desktop/electron/` runtime area.

Main rules: [`../../AGENTS.md`](../../AGENTS.md)

Architectural reference: [`../../../Docs/arquitetura-appshell-desktop.md`](../../../Docs/arquitetura-appshell-desktop.md)

## Local Scope

- Implement only the main process, `preload`, window creation, and IPC.
- Keep the bridge minimal, explicit, and typed.
- Do not expose generic Electron APIs to the renderer.
- Preserve the current decision to use the native `frame`.
