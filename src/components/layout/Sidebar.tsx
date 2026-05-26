import { NavLink, useLocation } from 'react-router-dom'
import {
  FileText,
  Calendar,
  List,
  Activity,
  Settings,
  BookOpen,
  type LucideIcon,
} from 'lucide-react'

interface NavItem {
  icon: LucideIcon
  label: string
  sublabel: string
  path: string
}

const navItems: NavItem[] = [
  { icon: FileText, label: '文件簽核', sublabel: 'File Approval', path: '/file-approval' },
  { icon: Calendar, label: 'NPI Schedule', sublabel: 'NPI Schedule', path: '/npi-schedule' },
  { icon: List, label: 'List Ready', sublabel: 'List Ready', path: '/list-ready/summary' },
  { icon: Activity, label: '操作記錄', sublabel: 'Activity Log', path: '/activity-log' },
  { icon: Settings, label: '系統設置', sublabel: 'System Settings', path: '/system-settings' },
  { icon: BookOpen, label: '使用說明', sublabel: 'Hand Book', path: '/handbook' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path || location.pathname.startsWith(item.path + '/')

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <item.icon
                className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`}
              />
              <div className="min-w-0">
                <div
                  className={`text-sm font-medium leading-tight ${
                    isActive ? 'text-white' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </div>
                <div
                  className={`text-xs leading-tight mt-0.5 ${
                    isActive ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  {item.sublabel}
                </div>
              </div>
            </NavLink>
          )
        })}
      </nav>
      <div className="p-4 flex justify-center">
        <div className="w-44 h-44 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl flex items-center justify-center">
          <span className="text-blue-300 text-xs text-center px-2">3D Illustration</span>
        </div>
      </div>
    </aside>
  )
}
