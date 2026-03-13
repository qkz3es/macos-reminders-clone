import React from 'react'
import { Reminder } from '../../types'
import { useReminderStore } from '../../stores/reminderStore'

interface ReminderItemProps {
  reminder: Reminder
}

const ReminderItem: React.FC<ReminderItemProps> = ({ reminder }) => {
  const { toggleComplete, openForm } = useReminderStore()
  
  const getPriorityColor = () => {
    switch (reminder.priority) {
      case 'high':
        return 'text-priority-high'
      case 'medium':
        return 'text-priority-medium'
      case 'low':
        return 'text-priority-low'
      default:
        return 'text-gray-300'
    }
  }
  
  const getPriorityDot = () => {
    if (reminder.priority === 'none') return null
    return (
      <span className={`w-2 h-2 rounded-full ${
        reminder.priority === 'high' ? 'bg-priority-high' :
        reminder.priority === 'medium' ? 'bg-priority-medium' :
        'bg-priority-low'
      }`} />
    )
  }
  
  return (
    <div className="reminder-item group flex items-center gap-3 p-4 rounded-xl bg-gray-50/50 hover:bg-gray-50 cursor-pointer"
         onClick={() => openForm(reminder)}>
      <button
        onClick={(e) => {
          e.stopPropagation()
          toggleComplete(reminder.id)
        }}
        className="checkbox-circle flex-shrink-0 w-6 h-6 rounded-full border-2 border-gray-300 hover:border-macos-blue flex items-center justify-center transition-all"
      >
        {reminder.completed && (
          <div className="w-3 h-3 bg-macos-blue rounded-full animate-checkmark" />
        )}
      </button>
      
      {getPriorityDot()}
      
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${reminder.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
          {reminder.title}
        </p>
        {reminder.notes && (
          <p className="text-xs text-gray-400 mt-0.5 truncate">
            {reminder.notes}
          </p>
        )}
        {reminder.dueDate && (
          <p className="text-xs text-macos-blue mt-0.5">
            📅 {new Date(reminder.dueDate).toLocaleDateString('zh-CN')}
          </p>
        )}
      </div>
      
      <div className={`opacity-0 group-hover:opacity-100 transition-opacity ${getPriorityColor()}`}>
        <span className="text-lg">⋯</span>
      </div>
    </div>
  )
}

export default ReminderItem
