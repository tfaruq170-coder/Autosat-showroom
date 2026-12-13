import { useEffect, useState } from 'react'
import { Route, Routes, matchPath, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'
import Loader from '@/components/ui/Loader'
import Home from '@/pages/Home'
import Placeholder from '@/pages/Placeholder'
import Inventory from '@/pages/Inventory'
import VehicleDetail from '@/pages/VehicleDetail'
import About from '@/pages/About'
import WhatsAppButton from '@/components/WhatsAppButton'
import Contact from '@/pages/Contact'
const page = (title: string, note: string) => <PageTransition><Placeholder title={title} note={note} /></PageTransition>
export default function App() {
  const location = useLocation()
  const navType = useNavigationType()
  // Opened from the inventory? Keep that page mounted underneath and show the vehicle as a layer above it.
  const background = (location.state as { background?: typeof location } | null)?.background
  const overlaySlug = background ? matchPath('/inventory/:slug', location.pathname)?.params.slug : undefined
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1900); return () => clearTimeout(t) }, [])
  useEffect(() => { if (navType !== 'POP' && !overlaySlug) window.scrollTo(0, 0) }, [location.pathname, navType, overlaySlug]) // Back and overlays keep their place
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Navbar />
      <AnimatePresence mode="popLayout">
        <Routes location={background ?? location} key={(background ?? location).pathname}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/inventory" element={<PageTransition><Inventory /></PageTransition>} />
          <Route path="/inventory/:slug" element={<PageTransition><VehicleDetail /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/admin" element={page('Admin', 'Planned for a later phase.')} />
        </Routes>
      </AnimatePresence>
      <AnimatePresence>{overlaySlug && <VehicleDetail key={overlaySlug} slug={overlaySlug} overlay />}</AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
