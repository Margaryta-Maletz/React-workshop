import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from './AppRoutes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

describe('AppRoutes', () => {
  it('renders the Home page at "/"', () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument()
  })

  it('renders the About page at "/about"', () => {
    renderAt('/about')
    expect(
      screen.getByRole('heading', { name: /^about$/i }),
    ).toBeInTheDocument()
  })

  it('renders the NotFound page for unknown routes', () => {
    renderAt('/this/does/not/exist')
    expect(
      screen.getByRole('heading', { name: /404/i }),
    ).toBeInTheDocument()
  })

  it('navigates from Home to About via the nav link', async () => {
    const user = userEvent.setup()
    renderAt('/')
    expect(
      screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /about/i }))

    expect(
      screen.getByRole('heading', { name: /^about$/i }),
    ).toBeInTheDocument()
  })

  it('navigates back home from the NotFound page', async () => {
    const user = userEvent.setup()
    renderAt('/missing')
    expect(
      screen.getByRole('heading', { name: /404/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /go home/i }))

    expect(
      screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument()
  })
})

