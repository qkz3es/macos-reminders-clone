const STORAGE_KEY = 'macos-reminders-data'

export interface StorageData {
  reminders: any[]
  lists: any[]
}

export const storage = {
  get: (): StorageData | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  },
  
  set: (data: StorageData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  },
  
  clear: () => {
    localStorage.removeItem(STORAGE_KEY)
  }
}
