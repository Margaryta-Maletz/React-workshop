import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header'

function renderHeader(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Header />
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('renders a banner with main navigation', () => {
    renderHeader()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: /main/i }),
    ).toBeInTheDocument()
  })

  it('renders Home and About links with correct hrefs', () => {
    renderHeader()
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute(
      'href',
      '/about',
    )
  })

  it('marks Home link active on "/"', () => {
    renderHeader('/')
    expect(screen.getByRole('link', { name: /home/i })).toHaveClass('active')
    expect(screen.getByRole('link', { name: /about/i })).not.toHaveClass(
      'active',
    )
  })

  it('marks About link active on "/about"', () => {
    renderHeader('/about')
    expect(screen.getByRole('link', { name: /about/i })).toHaveClass('active')
    expect(screen.getByRole('link', { name: /home/i })).not.toHaveClass(
      'active',
    )
  })
})

