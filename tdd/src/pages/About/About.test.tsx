import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import About from './About'

describe('About page', () => {
  it('renders the About heading', () => {
    render(<About />)
    expect(
      screen.getByRole('heading', { name: /about/i }),
    ).toBeInTheDocument()
  })
})

