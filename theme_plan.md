# Theme System: 3 Theme Families with Light/Dark + System Override

## Summary
- Add a real app-level theme system with two independent settings:
  - `themeId`: `neutral | contrast | catppuccin-mauve`
  - `mode`: `system | light | dark`
- Keep the current white/dark palette as the `neutral` theme.
- Add a high-contrast theme with strict black/white surfaces in both light and dark.
- Add a Catppuccin Mauve theme using `Latte` for light mode and `Mocha` for dark mode.
- Implement this as a global theme service + provider now, without adding visible theme controls yet.

## Implementation Changes
- Create an app-owned theme module that manages:
  - persisted user preference
  - resolved mode (`light` or `dark`) when `mode === system`
  - DOM synchronization for Tailwind/shadcn compatibility
- Wrap the app root with a `ThemeProvider` in `desktop/src/app/main.tsx`.
- Refactor `desktop/src/index.css` from a single token set into semantic theme matrices:
  - `neutral + light`
  - `neutral + dark`
  - `contrast + light`
  - `contrast + dark`
  - `catppuccin-mauve + light`
  - `catppuccin-mauve + dark`
- Apply theme state to `document.documentElement` using:
  - `data-theme="<themeId>"`
  - `.dark` class only when resolved mode is dark
  - `color-scheme: light | dark` based on resolved mode
- Keep shadcn semantic tokens as the only app-wide styling contract:
  - `--background`
  - `--foreground`
  - `--card`
  - `--muted`
  - `--border`
  - `--input`
  - `--ring`
  - `--primary`
  - `--accent`
  - related `*-foreground` tokens
- Audit existing UI so app surfaces/text use semantic tokens rather than hardcoded app-theme colors.
- Keep platform identity colors branded where they are content-related, not app-theme-related:
  - YouTube red
  - Twitch purple
  These stay explicit for badges/icons and are not remapped by the theme family.

## Public APIs / Interfaces
- Add shared theme types:
  ```ts
  type ThemeId = 'neutral' | 'contrast' | 'catppuccin-mauve'
  type ThemeMode = 'system' | 'light' | 'dark'
  type ResolvedThemeMode = 'light' | 'dark'
  ```
- Add a theme snapshot contract:
  ```ts
  type ThemeSnapshot = {
    themeId: ThemeId
    mode: ThemeMode
    resolvedMode: ResolvedThemeMode
  }
  ```
- Add a theme service contract exposed through a hook/provider:
  ```ts
  {
    snapshot,
    setTheme(themeId: ThemeId),
    setMode(mode: ThemeMode),
    resetThemePreferences(),
  }
  ```
- Persist preferences in `localStorage` under one stable key, for example:
  - `desktop.theme.preferences.v1`
- Default behavior:
  - `themeId = 'neutral'`
  - `mode = 'system'`

## Theme Definitions
- `neutral`
  - light: current white/light token set
  - dark: current dark token set
- `contrast`
  - light: white background, black foreground, stronger borders, stronger focus/ring contrast
  - dark: black background, white foreground, strong separators, high-visibility focus states
- `catppuccin-mauve`
  - light: Catppuccin Latte-derived surfaces with mauve primary/accent
  - dark: Catppuccin Mocha-derived surfaces with mauve primary/accent
- All three themes must define the full semantic token set so components do not branch by theme.

## Test Plan
- Initial load with no saved preference uses `neutral + system`.
- When OS theme changes and `mode === system`, resolved mode updates live without reload.
- When `mode === light` or `dark`, OS theme changes do not override the user choice.
- Saved `themeId` and `mode` survive app reload.
- `document.documentElement` receives the correct `data-theme`, `.dark` class, and `color-scheme`.
- Existing shadcn components render correctly under all six combinations.
- The current chat UI remains readable under:
  - neutral light/dark
  - contrast light/dark
  - catppuccin-mauve light/dark
- Branded YouTube/Twitch badges remain visually distinct and are not washed out by the new themes.
- `npm run lint` and `npm run build` remain green.

## Assumptions and Defaults
- No visible theme picker is added in this first pass; only the underlying service/provider/persistence and theme-aware styling are added.
- System theme detection uses renderer-side `matchMedia('(prefers-color-scheme: dark)')` for now.
- Theme ownership belongs to the app layer, not a feature.
- Theme styling is driven by CSS variables and semantic tokens, not per-component hardcoded palettes.
- The future settings UI should consume the same theme service rather than introducing a second source of truth.
