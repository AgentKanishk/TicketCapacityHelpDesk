import { 
  Sidebar, 
  SidebarProvider, 
  SidebarTrigger,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar'
import { 
  Bell, 
  Search, 
  User,
  HelpCircle,
  Zap,
  FileText,
  Calendar,
  PieChart,
  Grid3x3,
  Layers,
  Database,
  RefreshCw,
  BarChart3,
  Settings
} from 'lucide-react'
import { useState } from 'react'
import Tickets from './Tickets'

export default function Dashboard() {
  const [activeView, setActiveView] = useState('dashboard')

  return (
    <SidebarProvider>
      <div className="flex h-screen bg-gray-50 w-full">
        <Sidebar>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Help" onClick={() => setActiveView('dashboard')}>
                      <HelpCircle />
                      <span>Help</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Quick Actions">
                      <Zap />
                      <span>Quick Actions</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Tickets" onClick={() => setActiveView('tickets')} className="cursor-pointer">
                      <FileText />
                      <span>Tickets</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Calendar">
                      <Calendar />
                      <span>Calendar</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Analytics">
                      <PieChart />
                      <span>Analytics</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Apps">
                      <Grid3x3 />
                      <span>Apps</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Projects">
                      <Layers />
                      <span>Projects</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Database">
                      <Database />
                      <span>Database</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Sync">
                      <RefreshCw />
                      <span>Sync</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Reports">
                      <BarChart3 />
                      <span>Reports</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Settings">
                      <Settings />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
                />
              </div>

              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <Bell size={20} className="text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                  <User size={18} className="text-white" />
                </div>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-hidden">
          {activeView === 'tickets' ? (
            <div className="h-full flex">
              <Tickets />
            </div>
          ) : (
            <div className="p-6 overflow-y-auto h-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatsCard
                  title="Total Users"
                  value="2,543"
                  change="+12.5%"
                  isPositive={true}
                />
                <StatsCard
                  title="Revenue"
                  value="$45,231"
                  change="+8.2%"
                  isPositive={true}
                />
                <StatsCard
                  title="Orders"
                  value="1,234"
                  change="-3.1%"
                  isPositive={false}
                />
                <StatsCard
                  title="Growth"
                  value="23.5%"
                  change="+5.4%"
                  isPositive={true}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
                  <div className="space-y-4">
                    <ActivityItem
                      user="John Doe"
                      action="completed a task"
                      time="2 minutes ago"
                    />
                    <ActivityItem
                      user="Jane Smith"
                      action="created a new project"
                      time="15 minutes ago"
                    />
                    <ActivityItem
                      user="Mike Johnson"
                      action="updated the documentation"
                      time="1 hour ago"
                    />
                    <ActivityItem
                      user="Sarah Williams"
                      action="commented on an issue"
                      time="2 hours ago"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                  <div className="space-y-3">
                    <ActionButton text="Create New Project" />
                    <ActionButton text="Add Team Member" />
                    <ActionButton text="Generate Report" />
                    <ActionButton text="View Analytics" />
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Overview</h2>
                <p className="text-gray-600">
                  This is your main dashboard where you can view analytics, manage projects, and track your progress.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
    </SidebarProvider>
  )
}

function StatsCard({ title, value, change, isPositive }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-gray-900">{value}</p>
        <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
      </div>
    </div>
  )
}

function ActivityItem({ user, action, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
        <User size={18} className="text-gray-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-900">
          <span className="font-semibold">{user}</span> {action}
        </p>
        <p className="text-xs text-gray-500 mt-1">{time}</p>
      </div>
    </div>
  )
}

function ActionButton({ text }) {
  return (
    <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-blue-500 transition-colors text-gray-900 font-medium">
      {text}
    </button>
  )
}