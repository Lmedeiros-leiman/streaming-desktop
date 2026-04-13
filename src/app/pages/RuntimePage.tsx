import { getWindowControls } from '@shared/desktop/window-controls'
import { useEffect, useState } from 'react'

export function RuntimePage() {
  const windowControls = getWindowControls()
  const [isMaximized, setIsMaximized] = useState<boolean | null>(null)

  useEffect(() => {
    if (!windowControls) {
      return
    }

    let isActive = true

    void windowControls
      .isMaximized()
      .then((value) => {
        if (isActive) {
          setIsMaximized(value)
        }
      })
      .catch(() => {
        if (isActive) {
          setIsMaximized(null)
        }
      })

    return () => {
      isActive = false
    }
  }, [windowControls])

  return (
    <section className="plain-page">
      <h1>Runtime</h1>
      <p>
        Window controls: {windowControls ? 'available' : 'unavailable'}.
        {' '}
        Maximized: {isMaximized === null ? 'unknown' : isMaximized ? 'yes' : 'no'}.
      </p>
    </section>
  )
}
