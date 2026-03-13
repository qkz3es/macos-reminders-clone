import React from 'react'
import { ReminderList } from '../../types'

interface SidebarItemProps {
  list: ReminderList
  isSelected: boolean
  count: number
  onClick: () => void
}

const SidebarItem: React.FC<SidebarItemProps> = ({ list, isSelected, count, onClick }) => {
  const getIcon = () => {
    switch (list.icon) {
      case 'calendar':
        return '📅'
      case 'clock':
        return '⏰'
      case 'tray':
        return '📥'
      case 'flag':
        return '🚩'
      case 'briefcase':
        return '💼'
      case 'person':
        return '👤'
      case 'cart':
        return '🛒'
      default:
        return '📁'
    }
  }
  
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
        isSelected 
          ? 'bg-macos-blue text-white shadow-sm' 
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      <span className="text-lg">{getIcon()}</span>
      <span className="flex-1 text-sm font-medium text-left">{list.name}</span>
      {count > 0 && (
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
          isSelected ? 'bg-white/20' : 'bg-gray-200'
        }`}>
          {count}
        </span>
      )}
    </button>
  )
}

export default SidebarItem
