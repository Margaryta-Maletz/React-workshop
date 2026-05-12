import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  )
}

describe('Home page', () => {
  it('renders the Get started heading', () => {
    renderHome()
    expect(
      screen.getByRole('heading', { name: /get started/i, level: 1 }),
    ).toBeInTheDocument()
  })

/*  it('renders the Counter, TodoList and Rating components', () => {
    renderHome()
    expect(screen.getByRole('region', { name: /counter/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /todo list/i })).toBeInTheDocument()
    expect(screen.getByRole('radiogroup', { name: /rating/i })).toBeInTheDocument()
  })*/

  it('opens the info modal when the link is clicked', async () => {
    const user = userEvent.setup()
    renderHome()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /show info/i }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveTextContent(/simple informational modal/i)
  })

/*  it('closes the modal via the Close button', async () => {
    const user = userEvent.setup()
    renderHome()
    await user.click(screen.getByRole('link', { name: /show info/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /close dialog/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })*/
})
