import React from 'react'
import { useReminderStore } from '../../stores/reminderStore'
import SidebarItem from './SidebarItem'

const Sidebar: React.FC = () => {
  const { lists, selectedListId, selectList, getListReminders } = useReminderStore()
  
  const systemLists = lists.filter(l => l.isSystem)
  const customLists = lists.filter(l => !l.isSystem)
  
  return (
    <div className="w-64 h-full glass border-r border-gray-200/50 flex flex-col">
      <div className="p-4 border-b border-gray-200/50">
        <h1 className="text-xl font-semibold text-gray-800">提醒事项</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-hide p-2">
        <div className="mb-4">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            智能列表
          </h2>
          {systemLists.map((list) => (
            <SidebarItem
              key={list.id}
              list={list}
              isSelected={selectedListId === list.id}
              count={getListReminders(list.id).filter(r => !r.completed).length}
              onClick={() => selectList(list.id)}
            />
          ))}
        </div>
        
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            我的列表
          </h2>
          {customLists.map((list) => (
            <SidebarItem
              key={list.id}
              list={list}
              isSelected={selectedListId === list.id}
              count={getListReminders(list.id).filter(r => !r.completed).length}
              onClick={() => selectList(list.id)}
            />
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200/50">
        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-macos-blue hover:bg-blue-50 rounded-lg transition-colors">
          <span className="text-lg">+</span>
          <span>新建列表</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
