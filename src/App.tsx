
import { useEffect, useState } from 'react'
import {
  Route,
  Routes,
  matchPath,
  useLocation,
  useNavigationType,
} from 'react-router-dom'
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
import Admin from '@/pages/Admin'

const page = (title: string, note: string) => (
  <PageTransition>
    <Placeholder title={title} note={note} />
  </PageTransition>
)

export default function App() {
  const location = useLocation()
  const navType = useNavigationType()

  const isAdminRoute = location.pathname.startsWith('/admin')

  const background = (location.state as {
    background?: typeof location
  } | null)?.background

  const overlaySlug = background
    ? matchPath('/inventory/:slug', location.pathname)?.params.slug
    : undefined

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1900)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (navType !== 'POP' && !overlaySlug) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, navType, overlaySlug])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!isAdminRoute && <Navbar />}

      <AnimatePresence mode="popLayout">
        <Routes
          location={background ?? location}
          key={(background ?? location).pathname}
        >
          <Route
            path="/"
            element={<PageTransition><Home /></PageTransition>}
          />

          <Route
            path="/inventory"
            element={<PageTransition><Inventory /></PageTransition>}
          />

          <Route
            path="/inventory/:slug"
            element={<PageTransition><VehicleDetail /></PageTransition>}
          />

          <Route
            path="/about"
            element={<PageTransition><About /></PageTransition>}
          />

          <Route
            path="/contact"
            element={<PageTransition><Contact /></PageTransition>}
          />

          <Route path="/admin" element={<Admin />} />

          <Route
            path="*"
            element={page('Page Not Found', 'The requested page could not be found.')}
          />
        </Routes>
      </AnimatePresence>

      <AnimatePresence>
        {overlaySlug && (
          <VehicleDetail key={overlaySlug} slug={overlaySlug} overlay />
        )}
      </AnimatePresence>

      {!isAdminRoute && (
        <>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </MotionConfig>
  )
}
