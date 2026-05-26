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
    expect(screen.getAllByText('NPI Schedule').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('List Ready').length).toBeGreaterThanOrEqual(1)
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
