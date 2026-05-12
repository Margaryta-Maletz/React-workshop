import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header'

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

  })
})

