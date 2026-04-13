export interface WindowControls {
  minimize(): Promise<void>
  maximizeOrRestore(): Promise<void>
  close(): Promise<void>
  isMaximized(): Promise<boolean>
}

export interface DesktopBridge {
  windowControls: WindowControls
}

declare global {
  interface Window {
    desktop?: DesktopBridge
  }
}

export function getWindowControls() {
  if (typeof window === 'undefined') {
    return null
  }

  return window.desktop?.windowControls ?? null
}
