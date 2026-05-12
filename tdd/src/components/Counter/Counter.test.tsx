import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import Counter from './Counter'

describe('Counter', () => {
  it('renders with initial value (0 by default)', () => {
    render(<Counter />)
    expect(screen.getByTestId('counter-value')).toHaveTextContent('0')
  })

  it('respects custom initial value', () => {
    render(<Counter initial={5} />)
    expect(screen.getByTestId('counter-value')).toHaveTextContent('5')
  })

  it('increments and decrements by step', async () => {
    const user = userEvent.setup()
    render(<Counter step={2} />)
    await user.click(screen.getByRole('button', { name: /increment/i }))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('2')
    await user.click(screen.getByRole('button', { name: /decrement/i }))
    await user.click(screen.getByRole('button', { name: /decrement/i }))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('-2')
  })

  it('resets to initial value', async () => {
    const user = userEvent.setup()
    render(<Counter initial={3} />)
    await user.click(screen.getByRole('button', { name: /increment/i }))
    await user.click(screen.getByRole('button', { name: /increment/i }))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('5')
    await user.click(screen.getByRole('button', { name: /reset/i }))
    expect(screen.getByTestId('counter-value')).toHaveTextContent('3')
  })
})

