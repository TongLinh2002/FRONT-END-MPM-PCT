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
    expect(screen.getAllByText('List Ready').length).toBeGreaterThanOrEqual(1)
  })
})
