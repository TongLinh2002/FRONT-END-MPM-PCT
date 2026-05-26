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
