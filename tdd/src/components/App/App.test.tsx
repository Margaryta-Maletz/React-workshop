import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders Home page (Get started heading) at "/"', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /get started/i }),
    ).toBeInTheDocument()
  })

  it('renders the main navigation', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByRole('navigation', { name: /main/i })).toBeInTheDocument()
  })
})
