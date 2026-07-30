import { ElectronAPI } from '@electron-toolkit/preload'

interface API {
  moveWindow: (x: number, y: number) => void
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: API
  }
}

export {}