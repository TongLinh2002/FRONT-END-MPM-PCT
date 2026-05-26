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
