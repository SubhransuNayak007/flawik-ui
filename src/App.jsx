import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'

import { PackageManagerProvider } from './components/ui/InstallSection'

// One bundle per route, loaded when the route is visited.
const LandingPage = lazy(() => import('./pages/LandingPage').then((m) => ({ default: m.LandingPage })))
const ComponentsPage = lazy(() => import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage })))
const IconsPage = lazy(() => import('./pages/IconsPage').then((m) => ({ default: m.IconsPage })))
const StylesPage = lazy(() => import('./pages/StylesPage').then((m) => ({ default: m.StylesPage })))
const AttributionsPage = lazy(() => import('./pages/AttributionsPage').then((m) => ({ default: m.AttributionsPage })))

const ENABLE_ANALYTICS =
  import.meta.env.PROD &&
  typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1';

function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
    <PackageManagerProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/components" element={<ComponentsPage />} />
          <Route path="/components/:slug" element={<ComponentsPage />} />
          <Route path="/icons" element={<IconsPage />} />
          <Route path="/icons/solar" element={<Navigate to="/icons" replace />} />
          <Route path="/icons/:set" element={<IconsPage />} />
          <Route path="/styles" element={<StylesPage />} />
          <Route path="/styles/:host" element={<StylesPage />} />
          <Route path="/attributions" element={<AttributionsPage />} />
          <Route path="/components/attributions" element={<Navigate to="/attributions" replace />} />
          <Route path="/documentation" element={<Navigate to="/components/documentation" replace />} />
          {/* Any other address: the shell, with its own not-found view. */}
          <Route path="*" element={<ComponentsPage missing />} />
        </Routes>
      </Suspense>
      {ENABLE_ANALYTICS ? <Analytics /> : null}
    </PackageManagerProvider>
    </MotionConfig>
  )
}

export default App
