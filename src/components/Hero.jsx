import { motion } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { brand, stats } from '../data/tours'

const heroPhotos = [
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80',
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
          alt=""
        />
        <div className="hero__veil" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Private & small-group travel
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            Travel beyond the horizon
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
          >
            {brand.tagline} Packages include photography, destination films, and precise map locations.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.55 }}
          >
            <a href="#packages" className="btn btn--primary btn--lg">
              Explore packages
            </a>
            <a href="#destinations" className="btn btn--ghost btn--lg">
              <MapPin size={18} />
              View on map
            </a>
          </motion.div>

          <motion.ul
            className="hero__stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="hero__cards">
          {heroPhotos.map((src, i) => (
            <motion.figure
              key={src}
              className="hero__card"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
            >
              <img src={src} alt="" />
            </motion.figure>
          ))}
        </div>
      </div>

      <a href="#packages" className="hero__scroll" aria-label="Scroll to packages">
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
