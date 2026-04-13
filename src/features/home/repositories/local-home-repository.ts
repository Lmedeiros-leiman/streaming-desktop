import type { HomeSnapshot } from '../domain/home-snapshot'
import type { HomeRepository } from './home-repository'

const homeSnapshot: HomeSnapshot = {
  headline: 'A routed AppShell is now the foundation of the desktop app.',
  supportingText:
    'The old starter screen has been replaced with a real shell layout, feature entrypoint, and repository-backed service flow.',
  summaryCards: [
    {
      id: 'shell',
      title: 'AppShell',
      value: 'Mounted once',
      description: 'Navigation and chrome stay persistent while feature routes swap inside the content area.',
    },
    {
      id: 'feature',
      title: 'Feature model',
      value: 'Domain-first',
      description: 'The `home` feature owns its presentation, service state, and repository contract.',
    },
    {
      id: 'data',
      title: 'Repository',
      value: 'Local-first',
      description: 'Data is loaded through a repository boundary that can later be replaced with an Electron or remote source.',
    },
  ],
  focusItems: [
    {
      id: 'routing',
      title: 'Routing belongs to app',
      description: 'The `app` layer owns route wiring and shell composition through React Router.',
    },
    {
      id: 'state',
      title: 'State belongs to the feature service',
      description: 'The service exposes `{ state, status, actions }` so the presentation layer stays thin.',
    },
    {
      id: 'bridge',
      title: 'Desktop bridge stays shared',
      description: 'The window control contract lives in `shared` so app routes can consume it safely.',
    },
  ],
}

function delay(milliseconds: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })
}

export function createLocalHomeRepository(): HomeRepository {
  return {
    async loadSnapshot() {
      await delay(180)
      return homeSnapshot
    },
  }
}
