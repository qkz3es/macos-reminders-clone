import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import { Reminder, ReminderList, Priority, ViewType } from '../types'
import { storage } from '../utils/storage'

const SYSTEM_LISTS: ReminderList[] = [
  { id: 'today', name: '今天', icon: 'calendar', color: '#FF3B30', isSystem: true },
  { id: 'scheduled', name: '计划', icon: 'clock', color: '#007AFF', isSystem: true },
  { id: 'all', name: '全部', icon: 'tray', color: '#8E8E93', isSystem: true },
  { id: 'flagged', name: '已标记', icon: 'flag', color: '#FF9500', isSystem: true },
]

const DEFAULT_LISTS: ReminderList[] = [
  { id: uuidv4(), name: '工作', icon: 'briefcase', color: '#007AFF', isSystem: false },
  { id: uuidv4(), name: '个人', icon: 'person', color: '#FF9500', isSystem: false },
  { id: uuidv4(), name: '购物', icon: 'cart', color: '#34C759', isSystem: false },
]

interface ReminderStore {
  reminders: Reminder[]
  lists: ReminderList[]
  selectedListId: string
  viewType: ViewType
  searchQuery: string
  isFormOpen: boolean
  editingReminder: Reminder | null
  
  addReminder: (reminder: Omit<Reminder, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateReminder: (id: string, updates: Partial<Reminder>) => void
  deleteReminder: (id: string) => void
  toggleComplete: (id: string) => void
  
  addList: (list: Omit<ReminderList, 'id' | 'isSystem'>) => void
  updateList: (id: string, updates: Partial<ReminderList>) => void
  deleteList: (id: string) => void
  
  selectList: (listId: string) => void
  setViewType: (viewType: ViewType) => void
  setSearchQuery: (query: string) => void
  
  openForm: (reminder?: Reminder) => void
  closeForm: () => void
  
  getFilteredReminders: () => Reminder[]
  getListReminders: (listId: string) => Reminder[]
}

const initializeData = () => {
  const saved = storage.get()
  if (saved) {
    return {
      reminders: saved.reminders,
      lists: [...SYSTEM_LISTS, ...saved.lists]
    }
  }
  return {
    reminders: [],
    lists: [...SYSTEM_LISTS, ...DEFAULT_LISTS]
  }
}

export const useReminderStore = create<ReminderStore>((set, get) => {
  const initialData = initializeData()
  
  return {
    reminders: initialData.reminders,
    lists: initialData.lists,
    selectedListId: 'today',
    viewType: 'today',
    searchQuery: '',
    isFormOpen: false,
    editingReminder: null,
    
    addReminder: (reminderData) => {
      const newReminder: Reminder = {
        ...reminderData,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      set((state) => {
        const newReminders = [...state.reminders, newReminder]
        storage.set({ reminders: newReminders, lists: state.lists.filter(l => !l.isSystem) })
        return { reminders: newReminders }
      })
    },
    
    updateReminder: (id, updates) => {
      set((state) => {
        const newReminders = state.reminders.map((reminder) =>
          reminder.id === id
            ? { ...reminder, ...updates, updatedAt: new Date().toISOString() }
            : reminder
        )
        storage.set({ reminders: newReminders, lists: state.lists.filter(l => !l.isSystem) })
        return { reminders: newReminders }
      })
    },
    
    deleteReminder: (id) => {
      set((state) => {
        const newReminders = state.reminders.filter((r) => r.id !== id)
        storage.set({ reminders: newReminders, lists: state.lists.filter(l => !l.isSystem) })
        return { reminders: newReminders }
      })
    },
    
    toggleComplete: (id) => {
      const reminder = get().reminders.find((r) => r.id === id)
      if (reminder) {
        get().updateReminder(id, { completed: !reminder.completed })
      }
    },
    
    addList: (listData) => {
      const newList: ReminderList = {
        ...listData,
        id: uuidv4(),
        isSystem: false,
      }
      set((state) => {
        const newLists = [...state.lists, newList]
        storage.set({ reminders: state.reminders, lists: newLists.filter(l => !l.isSystem) })
        return { lists: newLists }
      })
    },
    
    updateList: (id, updates) => {
      set((state) => {
        const newLists = state.lists.map((list) =>
          list.id === id ? { ...list, ...updates } : list
        )
        storage.set({ reminders: state.reminders, lists: newLists.filter(l => !l.isSystem) })
        return { lists: newLists }
      })
    },
    
    deleteList: (id) => {
      set((state) => {
        const newLists = state.lists.filter((l) => l.id !== id)
        const newReminders = state.reminders.filter((r) => r.listId !== id)
        storage.set({ reminders: newReminders, lists: newLists.filter(l => !l.isSystem) })
        return { lists: newLists, reminders: newReminders }
      })
    },
    
    selectList: (listId) => {
      const isSystemList = SYSTEM_LISTS.some((l) => l.id === listId)
      set({
        selectedListId: listId,
        viewType: isSystemList ? (listId as ViewType) : 'list',
      })
    },
    
    setViewType: (viewType) => set({ viewType }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    
    openForm: (reminder) => set({ isFormOpen: true, editingReminder: reminder || null }),
    closeForm: () => set({ isFormOpen: false, editingReminder: null }),
    
    getFilteredReminders: () => {
      const state = get()
      let filtered = [...state.reminders]
      
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase()
        filtered = filtered.filter((r) =>
          r.title.toLowerCase().includes(query) ||
          (r.notes && r.notes.toLowerCase().includes(query))
        )
      }
      
      const today = new Date().toDateString()
      
      switch (state.viewType) {
        case 'today':
          filtered = filtered.filter((r) => {
            if (r.completed) return false
            if (!r.dueDate) return true
            return new Date(r.dueDate).toDateString() === today
          })
          break
        case 'scheduled':
          filtered = filtered.filter((r) => !r.completed && r.dueDate)
          break
        case 'all':
          filtered = filtered.filter((r) => !r.completed)
          break
        case 'flagged':
          filtered = filtered.filter((r) => !r.completed && r.priority !== 'none')
          break
        case 'list':
          filtered = filtered.filter((r) => r.listId === state.selectedListId)
          break
      }
      
      return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    },
    
    getListReminders: (listId) => {
      return get().reminders.filter((r) => r.listId === listId)
    },
  }
})
