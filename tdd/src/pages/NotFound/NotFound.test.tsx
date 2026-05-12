import { describe, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import NotFound from './NotFound'

/*
 * Тестирование (NotFound.test.tsx):
 * - Проверить, что страница рендерится без ошибок (внутри MemoryRouter,
 *   т.к. используется <Link> из react-router-dom).
 * - Проверить наличие заголовка <h1> с текстом, содержащим "404".
 * - Проверить наличие пояснительного параграфа <p>.
 * - Проверить наличие ссылки с текстом "Go home" и href="/".
 * - Проверить, что контейнер имеет id="not-found".
 */

describe('NotFound page', () => {
  beforeEach(() => (
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    ))
  );

it('renders the NotFound page and the container has id="not-found"', () => {

  // TestingLibraryElementError: Unable to find an accessible element with the role "section"
/*
  Explanation:
HTML <section> does not map to an ARIA role named "section".
That role doesn't exist in the ARIA spec, so getByRole('section') will always throw.
A <section> exposes the implicit role region only when it has an accessible name (aria-label or aria-labelledby).
Without one, it's effectively roleless/generic.
*/

  // const notFound = screen.getByRole('section')

  //expect(notFound).toBeInTheDocument();

  const findById = document.querySelector('#not-found');
  expect(findById).not.toBeNull();
  expect(findById).toHaveAttribute('id', 'not-found');
})

it('<h1> heading with text containing "404"', () => {
  const head = screen.getByRole('heading', { level: 1 })

  expect(head).toBeInTheDocument();
  expect(head).toHaveTextContent('404');
})

it('explanatory paragraph <p>', () => {
  const paragraph = screen.getByRole('paragraph')

  expect(paragraph).toBeInTheDocument();
})


it('renders the NotFound page', () => {
  const paragraph = screen.getByRole('paragraph')

  expect(paragraph).toBeInTheDocument();
})

it('links with the text "Go home" and href="/"', () => {
  const link = screen.getByRole('link', {name: /Go home/i})

  expect(link).toBeInTheDocument();
  expect(link).toHaveAttribute('href', '/')
})



})
