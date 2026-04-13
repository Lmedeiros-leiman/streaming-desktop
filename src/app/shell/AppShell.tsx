import { Outlet } from 'react-router-dom'
import './app-shell.css'

export function AppShell() {
  return (
    <div className="shell">
      <main className="shell__content">
        <Outlet />
      </main>
    </div>
  )
}
