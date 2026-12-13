import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar,
  Star,
  Users,
  Check,
  X,
  ChevronRight,
} from 'lucide-react'
import { tours } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'

function PackageCard({ tour, index, onSelect, isActive }) {
  return (
    <motion.article
      className={`package-card ${isActive ? 'package-card--active' : ''}`}
      layout
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      onClick={() => onSelect(tour.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(tour.id)}
    >
      <div className="package-card__media">
        <img src={tour.image} alt={tour.title} loading="lazy" />
        {/* if WANNA SET THE PRICE THEN UNCOMMENT BELOW CODE */}
        {/* <div className="package-card__price">
          <span>From</span>
          <strong>₹{tour.price.toLocaleString()}</strong>
        </div> */}
      </div>
      <div className="package-card__body">
        <p className="package-card__region">{tour.region}</p>
        <h3>{tour.title}</h3>
        <p className="package-card__desc">{tour.description}</p>
        <ul className="package-card__meta">
          <li>
            <Calendar size={16} /> {tour.duration}
          </li>
          <li>
            <Star size={16} /> {tour.rating}
          </li>
          <li>
            <Users size={16} /> {tour.groupSize}
          </li>
        </ul>
        <span className="package-card__link">
          View details <ChevronRight size={16} />
        </span>
      </div>
    </motion.article>
  )
}

export default function Packages({ selectedId, onSelectTour, onRequestQuote }) {
  const { ref, visible } = useScrollReveal()
  const selected = tours.find((t) => t.id === selectedId) ?? tours[0]

  return (
    <section id="packages" className="section packages" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--in' : ''}`}>
        <p className="eyebrow">Tour packages</p>
        <h2>Complete itineraries, ready to book</h2>
        <p className="section__lead">
          Every package includes day-by-day plans, gallery previews, destination video, and map pin.
        </p>

        <div className="packages__grid">
          {tours.map((tour, i) => (
            <PackageCard
              key={tour.id}
              tour={tour}
              index={i}
              onSelect={onSelectTour}
              isActive={tour.id === selectedId}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* <motion.div
            key={selected.id}
            className="package-detail"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            <div className="package-detail__header">
              <div>
                <p className="eyebrow">{selected.region}</p>
                <h3>{selected.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onRequestQuote?.(selected)}
              >
                Request quote
              </button>
            </div>

            <div className="package-detail__cols">
              <div>
                <h4>Highlights</h4>
                <ul className="check-list">
                  {selected.highlights.map((h) => (
                    <li key={h}>
                      <Check size={18} /> {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Included</h4>
                <ul className="check-list check-list--muted">
                  {selected.includes.map((h) => (
                    <li key={h}>
                      <Check size={18} /> {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="package-detail__thumb">
                <img src={selected.image} alt="" />
              </div>
            </div>
          </motion.div> */}
        </AnimatePresence>
      </div>
    </section>
  )
}

export function PackageModal({ tour, onClose }) {
  if (!tour) return null

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        className="modal"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>
        <img className="modal__hero" src={tour.image} alt="" />
        <div className="modal__body">
          <h3 id="modal-title">{tour.title}</h3>
          <p>{tour.description}</p>
          <p className="modal__price">
            From <strong>${tour.price.toLocaleString()}</strong> · {tour.duration}
          </p>
          <button type="button" className="btn btn--primary btn--block">
            Reserve this package
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
