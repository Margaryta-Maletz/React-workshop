      Это FOOTER
      <footer/>
import './Footer.css'

/**NickKool
 * Компонент Footer — нижняя часть (подвал) приложения.
 *
 * Назначение:
 * - Отображается на всех страницах приложения как часть общего Layout.
 * - Содержит вспомогательную информацию: копирайт, ссылки на репозиторий
 *   проекта и систему отслеживания ошибок.
 * - Завершает визуальную структуру страницы.
 *
 * Что должен включать компонент:
 * 1. Семантический тег <footer> с ролью "contentinfo" (по умолчанию у <footer>),
 *    обёрнутый в className="app-footer" для стилизации.
 *
 * 2. Блок навигации со ссылками:
 *    - Семантический тег <nav> с aria-label, описывающим назначение
 *      (например, "GitHub links").
 *    - Список <ul className="footer-links"> со ссылками <a>.
 *    - Внешние ссылки должны открываться в новой вкладке: target="_blank"
 *      и rel="noopener noreferrer".
 *
 * 3. Блок с копирайтом:
 *    - Параграф <p className="footer-copy"> с текстом вида
 *      "© {year} React Workshop".
 *    - По умолчанию используется текущий год.
 *
 * Пропсы:
 * - links?: FooterLink[] — массив ссылок { label, href }. По умолчанию —
 *   ссылки на проект и issues на GitHub.
 * - year?: number — год для копирайта. По умолчанию — текущий год.
 *
 * Требования к доступности (a11y):
 * - Использовать семантические HTML-теги (<footer>, <nav>, <ul>, <li>, <a>).
 * - У <nav> должен быть aria-label.
 * - Внешние ссылки должны быть безопасны (rel="noopener noreferrer").
 * - Контраст текста и фона должен соответствовать WCAG AA.
 *
 * Требования к стилизации:
 * - Стили вынесены в отдельный файл Footer.css.
 * - Подвал должен быть адаптивным (mobile-first).
 *
 */

export type FooterLink = {
  label: string
  href: string
}

export type FooterProps = {
  links?: FooterLink[]
  year?: number
}

const DEFAULT_LINKS: FooterLink[] = [
  { label: 'Project on GitHub', href: 'https://github.com/' },
  { label: 'Report an issue', href: 'https://github.com/issues' },
]

function Footer({ links = DEFAULT_LINKS, year = new Date().getFullYear() }: FooterProps) {
  return (
      <footer className="app-footer">
        <nav aria-label='GitHub links'>
          <ul className="footer-links">
            {links.map((link)=>(
              <li key={link.href}>
              <a href={link.href} target='_blank' rel="noopener noreferrer">
                {link.label}
              </a>
              </li>
            ))}

          </ul>  
        </nav>
        <p className="footer-copy">
          {year} React Workshop
        </p>
      </footer>
  );
}

export default Footer;
