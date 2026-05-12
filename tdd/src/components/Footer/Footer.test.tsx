import { describe, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer, {DEFAULT_LINKS} from './Footer'

/*
 * Тестирование (Footer.test.tsx):
 * + Проверить, что компонент рендерится без ошибок.
 * + Проверить наличие landmark-роли "contentinfo" (тег <footer>).
 * + Проверить наличие <nav> с aria-label, описывающим назначение (например, "GitHub links").
 * + Проверить, что по умолчанию рендерятся ссылки на github.com:
 *     - все ссылки имеют href, содержащий "github.com";
 *     - target="_blank";
 *     - rel содержит "noopener".
 * - Проверить, что при передаче пропса `links` рендерятся именно они
 *   (label и href соответствуют переданным).
 * + Проверить, что при передаче пропса `year` он отображается в копирайте.
 * - Проверить, что без пропса `year` отображается текущий год.
 */

describe('Footer', () => {
  it('renders the footer landmark', () => {
    render(<Footer/>);
    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument();
  })
  it('renders the footer without error', () => {
    render(<Footer/>);
    const footer = screen.getByRole('contentinfo')
    expect(footer.tagName).toBe('FOOTER');
  })
  it('renders the nav with arial-label', () => {
    render(<Footer/>);
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveAttribute('aria-label','GitHub links');
  })
  it('renders link with correct attributes',()=>{
    render(<Footer/>);
    const links = screen.getAllByRole('link');

    links.forEach((link, i)=>{
      expect(link).toHaveAttribute ('href', DEFAULT_LINKS[i].href)
      expect(link).toHaveAttribute ('target','_blank')
      expect(link).toHaveAttribute ('rel','noopener noreferrer')
    }
    )
  })
  it('renders year in copyright',()=>{
    render(<Footer year={2026}/>);
    expect(screen.getByText(/2026/)).toBeInTheDocument();
  })
  
})

