import './Footer.css'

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
      <nav aria-label="GitHub links">
        <ul className="footer-links">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="footer-copy">© {year} React Workshop</p>
    </footer>
  )
}

export default Footer

