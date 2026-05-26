import { NavLink, Outlet } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const tabs = [
  { label: 'Summary', path: '/list-ready/summary' },
  { label: 'NUDD', path: '/list-ready/nudd' },
  { label: 'Supply chain', path: '/list-ready/supply-chain' },
  { label: 'Process capability', path: '/list-ready/process-cap' },
  { label: 'Build planning', path: '/list-ready/build-plan' },
  { label: 'Quality plan', path: '/list-ready/quality-plan' },
  { label: 'DEMAA & ITM', path: '/list-ready/demaa-itm' },
]

export default function ListReadyPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 text-sm text-slate-500">
        <span>MPM-PCT</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-700 font-medium">List Ready</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200 px-2 overflow-x-auto">
          {tabs.map((tab) => (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-blue-500 text-blue-500'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
          <span className="text-sm text-slate-600 font-medium">Project</span>
          <Select defaultValue="montu-gn1x">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="montu-gn1x">Montu GN1x</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Outlet />
      </div>
    </div>
  )
}
