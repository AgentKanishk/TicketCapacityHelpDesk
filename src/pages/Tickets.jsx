import { MessageSquare, LayoutDashboard } from 'lucide-react'
import { useState } from 'react'
import MyTickets from '../components/MyTickets'


export default function Tickets() {
  const [activeTicketView, setActiveTicketView] = useState('mytickets')

  if (activeTicketView === 'mytickets') {
    return <MyTickets />
  }

  return (
    <div className="h-full bg-white border-r border-gray-200">
      <div className="p-4">
        <div className="mb-4">
          <button className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <span className="font-medium">TICKET VIEWS</span>
          </button>
        </div>

        <div className="space-y-1">
          <button 
            onClick={() => setActiveTicketView('mytickets')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <span className="text-sm font-medium">My Tickets</span>
            <span className="text-xs bg-blue-700 px-2 py-0.5 rounded">9</span>
          </button>

          <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
            <span className="text-sm font-medium">Past Due</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">4</span>
          </button>

          <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
            <span className="text-sm font-medium">High Priority</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">11</span>
          </button>

          <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
            <span className="text-sm font-medium">Unassigned</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">98</span>
          </button>

          <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
            <span className="text-sm font-medium">All Tickets</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">2,192</span>
          </button>
        </div>

        <div className="mt-6 mb-4">
          <button className="flex items-center gap-2 text-sm text-gray-600">
            <MessageSquare className="w-4 h-4" />
            <span className="font-medium">LIVE CHATS</span>
          </button>
        </div>

        <div className="mt-4">
          <button className="flex items-center gap-2 text-sm text-gray-600">
            <LayoutDashboard className="w-4 h-4" />
            <span className="font-medium">BOARDS</span>
          </button>
        </div>
      </div>
    </div>
  )
}