import { LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shrink-0">
          <span className="text-white text-xs font-bold leading-none">CN</span>
        </div>
        <div>
          <div className="text-blue-500 font-bold text-lg leading-none">MPM-PCT</div>
          <div className="text-slate-400 text-xs mt-0.5">MPM program control tower</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-2 text-slate-600">
          <User className="w-4 h-4" />
          管理員
        </Button>
        <Button variant="outline" size="sm" className="gap-2 text-slate-600">
          <LogOut className="w-4 h-4" />
          登出
        </Button>
      </div>
    </header>
  )
}
