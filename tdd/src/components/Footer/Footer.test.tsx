import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders a contentinfo landmark', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders default GitHub links pointing to github.com', () => {
    render(<Footer />)
    const nav = screen.getByRole('navigation', { name: /github/i })
    const links = within(nav).getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('href', expect.stringContaining('github.com'))
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
    }
  })

  it('renders custom links when provided', () => {
    render(
      <Footer
        links={[
          { label: 'My repo', href: 'https://github.com/me/repo' },
        ]}
      />,
    )
    const link = screen.getByRole('link', { name: /my repo/i })
    expect(link).toHaveAttribute('href', 'https://github.com/me/repo')
  })

  it('renders the provided year in the copyright', () => {
    render(<Footer year={2030} />)
    expect(screen.getByText(/2030/)).toBeInTheDocument()
  })
})

