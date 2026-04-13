import { getWindowControls } from '@shared/desktop/window-controls'
import { NavLink, Outlet } from 'react-router-dom'
import './app-shell.css'

const navigationItems = [
  {
    to: '/home',
    label: 'Home',
  },
]

export function AppShell() {
  const windowControls = getWindowControls()
  const hasDesktopBridge = windowControls !== null

  async function handleWindowAction(action: 'minimize' | 'maximizeOrRestore' | 'close') {
    if (!windowControls) {
      return
    }

    await windowControls[action]()
  }

  return (
    <div className="shell">
      <header className="shell__header">
        <div className="shell__header-group">
          <strong className="shell__title">TwitchYoutubeChatter</strong>
        </div>

        <nav className="shell__nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'shell__nav-link is-active' : 'shell__nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}

          <span className="shell__status">
            {hasDesktopBridge ? 'Desktop' : 'Browser'}
          </span>
        </nav>

        <div className="window-controls" aria-label="Window controls">
          <button
            type="button"
            className="window-button"
            onClick={() => void handleWindowAction('minimize')}
            disabled={!hasDesktopBridge}
          >
            _
          </button>
          <button
            type="button"
            className="window-button"
            onClick={() => void handleWindowAction('maximizeOrRestore')}
            disabled={!hasDesktopBridge}
          >
            □
          </button>
          <button
            type="button"
            className="window-button"
            onClick={() => void handleWindowAction('close')}
            disabled={!hasDesktopBridge}
          >
            ×
          </button>
        </div>
      </header>

      <main className="shell__content">
        <Outlet />
      </main>
    </div>
  )
}
