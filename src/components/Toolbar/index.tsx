import React from 'react'
import { useReminderStore } from '../../stores/reminderStore'

const Toolbar: React.FC = () => {
  const { searchQuery, setSearchQuery, openForm } = useReminderStore()
  
  return (
    <div className="h-14 glass border-b border-gray-200/50 flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="搜索"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-100/80 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-macos-blue/50 w-64 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button
          onClick={() => openForm()}
          className="flex items-center gap-2 px-4 py-2 bg-macos-blue text-white rounded-lg text-sm font-medium hover:bg-blue-600 active:scale-95 transition-all shadow-sm"
        >
          <span className="text-lg">+</span>
          <span>新建提醒</span>
        </button>
      </div>
    </div>
  )
}

export default Toolbar
