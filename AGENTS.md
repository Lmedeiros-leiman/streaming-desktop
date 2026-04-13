# AGENTS.md

## Scope

This file guides any agent working inside `desktop/`.

`AGENTS.md` files in subfolders only refine the local scope and should be read together with this file.

## Source of Truth

- Main document: [`../Docs/arquitetura-appshell-desktop.md`](../Docs/arquitetura-appshell-desktop.md)
- Current state: the project is still migrating from the Vite + React template to a desktop foundation with Electron + AppShell + features

## Agent Docs Layout

- Keep `AGENTS.md` inside real project folders when those folders already exist and are meant to receive code.
- For planned areas that should stay clean until implementation starts, keep agent-only notes under `desktop/.agents/`.
- The file in `desktop/.agents/electron/AGENTS.md` documents the `desktop/electron/` runtime area without mixing guidance into the code folder itself.

## Target Structure

```text
desktop/
  electron/
  src/
    app/
    features/
    shared/
```

## Architectural Rules

- `desktop/electron/` contains only the desktop runtime: `main`, `preload`, `BrowserWindow`, and IPC.
- The renderer must not import `electron` directly.
- All frontend desktop integration must go through a typed bridge exposed by `preload`.
- The initial API expected in the renderer is `window.desktop.windowControls`.
- The first version uses the window's native `frame`. Do not create a custom titlebar without an explicit request.
- Desktop routing should use `react-router-dom` with `HashRouter`.

## Responsibilities by Area

- `src/app/`: bootstrap, providers, routes, `AppShell`, global composition, and integration with the desktop bridge.
- `src/features/<name>/`: self-contained feature domain.
- `src/shared/`: base UI, types, contracts, and reusable utilities.

## Dependency Rules

- `app` may import `features` and `shared`.
- `features` may import only themselves and `shared`.
- `shared` may not import `app` or `features`.
- Code in `electron/` only communicates with the renderer through the bridge.

## Feature Conventions

Each feature should preferably follow this structure:

```text
src/features/<name>/
  domain/
  services/
  presentation/
  repositories/
  index.ts
```

Rules:

- `services/` exposes a stable contract in the `{ state, status, actions }` format.
- Reuse `AsyncStatus = 'idle' | 'loading' | 'success' | 'error'`.
- `repositories/` should begin as interfaces, with a local-first implementation when no backend exists yet.
- `presentation/` consumes the feature service and should not carry persistence details.

## Practical Direction for Agents

- When replacing the current template, move new logic into `app`, `features`, `shared`, and `electron`; do not keep expanding `src/App.tsx` as the central point.
- When creating something reusable, confirm first whether it is truly shared; if it is specific to one feature, it does not belong in `shared`.
- When creating a new feature, expose only the public surface that is actually needed in `index.ts`.
- When architecture is unclear, follow the document in `Docs/` instead of improvising.
