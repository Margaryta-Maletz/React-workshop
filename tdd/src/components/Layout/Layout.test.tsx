import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout'

function renderLayout(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<div>home-content</div>} />
          <Route path="about" element={<div>about-content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('Layout', () => {
  it('renders Home and About navigation links', () => {
    renderLayout()
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute(
      'href',
      '/about',
    )
  })

  it('renders nested route content via Outlet', () => {
    renderLayout('/about')
    expect(screen.getByText('about-content')).toBeInTheDocument()
  })

  it('marks the active link with the active class', () => {
    renderLayout('/about')
    const aboutLink = screen.getByRole('link', { name: /about/i })
    expect(aboutLink).toHaveClass('active')
    const homeLink = screen.getByRole('link', { name: /home/i })
    expect(homeLink).not.toHaveClass('active')
  })
})

