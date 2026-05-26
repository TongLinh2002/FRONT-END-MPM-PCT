# MPM-PCT Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Xây dựng khung frontend MPM-PCT với layout đầy đủ, routing, và SummaryTab hiển thị đúng như ảnh mẫu.

**Architecture:** React Router v6 nested routes — AppLayout (Header + Sidebar) làm shell, ListReady page có tab navigation lồng nhau, SummaryTab hiển thị bảng dữ liệu tĩnh theo nhóm.

**Tech Stack:** Vite + React 18 + TypeScript + Tailwind CSS + shadcn/ui + React Router v6 + Vitest + React Testing Library

---

## File Map

| File | Trách nhiệm |
|---|---|
| `src/main.tsx` | Entry point |
| `src/App.tsx` | RouterProvider |
| `src/index.css` | Tailwind directives + base styles |
| `src/router/index.tsx` | Toàn bộ route config |
| `src/components/layout/AppLayout.tsx` | Shell: Header + Sidebar + Outlet |
| `src/components/layout/Header.tsx` | Logo, user button, logout button |
| `src/components/layout/Sidebar.tsx` | Nav items + 3D illustration placeholder |
| `src/pages/ListReady/index.tsx` | Breadcrumb + tab bar + project selector + Outlet |
| `src/pages/ListReady/tabs/SummaryTab.tsx` | Bảng dữ liệu tĩnh chính |
| `src/pages/ListReady/tabs/NUDDTab.tsx` | Placeholder |
| `src/pages/ListReady/tabs/SupplyChainTab.tsx` | Placeholder |
| `src/pages/ListReady/tabs/ProcessCapTab.tsx` | Placeholder |
| `src/pages/ListReady/tabs/BuildPlanningTab.tsx` | Placeholder |
| `src/pages/ListReady/tabs/QualityPlanTab.tsx` | Placeholder |
| `src/pages/ListReady/tabs/DemaaItmTab.tsx` | Placeholder |
| `src/pages/FileApproval/index.tsx` | Placeholder |
| `src/pages/NPISchedule/index.tsx` | Placeholder |
| `src/pages/ActivityLog/index.tsx` | Placeholder |
| `src/pages/SystemSettings/index.tsx` | Placeholder |
| `src/pages/HandBook/index.tsx` | Placeholder |

---

## Task 1: Project Initialization

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `src/index.css`

- [ ] **Step 1: Khởi tạo Vite project**

```powershell
cd "d:\NPM -PCT"
npm create vite@latest . -- --template react-ts
```

Khi hỏi "Current directory is not empty. Remove existing files and continue?" — chọn `y` (chỉ có file ảnh, không mất gì quan trọng).

- [ ] **Step 2: Cài dependencies**

```powershell
npm install
npm install react-router-dom
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @types/node
```

- [ ] **Step 3: Cài Tailwind**

```powershell
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

- [ ] **Step 4: Cấu hình tailwind.config.ts**

Thay nội dung file `tailwind.config.ts`:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Cấu hình src/index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background-color: #EEF4FF;
}
```

- [ ] **Step 6: Cài và init shadcn/ui**

```powershell
npx shadcn@latest init
```

Khi được hỏi:
- Style: `Default`
- Base color: `Slate`
- CSS variables: `yes`

Sau đó cài các components cần dùng:

```powershell
npx shadcn@latest add button badge select separator
```

- [ ] **Step 7: Cấu hình Vitest trong vite.config.ts**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
```

- [ ] **Step 8: Tạo test setup file**

Tạo `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 9: Cập nhật tsconfig.json để có path alias**

Mở `tsconfig.json`, thêm vào `compilerOptions`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

- [ ] **Step 10: Verify project chạy được**

```powershell
npm run dev
```

Expected: server khởi động tại `http://localhost:5173`, không có lỗi.

- [ ] **Step 11: Commit**

```powershell
git init
git add .
git commit -m "chore: initialize Vite + React + TS + Tailwind + shadcn/ui"
```

---

## Task 2: Router và Placeholder Pages

**Files:**
- Create: `src/router/index.tsx`
- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Create: tất cả placeholder pages
- Create: `src/test/router.test.tsx`

- [ ] **Step 1: Tạo tất cả placeholder pages**

