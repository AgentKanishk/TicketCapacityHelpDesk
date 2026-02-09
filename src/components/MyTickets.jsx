import { Search, ChevronDown, SlidersHorizontal, Mail, Eye, MoreHorizontal, Clock, Paperclip, Image as ImageIcon, Video, Send, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function MyTickets() {
  const [selectedTicket, setSelectedTicket] = useState('OPS-102')

  const tickets = [
    {
      id: 'APPS-216',
      title: 'Soluta quam velit',
      status: 'To Do',
      date: 'Jun 2',
      priority: 'high',
      users: ['user1', 'user2']
    },
    {
      id: 'OPS-102',
      title: 'Laudantium neque veritatis',
      status: 'To Do',
      date: 'Jun 2',
      priority: 'medium',
      users: ['user1', 'user2']
    },
    {
      id: 'APPS-216',
      title: 'Molestiae saepe illum',
      status: 'To Do',
      date: 'Jun 1',
      priority: 'low',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Dignissimos maiores porro',
      status: 'To Do',
      date: 'May 31',
      priority: 'medium',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Nihil porro repudiandae',
      status: 'To Do',
      date: 'May 31',
      priority: 'low',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Aspernatur cumque ipsum',
      status: 'To Do',
      date: 'May 30',
      priority: 'medium',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Culpa quos aliquam',
      status: 'To Do',
      date: 'May 30',
      priority: 'high',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Atque incidunt autem',
      status: 'To Do',
      date: 'May 30',
      priority: 'medium',
      users: ['user1']
    },
    {
      id: 'APPS-216',
      title: 'Ut sapiente sunt',
      status: 'Done',
      date: 'May 29',
      priority: 'low',
      users: ['user1']
    }
  ]

  return (
    <div className="flex h-full bg-gray-50">
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <button className="flex items-center gap-2 text-gray-900 font-medium">
              <span>My Tickets</span>
              <ChevronDown size={16} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <SlidersHorizontal size={18} className="text-gray-600" />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search tickets"
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {tickets.map((ticket, index) => (
            <div
              key={index}
              onClick={() => setSelectedTicket(ticket.id)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
                selectedTicket === ticket.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="mt-1" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{ticket.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        ticket.status === 'Done' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-900">{ticket.title}</h3>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{ticket.date}</span>
              </div>
              
              <div className="flex items-center gap-2 ml-6">
                <div className={`w-2 h-2 rounded-full ${
                  ticket.priority === 'high' ? 'bg-red-500' : 
                  ticket.priority === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                }`}></div>
                <div className="flex -space-x-2">
                  {ticket.users.map((user, i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white"></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white flex">
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-gray-500">OPS-102 (10066951B)</span>
                  <span className="text-sm text-gray-400">|</span>
                  <span className="text-sm text-gray-500">Created 11/14/22 12:32 PST</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-3">Laudantium neque veritatis</h1>
                
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                    To Do
                    <ChevronDown size={16} />
                  </button>
                  <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Mail size={18} className="text-gray-600" />
                    </button>
                    <div className="flex items-center gap-1">
                      <Eye size={18} className="text-gray-600" />
                      <span className="text-sm text-gray-600">2</span>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <MoreHorizontal size={18} className="text-gray-600" />
                    </button>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white"></div>
                      <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-white"></div>
                      <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-white"></div>
                    </div>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded">
                <span className="text-xl text-gray-500">×</span>
              </button>
            </div>

            <div className="flex gap-4 border-b border-gray-200">
              <button className="pb-2 px-1 border-b-2 border-blue-600 text-sm font-medium text-blue-600">
                Public Reply
              </button>
              <button className="pb-2 px-1 text-sm font-medium text-gray-600 hover:text-gray-900">
                Private Comment
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-sm text-gray-600">To:</span>
                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded">
                  <div className="w-5 h-5 rounded-full bg-orange-500"></div>
                  <span className="text-sm">Allison Westervelt &lt;awestervelt@email.com&gt;</span>
                  <button className="text-gray-500 hover:text-gray-700">×</button>
                </div>
                <button className="text-sm text-gray-500 ml-auto">Cc</button>
              </div>

              <div className="border border-gray-300 rounded-lg p-3">
                <textarea
                  placeholder="Add a reply..."
                  className="w-full text-sm text-gray-900 outline-none resize-none"
                  rows="3"
                ></textarea>
                
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <strong className="text-sm font-bold">B</strong>
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <em className="text-sm">I</em>
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <u className="text-sm">U</u>
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <ImageIcon size={16} className="text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <Paperclip size={16} className="text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <Clock size={16} className="text-gray-600" />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded">
                      <Video size={16} className="text-gray-600" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-sm text-gray-600 hover:text-gray-900">Add to KB</button>
                    <button className="p-2 hover:bg-gray-100 rounded">
                      <Send size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500 shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">Allie Harmon</span>
                    <span className="text-xs text-gray-500">Feb 9, 2022 10:31 AM</span>
                  </div>
                  <span className="text-xs text-gray-500 block mb-2">To Danny Amacher &lt;danny@capacity.com&gt;</span>
                  <p className="text-sm text-gray-700 mb-3">
                    Ex beatae aliquid mollitia. Enim doloremque molestiae voluptatem recusandae. Maxime beatae nostrum ut. Deserunt totam aut nihil quo beatae. Quas non delectus praesentium est illum vitae nemo iure.
                  </p>
                  <div className="flex gap-2">
                    <div className="bg-gray-100 px-3 py-2 rounded text-xs">
                      <div className="font-medium">Screen_shot.png</div>
                      <div className="text-gray-500">16 Jun 2022, 1:30 PM</div>
                    </div>
                    <div className="bg-gray-100 px-3 py-2 rounded text-xs">
                      <div className="font-medium">Screen_shot.png</div>
                      <div className="text-gray-500">16 Jun 2022, 1:30 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500 shrink-0"></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">Allie Harmon</span>
                    <span className="text-xs text-gray-500">Feb 9, 2022 10:31 AM</span>
                  </div>
                  <span className="text-xs text-gray-500 block mb-2">To Danny Amacher &lt;danny@capacity.com&gt;</span>
                  <p className="text-sm text-gray-700">
                    Dolorem similique et aliquid illum dolor. Vel quo magnam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-80 border-l border-gray-200 p-6 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Priority</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Medium</option>
                <option>High</option>
                <option>Low</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Assigned To</label>
                <button className="text-sm text-blue-600 hover:text-blue-700">Assign to me</button>
              </div>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Allie Harmon</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Project</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Administrative</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Ticket Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Task</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Due Date</label>
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Reporter</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Allie Harmon</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Tags</label>
              <button className="text-sm text-gray-600 hover:text-gray-900">Add Tag +</button>
            </div>

            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">TASKS</span>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">COLLECTED FIELDS</span>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">LINKED TICKETS</span>
                <span className="text-sm text-gray-500 mr-2">2</span>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">HISTORY</span>
                <ChevronRight size={16} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}