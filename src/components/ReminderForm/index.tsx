import React, { useState, useEffect } from 'react'
import { Reminder, Priority } from '../../types'
import { useReminderStore } from '../../stores/reminderStore'

const ReminderForm: React.FC = () => {
  const { isFormOpen, closeForm, editingReminder, addReminder, updateReminder, lists, selectedListId } = useReminderStore()
  
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [priority, setPriority] = useState<Priority>('none')
  const [dueDate, setDueDate] = useState('')
  const [listId, setListId] = useState('')
  
  useEffect(() => {
    if (editingReminder) {
      setTitle(editingReminder.title)
      setNotes(editingReminder.notes || '')
      setPriority(editingReminder.priority)
      setDueDate(editingReminder.dueDate || '')
      setListId(editingReminder.listId)
    } else {
      setTitle('')
      setNotes('')
      setPriority('none')
      setDueDate('')
      setListId(selectedListId)
    }
  }, [editingReminder, selectedListId])
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    
    if (editingReminder) {
      updateReminder(editingReminder.id, {
        title: title.trim(),
        notes,
        priority,
        dueDate: dueDate || undefined,
        listId,
      })
    } else {
      addReminder({
        title: title.trim(),
        notes,
        priority,
        dueDate: dueDate || undefined,
        listId,
        completed: false,
      })
    }
    
    closeForm()
  }
  
  if (!isFormOpen) return null
  
  const customLists = lists.filter(l => !l.isSystem)
  
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 animate-fade-in" onClick={closeForm}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            {editingReminder ? '编辑提醒' : '新建提醒'}
          </h3>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入提醒标题..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-macos-blue/50 focus:border-macos-blue transition-all"
              autoFocus
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">备注</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="添加备注..."
              rows={3}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-macos-blue/50 focus:border-macos-blue transition-all resize-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">优先级</label>
            <div className="flex gap-2">
              {[
                { value: 'none', label: '无', color: 'gray' },
                { value: 'low', label: '低', color: 'priority-low' },
                { value: 'medium', label: '中', color: 'priority-medium' },
                { value: 'high', label: '高', color: 'priority-high' },
              ].map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value as Priority)}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    priority === p.value
                      ? `bg-${p.color} text-white`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">截止日期</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-macos-blue/50 focus:border-macos-blue transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">列表</label>
            <select
              value={listId}
              onChange={(e) => setListId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-macos-blue/50 focus:border-macos-blue transition-all"
            >
              {customLists.map((list) => (
                <option key={list.id} value={list.id}>
                  {list.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={closeForm}
              className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-macos-blue text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
              disabled={!title.trim()}
            >
              {editingReminder ? '保存' : '创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReminderForm
