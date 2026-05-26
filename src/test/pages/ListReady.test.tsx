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
