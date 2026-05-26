import { NavLink, useLocation } from 'react-router-dom'
import fileApprovalIcon from '@/img/Frame@3x(2).png'
import npiScheduleIcon from '@/img/Frame@3x(3).png'
import listReadyIcon from '@/img/Frame@3x(4).png'
import activityLogIcon from '@/img/Frame@3x(5).png'
import systemSettingsIcon from '@/img/Frame@3x(6).png'
import handBookIcon from '@/img/Frame@3x(7).png'
import illustrationImg from '@/img/圖層 0 6@3x.png'

interface NavItem {
  icon: string
  label: string
  sublabel: string
  path: string
}

const navItems: NavItem[] = [
  { icon: fileApprovalIcon, label: '文件簽核', sublabel: 'File Approval', path: '/file-approval' },
  { icon: npiScheduleIcon, label: 'NPI Schedule', sublabel: 'NPI Schedule', path: '/npi-schedule' },
  { icon: listReadyIcon, label: 'List Ready', sublabel: 'List Ready', path: '/list-ready/summary' },
  { icon: activityLogIcon, label: '操作記錄', sublabel: 'Activity Log', path: '/activity-log' },
  { icon: systemSettingsIcon, label: '系統設置', sublabel: 'System Settings', path: '/system-settings' },
  { icon: handBookIcon, label: '使用說明', sublabel: 'Hand Book', path: '/handbook' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-[290px] flex flex-col shrink-0 rounded-3xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.5)' }}>
      <nav className="flex-shrink-0 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path || location.pathname.startsWith(item.path + '/')

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-4 transition-all hover:opacity-90"
              style={isActive ? {
                height: '76px',
                borderRadius: '38px',
                background: 'linear-gradient(276deg, #C7E3FF 0%, #5E97FF 53.85%, #C7E3FF 100%) padding-box, linear-gradient(180deg, rgba(255,255,255,1), rgba(94,169,255,1), rgba(255,255,255,1)) border-box',
                border: '2px solid transparent',
                boxShadow: '0px 3px 5px 0px rgba(94,212,255,0.15), 0px 37px 14px 0px rgba(94,212,255,0.02)',
              } : {
                height: '76px',
                borderRadius: '38px',
              }}
            >
              <img
                src={item.icon}
                alt={item.label}
                width={32}
                height={32}
                className="w-8 h-8 shrink-0"
                style={{ filter: isActive ? 'brightness(0) invert(1)' : undefined }}
              />
              <div className="min-w-0">
                <div
                  className={`text-[20px] font-medium leading-tight ${
                    isActive ? 'text-white' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </div>
                <div
                  className={`text-[15px] leading-tight mt-0.5 ${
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
      <div className="flex-1 min-h-0 overflow-hidden">
        <img
          src={illustrationImg}
          alt="COMPAL"
          width={336}
          height={265}
          className="w-full h-full object-cover"
          style={{ borderRadius: 0 }}
        />
      </div>
    </aside>
  )
}
