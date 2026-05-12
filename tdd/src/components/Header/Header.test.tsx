import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header'

// Михаил

function renderHeader(initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Header />
    </MemoryRouter>,
  )
}

/*
* Тестирование (Header.test.tsx):
* - Проверить, что компонент рендерится без ошибок.
* - Проверить наличие навигационных ссылок ("Home", "About").
* - Проверить корректность атрибутов href / to.
* - Проверить наличие aria-label у <nav>.
* - Проверить, что NavLink на главную имеет prop `end`.
*/

describe('Header', () => {
  it('renders a banner with main navigation', () => {
    renderHeader()

    expect(screen.getByRole('banner')).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
  })

  it('checking for navigation links ("Home", "About")', () => {
    renderHeader()

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/')

    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about')
  })
})

