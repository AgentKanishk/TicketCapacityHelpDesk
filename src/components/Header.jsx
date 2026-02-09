import { Search, Bell, HelpCircle, Trash2, ChevronDown } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-linear-to-r from-blue-900 to-blue-700 text-white px-6 py-3 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span className="text-blue-700 font-bold text-xl">C</span>
          </div>
          <span className="text-xl font-semibold">Helpdesk</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-300" size={18} />
          <input
            type="text"
            placeholder="Search Capacity..."
            className="w-full pl-12 pr-4 py-2.5 bg-blue-800 bg-opacity-50 border border-blue-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-blue-800"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors">
          <span>Create</span>
          <ChevronDown size={16} />
        </button>
        <button className="p-2 hover:bg-blue-800 rounded-lg transition-colors">
          <HelpCircle size={20} />
        </button>
        <button className="p-2 hover:bg-blue-800 rounded-lg transition-colors">
          <Trash2 size={20} />
        </button>
        <button className="p-2 hover:bg-blue-800 rounded-lg transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="flex items-center gap-2 hover:bg-blue-800 rounded-lg p-1 pr-3 transition-colors">
          <div className="w-9 h-9 rounded-full bg-linear-to-br from-orange-400 to-pink-500 flex items-center justify-center font-semibold">
            AH
          </div>
        </button>
      </div>
    </header>
  )
}