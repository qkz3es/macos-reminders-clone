import React from 'react'
import Toolbar from './components/Toolbar'
import Sidebar from './components/Sidebar'
import ReminderList from './components/ReminderList'
import ReminderForm from './components/ReminderForm'

function App() {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col overflow-hidden">
      <Toolbar />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <ReminderList />
      </div>
      
      <ReminderForm />
    </div>
  )
}

export default App
