import { contextBridge, ipcRenderer } from 'electron'
import { desktopChannels } from './ipc-channels.js'

const desktopBridge = {
  windowControls: {
    minimize() {
      return ipcRenderer.invoke(desktopChannels.minimizeWindow)
    },
    maximizeOrRestore() {
      return ipcRenderer.invoke(desktopChannels.maximizeOrRestoreWindow)
    },
    close() {
      return ipcRenderer.invoke(desktopChannels.closeWindow)
    },
    isMaximized() {
      return ipcRenderer.invoke(desktopChannels.getIsWindowMaximized) as Promise<boolean>
    },
  },
}

contextBridge.exposeInMainWorld('desktop', desktopBridge)
