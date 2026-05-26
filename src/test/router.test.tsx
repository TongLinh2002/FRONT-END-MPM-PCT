import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route, Navigate } from 'react-router-dom'
import FileApprovalPage from '@/pages/FileApproval'
import ActivityLogPage from '@/pages/ActivityLog'
import SummaryTab from '@/pages/ListReady/tabs/SummaryTab'

describe('Router navigation', () => {
  it('renders FileApproval page at /file-approval', () => {
    render(
      <MemoryRouter initialEntries={['/file-approval']}>
        <Routes>
          <Route path="/file-approval" element={<FileApprovalPage />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText(/文件簽核/)).toBeInTheDocument()
  })

  it('renders ActivityLog page at /activity-log', () => {
    render(
      <MemoryRouter initialEntries={['/activity-log']}>
        <Routes>
          <Route path="/activity-log" element={<ActivityLogPage />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText(/操作記錄/)).toBeInTheDocument()
  })

  it('renders SummaryTab at /list-ready/summary', () => {
    render(
      <MemoryRouter initialEntries={['/list-ready/summary']}>
        <Routes>
          <Route path="/list-ready/summary" element={<SummaryTab />} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText(/Summary|coming soon/)).toBeInTheDocument()
  })

  it('root / redirects to /list-ready/summary', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route index element={<Navigate to="/list-ready/summary" replace />} />
          <Route path="/list-ready/summary" element={<div>summary page</div>} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('summary page')).toBeInTheDocument()
  })
})
