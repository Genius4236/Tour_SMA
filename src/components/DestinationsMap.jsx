import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { motion } from 'framer-motion'
import { tours } from '../data/tours'
import { useScrollReveal } from '../hooks/useScrollReveal'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

function FlyTo({ coords, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(coords, zoom, { duration: 1.4 })
  }, [map, coords, zoom])
  return null
}

export default function DestinationsMap({ selectedId, onSelectTour }) {
  const { ref, visible } = useScrollReveal()
  const selected = tours.find((t) => t.id === selectedId) ?? tours[0]

  // return (
  //   <section id="destinations" className="section map-section" ref={ref}>
  //     <div className={`container reveal ${visible ? 'reveal--in' : ''}`}>
  //       <p className="eyebrow">Live map</p>
  //       <h2>Pin your next adventure</h2>
  //       <p className="section__lead">
  //         Interactive OpenStreetMap view — click a destination chip or marker to fly there.
  //       </p>

  //       <div className="map-section__layout">
  //         <div className="map-section__chips">
  //           {tours.map((t) => (
  //             <motion.button
  //               key={t.id}
  //               type="button"
  //               className={t.id === selectedId ? 'is-active' : ''}
  //               onClick={() => onSelectTour(t.id)}
  //               whileHover={{ scale: 1.03 }}
  //               whileTap={{ scale: 0.98 }}
  //             >
  //               {t.title}
  //             </motion.button>
  //           ))}
  //         </div>

  //         <motion.div
  //           className="map-section__map"
  //           initial={{ opacity: 0, scale: 0.98 }}
  //           whileInView={{ opacity: 1, scale: 1 }}
  //           viewport={{ once: true }}
  //           transition={{ duration: 0.6 }}
  //         >
  //           <MapContainer
  //             center={[20, 0]}
  //             zoom={2}
  //             scrollWheelZoom={false}
  //             className="leaflet-map"
  //           >
  //             <TileLayer
  //               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  //               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  //             />
  //             {tours.map((t) => (
  //               <Marker
  //                 key={t.id}
  //                 position={t.coords}
  //                 eventHandlers={{
  //                   click: () => onSelectTour(t.id),
  //                 }}
  //               >
  //                 <Popup>
  //                   <strong>{t.title}</strong>
  //                   <br />
  //                   {t.region}
  //                   <br />
  //                   From ${t.price.toLocaleString()}
  //                 </Popup>
  //               </Marker>
  //             ))}
  //             <FlyTo coords={selected.coords} zoom={selected.zoom} />
  //           </MapContainer>

  //           <aside className="map-section__info">
  //             <img src={selected.image} alt="" />
  //             <div>
  //               <h3>{selected.title}</h3>
  //               <p>{selected.description}</p>
  //               <p className="map-section__coords">
  //                 {selected.coords[0].toFixed(2)}°N · {selected.coords[1].toFixed(2)}°E
  //               </p>
  //             </div>
  //           </aside>
  //         </motion.div>
  //       </div>
  //     </div>
  //   </section>
  // )
}
