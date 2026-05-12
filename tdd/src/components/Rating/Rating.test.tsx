import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Rating from './Rating'

describe('Rating', () => {
  it('renders 5 stars by default', () => {
    render(<Rating />)
    expect(screen.getAllByRole('radio')).toHaveLength(5)
  })

  it('renders a custom number of stars', () => {
    render(<Rating max={7} />)
    expect(screen.getAllByRole('radio')).toHaveLength(7)
  })

  it('starts with no rating selected by default', () => {
    render(<Rating />)
    expect(screen.getByText('0 / 5')).toBeInTheDocument()
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAttribute('aria-checked', 'false')
    }
  })

  it('selects a star on click and updates the value', async () => {
    const user = userEvent.setup()
    render(<Rating />)
    await user.click(screen.getByRole('radio', { name: /^3 stars$/i }))
    expect(screen.getByText('3 / 5')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /^3 stars$/i })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  })

  it('calls onChange with the selected value', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<Rating onChange={onChange} />)
    await user.click(screen.getByRole('radio', { name: /^4 stars$/i }))
    expect(onChange).toHaveBeenCalledWith(4)
  })

  it('respects defaultValue', () => {
    render(<Rating defaultValue={2} />)
    expect(screen.getByText('2 / 5')).toBeInTheDocument()
  })

  it('works in controlled mode', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    const { rerender } = render(<Rating value={1} onChange={onChange} />)
    expect(screen.getByText('1 / 5')).toBeInTheDocument()
    await user.click(screen.getByRole('radio', { name: /^5 stars$/i }))
    expect(onChange).toHaveBeenCalledWith(5)
    // value didn't change because it's controlled and parent didn't update
    expect(screen.getByText('1 / 5')).toBeInTheDocument()
    rerender(<Rating value={5} onChange={onChange} />)
    expect(screen.getByText('5 / 5')).toBeInTheDocument()
  })
})

