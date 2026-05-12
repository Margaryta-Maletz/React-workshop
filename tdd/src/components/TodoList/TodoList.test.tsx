import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import TodoList from './TodoList'

describe('TodoList', () => {
  it('shows empty state initially', () => {
    render(<TodoList />)
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument()
  })

  it('adds a todo via the form', async () => {
    const user = userEvent.setup()
    render(<TodoList />)
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /^add$/i }))
    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.queryByText(/no todos yet/i)).not.toBeInTheDocument()
  })

  it('does not add empty/whitespace todos', async () => {
    const user = userEvent.setup()
    render(<TodoList />)
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), '   ')
    await user.click(screen.getByRole('button', { name: /^add$/i }))
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument()
  })

  it('toggles a todo as done', async () => {
    const user = userEvent.setup()
    render(<TodoList />)
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), 'Read book')
    await user.click(screen.getByRole('button', { name: /^add$/i }))
    const checkbox = screen.getByRole('checkbox', { name: /toggle read book/i })
    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('removes a todo', async () => {
    const user = userEvent.setup()
    render(<TodoList />)
    await user.type(screen.getByPlaceholderText(/what needs to be done/i), 'Trash me')
    await user.click(screen.getByRole('button', { name: /^add$/i }))
    expect(screen.getByText('Trash me')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /remove trash me/i }))
    expect(screen.queryByText('Trash me')).not.toBeInTheDocument()
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument()
  })
})

