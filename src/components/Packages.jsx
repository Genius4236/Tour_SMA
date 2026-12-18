import { motion } from 'framer-motion'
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

function PackageCard({ tour, index, onSelect, onRequestQuote, isActive }) {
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
      role="group"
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
        <button
          type="button"
          className="package-card__link"
          onClick={(event) => {
            event.stopPropagation()
            onRequestQuote?.(tour)
          }}
        >
          View details <ChevronRight size={16} />
        </button>
      </div>
    </motion.article>
  )
}

export default function Packages({ selectedId, onSelectTour, onRequestQuote }) {
  const { ref, visible } = useScrollReveal()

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
              onRequestQuote={onRequestQuote}
              isActive={tour.id === selectedId}
            />
          ))}
        </div>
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
        <img className="modal__hero" src={tour.image} alt={tour.title} />
        <div className="modal__body">
          <p className="eyebrow">{tour.region}</p>
          <h3 id="modal-title">{tour.title}</h3>
          <p>{tour.description}</p>
          <ul className="modal__meta">
            <li>
              <Calendar size={17} /> {tour.duration}
            </li>
            <li>
              <Star size={17} /> {tour.rating} rating
            </li>
            <li>
              <Users size={17} /> Group size: {tour.groupSize}
            </li>
          </ul>
          {tour.accommodation && (
            <section className="modal__section">
              <h4>Accommodation</h4>
              <p>{tour.accommodation.category}</p>
              <ul className="modal__list">
                {tour.accommodation.stays.map((stay) => (
                  <li key={stay}>{stay}</li>
                ))}
              </ul>
            </section>
          )}
          {tour.itinerary?.length > 0 && (
            <section className="modal__itinerary">
              <h4>Day-by-day itinerary</h4>
              {tour.itinerary.map((day) => (
                <article className="modal__day" key={day.day}>
                  <header>
                    <span>{day.day}</span>
                    <h5>{day.title}</h5>
                  </header>
                  <ul className="modal__list">
                    {day.activities.map((activity) => (
                      <li key={activity.title}>
                        <strong>{activity.title}</strong>
                        <p>{activity.description}</p>
                      </li>
                    ))}
                  </ul>
                  {day.stay && <p className="modal__stay">Overnight stay: {day.stay}</p>}
                </article>
              ))}
            </section>
          )}
          {/* <p className="modal__price">
            Package price <strong>₹{tour.price.toLocaleString('en-IN')}</strong>
          </p> */}
          <div className="modal__details">
            <section>
              <h4>Package highlights</h4>
              <ul className="check-list">
                {tour.highlights.map((highlight) => (
                  <li key={highlight}>
                    <Check size={18} /> {highlight}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4>What's included</h4>
              <ul className="check-list check-list--muted">
                {tour.includes.map((item) => (
                  <li key={item}>
                    <Check size={18} /> {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          {tour.exclusions?.length > 0 && (
            <section className="modal__section">
              <h4>Not included</h4>
              <ul className="modal__list">
                {tour.exclusions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          {(tour.travelInfo?.length > 0 || tour.emergencyContacts?.length > 0) && (
            <div className="modal__extras">
              {tour.travelInfo?.length > 0 && (
                <section className="modal__section">
                  <h4>Travel information</h4>
                  <ul className="modal__list">
                    {tour.travelInfo.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {tour.emergencyContacts?.length > 0 && (
                <section className="modal__section">
                  <h4>Emergency contacts</h4>
                  <ul className="modal__contacts">
                    {tour.emergencyContacts.map(({ label, number }) => (
                      <li key={label}>
                        <span>{label}</span>
                        <strong>{number}</strong>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
          {tour.gallery.length > 0 && (
            <section className="modal__gallery">
              <h4>Destination gallery</h4>
              <div>
                {tour.gallery.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${tour.title} destination ${index + 1}`}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
