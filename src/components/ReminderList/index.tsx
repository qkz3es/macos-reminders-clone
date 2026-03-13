import React from 'react'
import { useReminderStore } from '../../stores/reminderStore'
import ReminderItem from '../ReminderItem'

const ReminderList: React.FC = () => {
  const { getFilteredReminders, selectedListId, lists } = useReminderStore()
  const reminders = getFilteredReminders()
  const selectedList = lists.find(l => l.id === selectedListId)
  
  return (
    <div className="flex-1 h-full flex flex-col bg-white">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800">
          {selectedList?.name || '提醒事项'}
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {reminders.length} 个待办事项
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-hide p-4">
        {reminders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <span className="text-6xl mb-4">✅</span>
            <p className="text-lg font-medium">暂无提醒事项</p>
            <p className="text-sm">点击上方 + 添加新的提醒</p>
          </div>
        ) : (
          <div className="space-y-2">
            {reminders.map((reminder, index) => (
              <div key={reminder.id} className="animate-slide-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <ReminderItem reminder={reminder} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ReminderList
