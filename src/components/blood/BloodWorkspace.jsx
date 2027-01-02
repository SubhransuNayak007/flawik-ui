import React, { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Home,
  Menu,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react'
import WorkspaceSwitch from '../WorkspaceSwitch'
import { FlawikMark } from '../brand/FlawikMark'
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme'
import {
  getCachedBloodManifest,
  getCachedBloodSource,
  loadBloodManifest,
  loadBloodSource,
} from './bloodCache'

const TIER_FILTERS = [
  { id: 'all', label: 'All tiers' },
  { id: '1', label: 'Tier 1 static' },
  { id: '2', label: 'Tier 2 interactive' },
  { id: '3', label: 'Tier 3 glass and shader' },
]

function formatCategory(cat) {
  if (!cat) return ''
  return cat
    .split('-')
    .map((w) => (w === 'ui' ? 'UI' : w === 'ai' ? 'AI' : w === 'bgs' ? 'Backgrounds' : w[0].toUpperCase() + w.slice(1)))
    .join(' ')
}

function tierShortLabel(tier) {
  if (tier === 1) return 'Static layout'
  if (tier === 2) return 'Interactive state'
  return 'Glass and shader'
}

function formatBytes(bytes) {
  if (!bytes) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

function ElmPreview({ item, dark }) {
  const [selected, setSelected] = useState(false)
  const [active, setActive] = useState(false)
  const [step, setStep] = useState(0)
  const [elevated, setElevated] = useState(true)

  useEffect(() => {
    setSelected(false)
    setActive(false)
    setStep(0)
    setElevated(true)
  }, [item.slug])

  const surfaceBg = dark ? 'bg-[var(--surface)]' : 'bg-[var(--surface)]'

  return (
    <div className={`rounded-2xl border border-[var(--border)] ${surfaceBg} p-5`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
          Interactive state simulator
        </span>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">
          {item.tier === 1
            ? `State { selected: ${selected} }`
            : item.tier === 2
              ? `State { active: ${active}, step: ${step} }`
              : `State { elevated: ${elevated}, frost: ${elevated ? '1.0' : '0.0'} }`}
        </span>
      </div>

      <div
        className={`flex min-h-[168px] flex-col justify-between rounded-2xl border p-5 transition-colors duration-150 ${
          (item.tier === 1 && selected) || (item.tier === 2 && active)
            ? 'border-[var(--component-accent,#007aff)]'
            : 'border-[var(--border-strong)]'
        } ${item.tier === 3 && elevated ? 'bg-[var(--elevated)]' : 'bg-[var(--bg)]'}`}
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {item.title}
            </h3>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                (item.tier === 1 && selected) || (item.tier === 2 && active) || (item.tier === 3 && elevated)
                  ? 'border-[var(--component-accent,#007aff)] text-[var(--component-accent,#007aff)]'
                  : 'border-[var(--border)] text-[var(--text-subtle)]'
              }`}
            >
              {item.tier === 1
                ? selected ? 'Selected' : 'Default'
                : item.tier === 2
                  ? active ? 'Active' : 'Idle'
                  : elevated ? 'Glass on' : 'Glass flat'}
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)]">
            {item.tier === 1
              ? 'Rendered via ui.Box and ui.Style using Flawik monochrome tokens.'
              : item.tier === 2
                ? 'Elm-architecture draw and on loop with state transition tests.'
                : 'Uses ui.Glass.Surface and ui.canvas optics; pairs with ui.web WGSL.'}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {item.tier === 1 && (
            <button
              type="button"
              onClick={() => setSelected((v) => !v)}
              className="rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-inverse)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              Dispatch Msg.Select
            </button>
          )}
          {item.tier === 2 && (
            <>
              <button
                type="button"
                onClick={() => setActive((v) => !v)}
                className="rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-inverse)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                Msg.Toggle
              </button>
              <button
                type="button"
                onClick={() => setStep((n) => n + 1)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                Msg.StepNext
              </button>
              <button
                type="button"
                onClick={() => { setActive(false); setStep(0) }}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </>
          )}
          {item.tier === 3 && (
            <>
              <button
                type="button"
                onClick={() => setElevated((v) => !v)}
                className="rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-inverse)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                Msg.ToggleLens
              </button>
              <button
                type="button"
                onClick={() => setElevated(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function BloodDetailView({ item, dark, onBack }) {
  const [source, setSource] = useState(() => getCachedBloodSource(item.category, item.slug))
  const [loading, setLoading] = useState(source == null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let alive = true
    const cached = getCachedBloodSource(item.category, item.slug)
    if (cached != null) {
      setSource(cached)
      setLoading(false)
      return undefined
    }
    setLoading(true)
    loadBloodSource(item.category, item.slug)
      .then((code) => {
        if (alive) {
          setSource(code)
          setLoading(false)
        }
      })
      .catch(() => {
        if (alive) {
          setSource('// Could not load Blood source file.')
          setLoading(false)
        }
      })
    return () => { alive = false }
  }, [item.category, item.slug])

  const handleCopy = () => {
    if (!source) return
    navigator.clipboard?.writeText(source).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    }).catch(() => {})
  }

  const handleDownload = () => {
    if (!source) return
    const blob = new Blob([source], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${item.slug}.blood`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blood catalog
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/components/${item.slug}`}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            View React version
          </Link>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download .blood
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--accent-contrast)] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy source'}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[var(--text-primary)]">
          {item.title}
        </h1>
        <div className="flex flex-wrap gap-2 text-[12px] text-[var(--text-secondary)]">
          <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5">
            {formatCategory(item.category)}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5">
            Tier {item.tier} {tierShortLabel(item.tier)}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 font-mono">
            {item.bloodLines} lines
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 font-mono">
            {formatBytes(item.bloodBytes)}
          </span>
        </div>
      </div>

      <ElmPreview item={item} dark={dark} />

      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
          <span className="font-mono text-[12px] text-[var(--text-secondary)]">
            {item.bloodPath}
          </span>
          <span className="text-[11px] font-semibold text-[var(--text-subtle)]">
            Blood v0.0.30
          </span>
        </div>
        {loading ? (
          <div className="p-6 text-[13px] text-[var(--text-subtle)]">
            Loading Blood module source…
          </div>
        ) : (
          <pre className="max-h-[540px] overflow-auto p-4 font-mono text-[12.5px] leading-[1.6] text-[var(--text-primary)]">
            <code>{source}</code>
          </pre>
        )}
      </div>
    </div>
  )
}

export default function BloodWorkspace() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [manifest, setManifest] = useState(() => getCachedBloodManifest())
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const [selectedCat, setSelectedCat] = useState('all')
  const [selectedTier, setSelectedTier] = useState('all')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(60)
  const [theme, setTheme] = useState(() => getSiteTheme())

  const dark = theme === 'dark'

  useEffect(() => {
    const sync = () => setTheme(getSiteTheme())
    window.addEventListener(SITE_THEME_EVENT, sync)
    return () => window.removeEventListener(SITE_THEME_EVENT, sync)
  }, [])

  useEffect(() => {
    document.title = slug
      ? `${slug} - Blood UI | Flawik`
      : 'Blood UI Elements - Flawik'
  }, [slug])

  useEffect(() => {
    let alive = true
    if (manifest) return undefined
    loadBloodManifest()
      .then((data) => {
        if (alive) setManifest(data)
      })
      .catch((err) => {
        if (alive) setError(err?.message || 'Failed to load Blood catalog')
      })
    return () => { alive = false }
  }, [manifest])

  const categories = useMemo(() => {
    if (!manifest?.categoryCounts) return []
    return Object.entries(manifest.categoryCounts).sort((a, b) => b[1] - a[1])
  }, [manifest])

  const activeItem = useMemo(() => {
    if (!slug || !manifest?.items) return null
    return manifest.items.find((it) => it.slug === slug) || null
  }, [slug, manifest])

  const filtered = useMemo(() => {
    if (!manifest?.items) return []
    const q = deferredQuery.trim().toLowerCase()
    return manifest.items.filter((it) => {
      if (selectedCat !== 'all' && it.category !== selectedCat) return false
      if (selectedTier !== 'all' && String(it.tier) !== selectedTier) return false
      if (!q) return true
      return (
        it.title.toLowerCase().includes(q) ||
        it.slug.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q)
      )
    })
  }, [manifest, selectedCat, selectedTier, deferredQuery])

  useEffect(() => {
    setVisibleCount(60)
  }, [selectedCat, selectedTier, deferredQuery])

  const toggleTheme = () => {
    setSiteTheme(dark ? 'light' : 'dark')
  }

  const sidebarContent = (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-4">
      <div className="flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <FlawikMark className="h-5 w-5" />
          <span>Flawik</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link
            to="/"
            aria-label="Home"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <WorkspaceSwitch active="blood" onNavigate={() => setDrawerOpen(false)} />

      <div className="space-y-1">
        <p className="px-2 pb-1 text-[12px] font-semibold text-[var(--text-subtle)]">
          Complexity tier
        </p>
        {TIER_FILTERS.map((t) => {
          const isActive = selectedTier === t.id
          const count =
            t.id === 'all'
              ? manifest?.totalComponents ?? 0
              : t.id === '1'
                ? manifest?.tierCounts?.tier1StaticCss ?? 0
                : t.id === '2'
                  ? manifest?.tierCounts?.tier2InteractiveReactSvg ?? 0
                  : manifest?.tierCounts?.tier3WebglGlassShader ?? 0
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedTier(t.id)
                setDrawerOpen(false)
                if (slug) navigate('/blood')
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isActive
                  ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                  : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{t.label}</span>
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="space-y-1">
        <p className="px-2 pb-1 text-[12px] font-semibold text-[var(--text-subtle)]">
          Categories
        </p>
        <button
          type="button"
          onClick={() => {
            setSelectedCat('all')
            setDrawerOpen(false)
            if (slug) navigate('/blood')
          }}
          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
            selectedCat === 'all'
              ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
              : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
          }`}
        >
          <span>All categories</span>
          <span className="font-mono text-[11px] text-[var(--text-subtle)]">
            {manifest?.totalComponents ?? 0}
          </span>
        </button>
        {categories.map(([cat, count]) => {
          const isActive = selectedCat === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCat(cat)
                setDrawerOpen(false)
                if (slug) navigate('/blood')
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isActive
                  ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                  : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{formatCategory(cat)}</span>
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">{count}</span>
            </button>
          )
        })}
      </div>
    </div>
  )

  return (
    <div className="flex min-h-[100dvh] w-full bg-[var(--bg)] text-[var(--text-primary)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-[100dvh] w-[280px] shrink-0 border-r border-[var(--border)] bg-[var(--shell-bg)] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu backdrop"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/30"
          />
          <aside className="relative z-10 h-full w-[288px] max-w-[85vw] border-r border-[var(--border)] bg-[var(--shell-bg)]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg)] px-4 py-3 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Blood navigation"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <label className="relative flex max-w-[420px] flex-1 items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--text-subtle)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  if (slug) navigate('/blood')
                }}
                placeholder="Search 1,041 Blood UI elements..."
                aria-label="Search Blood UI elements"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-2 pl-9 pr-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--component-accent,#007aff)] focus-visible:outline-none"
              />
            </label>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
              pkg/ui + ui.web
            </span>
            <span className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
              v0.0.30
            </span>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 lg:px-8 lg:py-8">
          {error ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[14px] text-[var(--text-secondary)]">
              {error}
            </div>
          ) : !manifest ? (
            <div className="py-20 text-center text-[13px] text-[var(--text-subtle)]">
              Loading Blood UI catalog…
            </div>
          ) : activeItem ? (
            <BloodDetailView
              item={activeItem}
              dark={dark}
              onBack={() => navigate('/blood')}
            />
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] text-[var(--text-primary)]">
                    Blood UI Library
                  </h1>
                  <p className="max-w-[68ch] text-[14px] text-[var(--text-secondary)]">
                    Every element in the Flawik component catalog translated into idiomatic Blood Elm-architecture modules targeting pkg/ui and ui.web.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-semibold text-[var(--text-primary)]">
                    {filtered.length.toLocaleString()} shown
                  </span>
                  <span className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[var(--text-secondary)]">
                    {manifest.totalComponents.toLocaleString()} total
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.slice(0, visibleCount).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blood/${item.slug}`}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] motion-reduce:hover:translate-y-0"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                          {item.title}
                        </h2>
                        <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                          T{item.tier}
                        </span>
                      </div>
                      <p className="font-mono text-[11.5px] text-[var(--text-subtle)]">
                        {item.slug}.blood
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--text-secondary)]">
                      <span>{formatCategory(item.category)}</span>
                      <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                        {item.bloodLines} lines
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {filtered.length > visibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + 60)}
                    className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    Load more ({(filtered.length - visibleCount).toLocaleString()} remaining)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
