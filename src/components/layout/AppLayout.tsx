import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AppLayout() {
  return (
    <div className="flex flex-col h-full" style={{ background: 'linear-gradient(90deg, #C7DBF8 0%, #DCEFF7 78.76%)' }}>
      <Header />
      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden px-6 pt-4 pb-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
