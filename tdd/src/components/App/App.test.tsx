import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../AppRoutes/AppRoutes'

function renderAppAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

describe('App', () => {
  it('renders Home page (Get started heading) at "/"', () => {
    renderAppAt('/')
    expect(
      screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument()
  })

  it('renders the main navigation', () => {
    renderAppAt('/')
    expect(screen.getByRole('navigation', { name: /main/i })).toBeInTheDocument()
  })
})
