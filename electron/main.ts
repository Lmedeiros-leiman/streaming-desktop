import { app, BrowserWindow, ipcMain } from 'electron'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { desktopChannels } from './ipc-channels.js'

const currentDirectory = dirname(fileURLToPath(import.meta.url))
const preloadPath = join(currentDirectory, 'preload.js')
const rendererBuildDirectory = join(currentDirectory, '../dist')

function getWindowFromEvent(sender: Electron.IpcMainInvokeEvent['sender']) {
  return BrowserWindow.fromWebContents(sender)
}

function registerDesktopHandlers() {
  ipcMain.handle(desktopChannels.minimizeWindow, (event) => {
    const window = getWindowFromEvent(event.sender)

    window?.minimize()
  })

  ipcMain.handle(desktopChannels.maximizeOrRestoreWindow, (event) => {
    const window = getWindowFromEvent(event.sender)

    if (!window) {
      return
    }

    if (window.isMaximized()) {
      window.unmaximize()
      return
    }

    window.maximize()
  })

  ipcMain.handle(desktopChannels.closeWindow, (event) => {
    const window = getWindowFromEvent(event.sender)

    window?.close()
  })

  ipcMain.handle(desktopChannels.getIsWindowMaximized, (event) => {
    const window = getWindowFromEvent(event.sender)

    return window?.isMaximized() ?? false
  })
}

async function createMainWindow() {
  const window = new BrowserWindow({
    width: 1440,
    height: 940,
    minWidth: 1100,
    minHeight: 760,
    autoHideMenuBar: true,
    backgroundColor: '#f4efe6',
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const devServerUrl = process.env.VITE_DEV_SERVER_URL

  if (devServerUrl) {
    await window.loadURL(devServerUrl)
    window.webContents.openDevTools({ mode: 'detach' })
    return window
  }

  await window.loadFile(join(rendererBuildDirectory, 'index.html'))
  return window
}

app.whenReady().then(async () => {
  registerDesktopHandlers()
  await createMainWindow()

  app.on('activate', async () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      await createMainWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
