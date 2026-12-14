import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Packages, { PackageModal } from './components/Packages'
import Gallery from './components/Gallery'
import Videos from './components/Videos'
import DestinationsMap from './components/DestinationsMap'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { brand, tours } from './data/tours'

function App() {
  const [selectedId, setSelectedId] = useState(tours[0].id)
  const [modalTour, setModalTour] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Packages
          // selectedId={selectedId}
          onSelectTour={setSelectedId}
          onRequestQuote={(tour) => setModalTour(tour)}
        />
        <Gallery />
        <Videos selectedId={selectedId} onSelectTour={setSelectedId} />
        <DestinationsMap selectedId={selectedId} onSelectTour={setSelectedId} />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {modalTour && (
          <PackageModal tour={modalTour} onClose={() => setModalTour(null)} />
        )}
      </AnimatePresence>
      <a
        className="whatsapp-float"
        href={`https://wa.me/${brand.phone.replace(/\D/g, '')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.59 5.96L.04 24l6.25-1.64a11.9 11.9 0 0 0 5.79 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.51-8.41ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.45-4.45 9.89-9.91 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z"
          />
        </svg>
      </a>
    </>
  )
}

export default App
