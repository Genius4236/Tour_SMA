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
import { tours } from './data/tours'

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
    </>
  )
}

export default App
