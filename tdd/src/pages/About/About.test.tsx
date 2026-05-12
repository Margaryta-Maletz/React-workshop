import { describe, it, expect } from 'vitest'
import About from './About'
import { render, screen } from '@testing-library/react'


/*
 * Тестирование (About.test.tsx):
 * - Проверить, что страница рендерится без ошибок.
 * - Проверить наличие заголовка <h1> с текстом "About".
 * - Проверить наличие описательного параграфа <p>.
 * - Проверить, что контейнер имеет id="about".
 */

describe('About page', () => {
  it('page renders without errors', () => {
    render(<About />);

    expect(screen.getByTestId('about')).toBeInTheDocument();
  });

  it('renders an h1 heading with text "About"', () => {
    render(<About />);

    const h1 = screen.getByRole('heading', {
      level: 1,
      name: /about/i,
    });

    expect(h1).toBeInTheDocument();
  });

  it('renders a paragraph description', () => {
    render(<About />);

    expect(screen.getByText(/tdd workshop/i)).toBeInTheDocument();
  })
})

