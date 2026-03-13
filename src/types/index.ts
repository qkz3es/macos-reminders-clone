export type Priority = 'high' | 'medium' | 'low' | 'none'

export interface Reminder {
  id: string
  title: string
  notes?: string
  priority: Priority
  dueDate?: string
  completed: boolean
  listId: string
  createdAt: string
  updatedAt: string
}

export interface ReminderList {
  id: string
  name: string
  icon: string
  color: string
  isSystem: boolean
}

export type ViewType = 'today' | 'scheduled' | 'all' | 'flagged' | 'list'
