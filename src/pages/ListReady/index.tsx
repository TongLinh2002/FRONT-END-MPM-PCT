import { NavLink, Outlet, useLocation } from 'react-router-dom'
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
  const location = useLocation()
  const activeTab = tabs.find((t) => location.pathname.startsWith(t.path))

  return (
    <div className="flex-1 flex flex-col gap-3 min-h-0">
      <div className="flex items-center gap-1 text-[17px] text-slate-500">
        <span>MPM-PCT</span>
        <ChevronRight className="w-4 h-4" />
        <span>List Ready</span>
        {activeTab && (
          <>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-700 font-medium">{activeTab.label}</span>
          </>
        )}
      </div>

      {/* Block 1: Tab bar — riêng biệt, chỉ rộng vừa đủ nội dung */}
      <div
        className="inline-flex items-center px-3 gap-1"
        style={{
          height: '56px',
          alignSelf: 'flex-start',
          background: 'rgba(255,255,255,0.61)',
          boxShadow: 'inset 0px 8px 11px 0px rgba(255,255,255,0.99)',
          borderRadius: '24px',
          border: '3px solid #FFFFFF',
        }}
      >
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className="text-[19px] font-semibold transition-all whitespace-nowrap"
            style={({ isActive }) =>
              isActive
                ? {
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '42px',
                    padding: '0 20px',
                    background: 'linear-gradient(90deg, #7AAFF9 0%, #8EE5F3 100%)',
                    boxShadow:
                      'inset -10px -10px 20px 0px #29D8FE, inset 10px 10px 10px 0px rgba(136,201,255,0.84), 10px 10px 20px 0px rgba(112,181,245,0.4)',
                    borderRadius: '12px',
                    border: '2px solid #FFFFFF',
                    color: '#FFFFFF',
                  }
                : {
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '42px',
                    padding: '0 20px',
                    borderRadius: '12px',
                    color: '#64748b',
                  }
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>

      {/* Block 2: Project selector + table — riêng biệt, fill remaining height */}
      <div
        className="flex-1 flex flex-col overflow-auto mb-4"
        style={{
          background: 'rgba(255,255,255,0.61)',
          boxShadow: 'inset 0px 8px 11px 0px rgba(255,255,255,0.99)',
          borderRadius: '24px',
          border: '3px solid #FFFFFF',
        }}
      >
        <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
          <span className="text-[17px] text-slate-600 font-medium">Project</span>
          <Select defaultValue="montu-gn1x">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="montu-gn1x">Montu GN1x</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
