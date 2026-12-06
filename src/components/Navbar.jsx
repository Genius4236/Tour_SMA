import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/tours'

const navbarImage = '/WhatsApp%20Image%202026-12-06%20at%203.45.49%20PM.jpeg'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--solid' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#home" className="navbar__brand" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
        <img className="navbar__logo" src={navbarImage} alt="SMA Travels" />
      </a>

      <nav className="navbar__links" aria-label="Main">
        {navLinks.map((link) => (
          <button key={link.id} type="button" onClick={() => scrollTo(link.id)}>
            {link.label}
          </button>
        ))}
      </nav>

      <button type="button" className="btn btn--primary navbar__cta" onClick={() => scrollTo('packages')}>
        Book a trip
      </button>

      <button
        type="button"
        className="navbar__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => scrollTo(link.id)}
              >
                {link.label}
              </motion.button>
            ))}
            <button type="button" className="btn btn--primary" onClick={() => scrollTo('packages')}>
              Book a trip
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