Tạo `src/pages/FileApproval/index.tsx`:
```tsx
export default function FileApprovalPage() {
  return (
    <div className="bg-white rounded-xl p-8 text-center text-slate-400 text-sm">
      文件簽核 — coming soon
    </div>
  )
}
```

Tạo `src/pages/NPISchedule/index.tsx`:
```tsx
export default function NPISchedulePage() {
  return (
    <div className="bg-white rounded-xl p-8 text-center text-slate-400 text-sm">
      NPI Schedule — coming soon
    </div>
  )
}
```

Tạo `src/pages/ActivityLog/index.tsx`:
```tsx
export default function ActivityLogPage() {
  return (
    <div className="bg-white rounded-xl p-8 text-center text-slate-400 text-sm">
      操作記錄 — coming soon
    </div>
  )
}
```

Tạo `src/pages/SystemSettings/index.tsx`:
```tsx
export default function SystemSettingsPage() {
  return (
    <div className="bg-white rounded-xl p-8 text-center text-slate-400 text-sm">
      系統設置 — coming soon
    </div>
  )
}
```

Tạo `src/pages/HandBook/index.tsx`:
```tsx
export default function HandBookPage() {
  return (
    <div className="bg-white rounded-xl p-8 text-center text-slate-400 text-sm">
      使用說明 — coming soon
    </div>
  )
}
```

Tạo các tab placeholders — `src/pages/ListReady/tabs/NUDDTab.tsx`:
```tsx
export default function NUDDTab() {
  return <div className="p-6 text-slate-400 text-sm">NUDD — coming soon</div>
}
```

Tương tự cho `SupplyChainTab.tsx`, `ProcessCapTab.tsx`, `BuildPlanningTab.tsx`, `QualityPlanTab.tsx`, `DemaaItmTab.tsx` — cùng pattern, đổi tên hiển thị.

- [ ] **Step 2: Tạo router/index.tsx**

```tsx
import { createBrowserRouter, Navigate } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'
import FileApprovalPage from '@/pages/FileApproval'
import NPISchedulePage from '@/pages/NPISchedule'
import ListReadyPage from '@/pages/ListReady'
import SummaryTab from '@/pages/ListReady/tabs/SummaryTab'
import NUDDTab from '@/pages/ListReady/tabs/NUDDTab'
import SupplyChainTab from '@/pages/ListReady/tabs/SupplyChainTab'
import ProcessCapTab from '@/pages/ListReady/tabs/ProcessCapTab'
import BuildPlanningTab from '@/pages/ListReady/tabs/BuildPlanningTab'
import QualityPlanTab from '@/pages/ListReady/tabs/QualityPlanTab'
import DemaaItmTab from '@/pages/ListReady/tabs/DemaaItmTab'
import ActivityLogPage from '@/pages/ActivityLog'
import SystemSettingsPage from '@/pages/SystemSettings'
import HandBookPage from '@/pages/HandBook'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/list-ready/summary" replace /> },
      { path: 'file-approval', element: <FileApprovalPage /> },
      { path: 'npi-schedule', element: <NPISchedulePage /> },
      {
        path: 'list-ready',
        element: <ListReadyPage />,
        children: [
          { index: true, element: <Navigate to="summary" replace /> },
          { path: 'summary', element: <SummaryTab /> },
          { path: 'nudd', element: <NUDDTab /> },
          { path: 'supply-chain', element: <SupplyChainTab /> },
          { path: 'process-cap', element: <ProcessCapTab /> },
          { path: 'build-plan', element: <BuildPlanningTab /> },
          { path: 'quality-plan', element: <QualityPlanTab /> },
          { path: 'demaa-itm', element: <DemaaItmTab /> },
        ],
      },
      { path: 'activity-log', element: <ActivityLogPage /> },
      { path: 'system-settings', element: <SystemSettingsPage /> },
      { path: 'handbook', element: <HandBookPage /> },
    ],
  },
])
```

- [ ] **Step 3: Cập nhật App.tsx**

```tsx
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

export default function App() {
  return <RouterProvider router={router} />
}
```

- [ ] **Step 4: Cập nhật main.tsx**

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

- [ ] **Step 5: Commit**

```powershell
git add .
git commit -m "feat: add router config and placeholder pages"
```

---

