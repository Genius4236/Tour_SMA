import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { tours } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Gallery({ activeTourId }) {
  const { ref, visible } = useScrollReveal()
  const [filter, setFilter] = useState('all')

  const items = useMemo(() => {
    const list = tours.flatMap((t) =>
      t.gallery.map((src, i) => ({
        id: `${t.id}-${i}`,
        src,
        tourId: t.id,
        title: t.title,
        region: t.region,
      })),
    )
    if (filter === 'all') return list
    return list.filter((item) => item.tourId === filter)
  }, [filter])

  // return (
  //   <section id="gallery" className="section gallery" ref={ref}>
  //     <div className={`container reveal ${visible ? 'reveal--in' : ''}`}>
  //       <p className="eyebrow">Photo gallery</p>
  //       <h2>Moments from the trail</h2>
  //       <p className="section__lead">
  //         Browse real destination shots from each package — filter by tour or explore everything.
  //       </p>

  //       <div className="gallery__filters">
  //         <button
  //           type="button"
  //           className={filter === 'all' ? 'is-active' : ''}
  //           onClick={() => setFilter('all')}
  //         >
  //           All destinations
  //         </button>
  //         {tours.map((t) => (
  //           <button
  //             key={t.id}
  //             type="button"
  //             className={filter === t.id ? 'is-active' : ''}
  //             onClick={() => setFilter(t.id)}
  //           >
  //             {t.title.split(' ')[0]}
  //           </button>
  //         ))}
  //       </div>

  //       <motion.div layout className="gallery__masonry">
  //         {items.map((item, i) => (
  //           <motion.figure
  //             key={item.id}
  //             className={`gallery__item ${i % 5 === 0 ? 'gallery__item--tall' : ''}`}
  //             layout
  //             initial={{ opacity: 0, scale: 0.94 }}
  //             whileInView={{ opacity: 1, scale: 1 }}
  //             viewport={{ once: true }}
  //             transition={{ delay: (i % 6) * 0.06, duration: 0.45 }}
  //             whileHover={{ scale: 1.02 }}
  //           >
  //             <img src={item.src} alt={`${item.title} — ${item.region}`} loading="lazy" />
  //             <figcaption>
  //               <span>{item.title}</span>
  //               <small>{item.region}</small>
  //             </figcaption>
  //           </motion.figure>
  //         ))}
  //       </motion.div>
  //     </div>
  //   </section>
  // )
}
