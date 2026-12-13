import { Compass } from 'lucide-react'
import { brand, navLinks } from '../data/tours'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Compass size={24} />
          <span>{brand.name}</span>
          <p>{brand.tagline}</p>
        </div>
        <nav aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="footer__copy">
          © {year} {brand.name}. 
          {/* Demo site — images via Unsplash, maps via OpenStreetMap. */}
        </p>
      </div>
    </footer>
  )
}