## Task 3: Header Component

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/test/components/Header.test.tsx`

- [ ] **Step 1: Viết failing test**

Tạo `src/test/components/Header.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import Header from '@/components/layout/Header'

describe('Header', () => {
  it('renders MPM-PCT logo text', () => {
    render(<Header />)
    expect(screen.getByText('MPM-PCT')).toBeInTheDocument()
  })

  it('renders MPM program control tower subtitle', () => {
    render(<Header />)
    expect(screen.getByText('MPM program control tower')).toBeInTheDocument()
  })

  it('renders user button with 管理員', () => {
    render(<Header />)
    expect(screen.getByText('管理員')).toBeInTheDocument()
  })

  it('renders logout button with 登出', () => {
    render(<Header />)
    expect(screen.getByText('登出')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — verify FAIL**

```powershell
npx vitest run src/test/components/Header.test.tsx
```

Expected: FAIL — "Cannot find module '@/components/layout/Header'"

- [ ] **Step 3: Tạo Header.tsx**

Tạo thư mục `src/components/layout/`, sau đó tạo `src/components/layout/Header.tsx`:

```tsx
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
```

- [ ] **Step 4: Run test — verify PASS**

```powershell
npx vitest run src/test/components/Header.test.tsx
```

Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```powershell
git add .
git commit -m "feat: add Header component"
```

---

## Task 4: Sidebar Component

**Files:**
- Create: `src/components/layout/Sidebar.tsx`
- Create: `src/test/components/Sidebar.test.tsx`

- [ ] **Step 1: Viết failing test**

Tạo `src/test/components/Sidebar.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Sidebar from '@/components/layout/Sidebar'

const renderWithRouter = (initialPath = '/list-ready/summary') =>
  render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Sidebar />
    </MemoryRouter>
  )

describe('Sidebar', () => {
  it('renders all 6 nav items', () => {
    renderWithRouter()
    expect(screen.getByText('文件簽核')).toBeInTheDocument()
    expect(screen.getByText('NPI Schedule')).toBeInTheDocument()
    expect(screen.getByText('List Ready')).toBeInTheDocument()
    expect(screen.getByText('操作記錄')).toBeInTheDocument()
    expect(screen.getByText('系統設置')).toBeInTheDocument()
    expect(screen.getByText('使用說明')).toBeInTheDocument()
  })

  it('renders English sublabels', () => {
    renderWithRouter()
    expect(screen.getByText('File Approval')).toBeInTheDocument()
    expect(screen.getByText('Activity Log')).toBeInTheDocument()
    expect(screen.getByText('System Settings')).toBeInTheDocument()
    expect(screen.getByText('Hand Book')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — verify FAIL**

```powershell
npx vitest run src/test/components/Sidebar.test.tsx
```

Expected: FAIL

- [ ] **Step 3: Tạo Sidebar.tsx**

```tsx
import { NavLink } from 'react-router-dom'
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
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
                  : 'text-slate-600 hover:bg-slate-50'
              }`
            }
          >
            {({ isActive }: { isActive: boolean }) => (
              <>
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
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 flex justify-center">
        <div className="w-44 h-44 bg-gradient-to-br from-blue-50 to-cyan-100 rounded-2xl flex items-center justify-center">
          <span className="text-blue-300 text-xs text-center px-2">3D Illustration</span>
        </div>
      </div>
    </aside>
  )
}
```

- [ ] **Step 4: Run test — verify PASS**

```powershell
npx vitest run src/test/components/Sidebar.test.tsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```powershell
git add .
git commit -m "feat: add Sidebar component with nav items"
```

---

## Task 5: AppLayout Component

**Files:**
- Create: `src/components/layout/AppLayout.tsx`
- Create: `src/test/components/AppLayout.test.tsx`

- [ ] **Step 1: Viết failing test**

Tạo `src/test/components/AppLayout.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'

describe('AppLayout', () => {
  it('renders Header with MPM-PCT logo', () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    )
    expect(screen.getByText('MPM-PCT')).toBeInTheDocument()
  })

  it('renders Sidebar with List Ready nav item', () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    )
    expect(screen.getByText('List Ready')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — verify FAIL**

```powershell
npx vitest run src/test/components/AppLayout.test.tsx
```

Expected: FAIL

- [ ] **Step 3: Tạo AppLayout.tsx**

```tsx
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function AppLayout() {
  return (
    <div className="flex flex-col h-screen" style={{ backgroundColor: '#EEF4FF' }}>
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Run test — verify PASS**

```powershell
npx vitest run src/test/components/AppLayout.test.tsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```powershell
git add .
git commit -m "feat: add AppLayout shell component"
```

---

## Task 6: ListReady Page

**Files:**
- Create: `src/pages/ListReady/index.tsx`
- Create: `src/test/pages/ListReady.test.tsx`

- [ ] **Step 1: Viết failing test**

Tạo `src/test/pages/ListReady.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import ListReadyPage from '@/pages/ListReady'

const renderListReady = () =>
  render(
    <MemoryRouter initialEntries={['/list-ready/summary']}>
      <Routes>
        <Route path="/list-ready/*" element={<ListReadyPage />} />
      </Routes>
    </MemoryRouter>
  )

describe('ListReady Page', () => {
  it('renders breadcrumb with MPM-PCT', () => {
    renderListReady()
    expect(screen.getByText('MPM-PCT')).toBeInTheDocument()
  })

  it('renders all 7 tab labels', () => {
    renderListReady()
    expect(screen.getByText('Summary')).toBeInTheDocument()
    expect(screen.getByText('NUDD')).toBeInTheDocument()
    expect(screen.getByText('Supply chain')).toBeInTheDocument()
    expect(screen.getByText('Process capability')).toBeInTheDocument()
    expect(screen.getByText('Build planning')).toBeInTheDocument()
    expect(screen.getByText('Quality plan')).toBeInTheDocument()
    expect(screen.getByText('DEMAA & ITM')).toBeInTheDocument()
  })

  it('renders Project label', () => {
    renderListReady()
    expect(screen.getByText('Project')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — verify FAIL**

```powershell
npx vitest run src/test/pages/ListReady.test.tsx
```

Expected: FAIL

- [ ] **Step 3: Tạo src/pages/ListReady/index.tsx**

```tsx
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
        <span>List Ready</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-700 font-medium">Summary</span>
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
```

- [ ] **Step 4: Run test — verify PASS**

```powershell
npx vitest run src/test/pages/ListReady.test.tsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```powershell
git add .
git commit -m "feat: add ListReady page with tabs and project selector"
```

---

## Task 7: SummaryTab Component

**Files:**
- Create: `src/pages/ListReady/tabs/SummaryTab.tsx`
- Create: `src/test/pages/SummaryTab.test.tsx`

- [ ] **Step 1: Viết failing test**

Tạo `src/test/pages/SummaryTab.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react'
import SummaryTab from '@/pages/ListReady/tabs/SummaryTab'

describe('SummaryTab', () => {
  it('renders table column headers', () => {
    render(<SummaryTab />)
    expect(screen.getByText('Key Areas Report')).toBeInTheDocument()
    expect(screen.getByText('ODM Functional')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Phase 1')).toBeInTheDocument()
    expect(screen.getByText('Phase 8')).toBeInTheDocument()
  })

  it('renders all 4 group headers', () => {
    render(<SummaryTab />)
    expect(screen.getByText('NUDD')).toBeInTheDocument()
    expect(screen.getByText('Supply chain')).toBeInTheDocument()
    expect(screen.getByText('Process capability')).toBeInTheDocument()
    expect(screen.getByText('Build planning')).toBeInTheDocument()
  })

  it('renders data rows', () => {
    render(<SummaryTab />)
    expect(screen.getByText('NUDD summary and update')).toBeInTheDocument()
    expect(screen.getByText('Supply chain map')).toBeInTheDocument()
    expect(screen.getByText('PFMEA & QC flow chart')).toBeInTheDocument()
    expect(screen.getByText('RTB checklist')).toBeInTheDocument()
  })

  it('renders status badges with 待處理', () => {
    render(<SummaryTab />)
    const badges = screen.getAllByText('待處理')
    expect(badges.length).toBe(8)
  })

  it('renders ODM Functional values', () => {
    render(<SummaryTab />)
    expect(screen.getAllByText('MPM/Sales').length).toBe(2)
    expect(screen.getByText('OPS PE ME/EE')).toBeInTheDocument()
    expect(screen.getByText('OBE')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — verify FAIL**

```powershell
npx vitest run src/test/pages/SummaryTab.test.tsx
```

Expected: FAIL

- [ ] **Step 3: Tạo SummaryTab.tsx**

```tsx
import { Badge } from '@/components/ui/badge'

const PHASES = [1, 2, 3, 4, 5, 6, 7, 8] as const

interface SummaryRow {
  name: string
  phases: number[]
  odmFunctional: string
}

interface SummaryGroup {
  group: string
  rows: SummaryRow[]
}

const summaryData: SummaryGroup[] = [
  {
    group: 'NUDD',
    rows: [
      {
        name: 'NUDD summary and update',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'Phase 1RD Phase2~8OPSPE/SQE',
      },
    ],
  },
  {
    group: 'Supply chain',
    rows: [
      { name: 'Supply chain map', phases: [2, 7], odmFunctional: 'MPM/Sales' },
      { name: 'Single/sole source summary', phases: [3, 4, 5, 6, 7, 8], odmFunctional: 'MPM/Sales' },
    ],
  },
  {
    group: 'Process capability',
    rows: [
      {
        name: 'PFMEA & QC flow chart',
        phases: [1, 2, 3, 4, 5, 6, 7, 8],
        odmFunctional: 'OPS PE ME/EE',
      },
    ],
  },
  {
    group: 'Build planning',
    rows: [
      { name: 'L3/L6 packaging validation plan', phases: [3, 4, 5], odmFunctional: 'MPM' },
      { name: 'RTB checklist', phases: [3, 4, 5, 6, 7], odmFunctional: 'MPM' },
      { name: 'Test plan', phases: [2, 3, 4, 5, 6, 7], odmFunctional: 'PE EE/TE' },
      { name: 'FAI audit report', phases: [4, 5, 6], odmFunctional: 'OBE' },
    ],
  },
]

export default function SummaryTab() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-50">
            <th className="text-left px-4 py-3 font-medium text-slate-600 min-w-[220px]">
              Key Areas Report
            </th>
            {PHASES.map((p) => (
              <th
                key={p}
                className="text-center px-2 py-3 font-medium text-slate-600 w-16 whitespace-nowrap"
              >
                Phase {p}
              </th>
            ))}
            <th className="text-left px-4 py-3 font-medium text-slate-600 min-w-[180px]">
              ODM Functional
            </th>
            <th className="text-center px-4 py-3 font-medium text-slate-600 w-28">Status</th>
          </tr>
        </thead>
        <tbody>
          {summaryData.map((group) => (
            <>
              <tr key={group.group} className="bg-blue-50/60">
                <td
                  colSpan={11}
                  className="px-4 py-2 font-medium text-slate-700"
                >
                  {group.group}
                </td>
              </tr>
              {group.rows.map((row) => (
                <tr
                  key={row.name}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-4 py-3 text-slate-700">{row.name}</td>
                  {PHASES.map((p) => (
                    <td key={p} className="text-center px-2 py-3">
                      {row.phases.includes(p) && (
                        <span className="text-slate-600 font-medium">V</span>
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-slate-500 text-xs">{row.odmFunctional}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-500 hover:bg-blue-50"
                    >
                      待處理
                    </Badge>
                  </td>
                </tr>
              ))}
            </>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```

- [ ] **Step 4: Run all tests — verify PASS**

```powershell
npx vitest run
```

Expected: tất cả tests PASS

- [ ] **Step 5: Chạy dev server và kiểm tra visual**

```powershell
npm run dev
```

Mở `http://localhost:5173` — kiểm tra:
- Layout Header + Sidebar hiển thị đúng
- Sidebar: List Ready active (blue gradient)
- ListReady page: tabs, project dropdown hiển thị
- SummaryTab: bảng đúng với ảnh mẫu, badge "待處理" màu xanh

- [ ] **Step 6: Commit**

```powershell
git add .
git commit -m "feat: add SummaryTab with static data table"
```

---

## Verify Final State

- [ ] Chạy toàn bộ test suite: `npx vitest run` → tất cả PASS
- [ ] Chạy build check: `npm run build` → không lỗi TypeScript
- [ ] Visual check tại `http://localhost:5173` khớp với ảnh mẫu
