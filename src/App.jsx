import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Analytics } from '@vercel/analytics/react'

import { PackageManagerProvider } from './components/ui/InstallSection'
import ErrorBoundary from './components/ui/ErrorBoundary'
import FlawikCursor from './components/cursor/FlawikCursor'

// One bundle per route, loaded when the route is visited.
const LandingPage = lazy(() => import('./pages/LandingPage').then((m) => ({ default: m.LandingPage })))
const ComponentsPage = lazy(() => import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage })))
const IconsPage = lazy(() => import('./pages/IconsPage').then((m) => ({ default: m.IconsPage })))
const StylesPage = lazy(() => import('./pages/StylesPage').then((m) => ({ default: m.StylesPage })))
const MobilePage = lazy(() => import('./pages/MobilePage').then((m) => ({ default: m.MobilePage })))
const BloodPage = lazy(() => import('./pages/BloodPage').then((m) => ({ default: m.BloodPage })))
const McpPage = lazy(() => import('./pages/McpPage').then((m) => ({ default: m.McpPage })))
const LiquidGlassPage = lazy(() => import('./pages/LiquidGlassPage').then((m) => ({ default: m.LiquidGlassPage })))
const ComparePage = lazy(() => import('./pages/ComparePage').then((m) => ({ default: m.ComparePage })))
const AttributionsPage = lazy(() => import('./pages/AttributionsPage').then((m) => ({ default: m.AttributionsPage })))

const ENABLE_ANALYTICS =
  import.meta.env.PROD &&
  typeof window !== 'undefined' &&
  window.location.hostname !== 'localhost' &&
  window.location.hostname !== '127.0.0.1';

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[100dvh] w-full items-center justify-center bg-[var(--bg)] text-[13px] text-[var(--text-subtle)]"
    >
      Loading…
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
    <PackageManagerProvider>
      <ScrollToTop />
      <ErrorBoundary className="min-h-[100dvh] w-full rounded-none border-0">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/components/:slug" element={<ComponentsPage />} />
            <Route path="/icons" element={<IconsPage />} />
            <Route path="/icons/solar" element={<Navigate to="/icons" replace />} />
            <Route path="/icons/:set" element={<IconsPage />} />
            <Route path="/styles" element={<StylesPage />} />
            <Route path="/styles/:host" element={<StylesPage />} />
            <Route path="/mobile" element={<MobilePage />} />
            <Route path="/mobile/sources" element={<Navigate to="/mobile" replace />} />
            <Route path="/mobile/library/:id" element={<MobilePage />} />
            <Route path="/mobile/patterns/:slug" element={<MobilePage />} />
            <Route path="/mobile/guides/:slug" element={<MobilePage />} />
            <Route path="/mobile/:tab" element={<MobilePage />} />
            <Route path="/blood" element={<BloodPage />} />
            <Route path="/blood/:slug" element={<BloodPage />} />
            <Route path="/mcp" element={<McpPage />} />
            <Route path="/liquid-glass" element={<LiquidGlassPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/attributions" element={<AttributionsPage />} />
            <Route path="/components/attributions" element={<Navigate to="/attributions" replace />} />
            <Route path="/documentation" element={<Navigate to="/components/documentation" replace />} />
            <Route path="/docs" element={<Navigate to="/components/documentation" replace />} />
            {/* Any other address: the shell, with its own not-found view. */}
            <Route path="*" element={<ComponentsPage missing />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <FlawikCursor />
      {ENABLE_ANALYTICS ? <Analytics /> : null}
    </PackageManagerProvider>
    </MotionConfig>
  )
}

export default App
