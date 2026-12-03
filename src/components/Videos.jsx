import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { tours } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Videos({ selectedId, onSelectTour }) {
  const { ref, visible } = useScrollReveal()
  const featured = tours.find((t) => t.id === selectedId) ?? tours[0]

  return (
    <section id="videos" className="section videos" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--in' : ''}`}>
        <p className="eyebrow">Destination films</p>
        <h2>See it before you go</h2>
        <p className="section__lead">
          Cinematic previews for each tour — switch packages to watch a different destination.
        </p>

        <div className="videos__layout">
          <motion.div
            className="videos__player"
            key={featured.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="videos__frame">
              <iframe
                title={`${featured.title} preview`}
                src={`${featured.heroVideo}?rel=0`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="videos__caption">
              <h3>{featured.title}</h3>
              <p>{featured.region}</p>
            </div>
          </motion.div>

          <ul className="videos__list">
            {tours.map((tour, i) => (
              <motion.li
                key={tour.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  type="button"
                  className={`videos__item ${tour.id === selectedId ? 'is-active' : ''}`}
                  onClick={() => onSelectTour(tour.id)}
                >
                  <span className="videos__thumb">
                    <img src={tour.image} alt="" />
                    <Play size={20} />
                  </span>
                  <span className="videos__info">
                    <strong>{tour.title}</strong>
                    <small>{tour.duration}</small>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
