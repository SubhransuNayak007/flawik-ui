import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  GitCompareArrows,
  Menu,
  Moon,
  PanelLeft,
  Scale,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme';
import { applyMeta, stylesMeta } from '../../lib/pageMeta';
import WorkspaceSwitch from '../WorkspaceSwitch';
import { FlawikMark } from '../brand/FlawikMark';
import LoadingDots from '../ui/LoadingDots';
import StyleCompareView from './StyleCompareView';
import StyleDetailView from './StyleDetailView';
import { isLightColor } from './designTokens';
import {
  getCachedBrandStyle,
  getCachedStylesManifest,
  loadBrandStyle,
  loadStylesManifest,
} from './stylesCache';

const SORT_OPTIONS = [
  { id: 'curated', label: 'Curated' },
  { id: 'az', label: 'A–Z' },
  { id: 'tokens', label: 'Most tokens' },
  { id: 'dark', label: 'Dark first' },
  { id: 'light', label: 'Light first' },
];

function StyleCard({
  brand,
  dark,
  onOpen,
  isCompared,
  onToggleCompare,
  priority = false,
}) {
  const [copiedHex, setCopiedHex] = useState('');
  const [imgFailed, setImgFailed] = useState(false);
  const p = brand.preview || {};
  const swatches = (brand.swatches || []).slice(0, 6);

  const handleCopyHex = (e, hex) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(hex).then(() => {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex((prev) => (prev === hex ? '' : prev)), 1100);
    }).catch(() => {});
  };

  return (
    <article
      className={`group relative flex flex-col rounded-[26px] border bg-[var(--surface)] p-2.5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        isCompared
          ? 'border-[var(--component-accent,#007aff)]'
          : 'border-[var(--border)] hover:border-[var(--border-strong)]'
      } ${
        dark
          ? 'hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]'
          : 'hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.2)]'
      }`}
    >
      {/* Real website screenshot preview (falls back cleanly to live token specimen) */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border"
        style={{
          backgroundColor: p.bg,
          borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
        }}
      >
        {brand.screenshot && !imgFailed ? (
          <img
            src={brand.screenshot}
            alt={`${brand.name} (${brand.host}) website preview`}
            width={640}
            height={400}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col justify-between p-4"
            style={{ backgroundColor: p.bg, color: p.text }}
          >
            <span className="truncate font-mono text-[11px]" style={{ color: p.muted }}>{brand.host}</span>
            <div>
              <p className="truncate text-[22px] font-semibold leading-[1.15] tracking-[-0.025em]">{brand.name}</p>
              <p className="mt-1 truncate text-[12px]" style={{ color: p.muted }}>{brand.fonts?.[0] || 'System UI'}</p>
            </div>
            <span
              className="inline-flex h-7 w-fit items-center px-3 text-[11px] font-semibold"
              style={{ backgroundColor: p.accent, color: p.onAccent, borderRadius: p.radius }}
            >
              Explore
            </span>
          </div>
        )}

        <a
          href={`/styles/${brand.host}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(brand.host);
          }}
          aria-label={`Open ${brand.name} DESIGN.md style guide`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        />

        {/* Compare pin toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleCompare(brand.host);
          }}
          aria-pressed={isCompared}
          aria-label={isCompared ? `Remove ${brand.name} from comparison` : `Pin ${brand.name} to compare`}
          title={isCompared ? 'Pinned for compare' : 'Pin to compare'}
          className={`absolute right-2.5 top-2.5 z-20 inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-semibold transition-opacity focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
            isCompared
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white opacity-100'
              : 'border-[var(--border-strong)] bg-[var(--surface)]/92 text-[var(--text-primary)] opacity-0 backdrop-blur-xs group-hover:opacity-100'
          }`}
        >
          {isCompared ? <Check className="h-3 w-3" aria-hidden="true" /> : <GitCompareArrows className="h-3 w-3" aria-hidden="true" />}
          {isCompared ? 'Pinned' : 'Compare'}
        </button>
      </div>

      {/* Proportional 6-color palette bar */}
      {swatches.length > 0 && (
        <div className="mt-2.5 flex h-5 w-full overflow-hidden rounded-lg border border-[var(--border)]">
          {swatches.map((hex, i) => {
            const light = isLightColor(hex);
            return (
              <button
                key={`${hex}-${i}`}
                type="button"
                onClick={(e) => handleCopyHex(e, hex)}
                title={`Copy ${hex}`}
                aria-label={`Copy ${brand.name} color ${hex}`}
                className="flex flex-1 cursor-pointer items-center justify-center transition-opacity hover:opacity-85 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
                style={{ backgroundColor: hex }}
              >
                {copiedHex === hex && (
                  <Check
                    className={`h-3 w-3 ${light ? 'text-black' : 'text-white'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Brand metadata */}
      <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
            {brand.name}
          </h3>
          <p className="mt-0.5 flex items-center gap-2 truncate text-[12px] text-[var(--text-subtle)]">
            <span className="truncate">{brand.fonts?.[0] || brand.category}</span>
            <span className="shrink-0 font-mono text-[10.5px] tabular-nums opacity-80">
              {(brand.colorCount || 0) + (brand.typeCount || 0)} tokens
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10.5px] capitalize text-[var(--text-subtle)]">
            {brand.theme}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
          />
        </div>
      </div>
    </article>
  );
}

export default function StylesWorkspace() {
  const { host } = useParams();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => getSiteTheme());
  const dark = theme !== 'light';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [manifest, setManifest] = useState(() => getCachedStylesManifest());
  const [manifestError, setManifestError] = useState('');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [activeCategory, setActiveCategory] = useState('All');
  const [themeFilter, setThemeFilter] = useState('all'); // all | light | dark
  const [sortBy, setSortBy] = useState('curated');
  const [visibleCount, setVisibleCount] = useState(36);

  const [compareHosts, setCompareHosts] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareData, setCompareData] = useState({ a: null, b: null, loading: false, error: '' });

  const [detailState, setDetailState] = useState({ host: '', brand: null, error: '' });

  useEffect(() => {
    const onChange = (e) => setTheme(e.detail?.theme || getSiteTheme());
    window.addEventListener(SITE_THEME_EVENT, onChange);
    return () => window.removeEventListener(SITE_THEME_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (manifest) return undefined;
    let alive = true;
    loadStylesManifest()
      .then((d) => {
        if (alive) {
          setManifestError('');
          setManifest(d);
        }
      })
      .catch((err) => {
        if (alive) setManifestError(err?.message || 'Could not load styles catalog.');
      });
    return () => {
      alive = false;
    };
  }, [manifest]);

  const cachedDetail = getCachedBrandStyle(host);

  useEffect(() => {
    if (!host || cachedDetail) return undefined;
    let alive = true;
    loadBrandStyle(host)
      .then((data) => alive && setDetailState({ host, brand: data, error: '' }))
      .catch((err) => alive && setDetailState({ host, brand: null, error: err.message || 'Not found' }));
    return () => {
      alive = false;
    };
  }, [host, cachedDetail]);

  const activeBrand = host ? (cachedDetail || (detailState.host === host ? detailState.brand : null)) : null;

  useEffect(() => {
    applyMeta(stylesMeta(activeBrand?.name || null, activeBrand?.host || null, manifest?.totalBrands || 409));
  }, [activeBrand, manifest]);

  const filteredBrands = useMemo(() => {
    const all = manifest?.brands || [];
    const q = deferredQuery.trim().toLowerCase();
    const list = all.filter((b) => {
      if (activeCategory !== 'All' && b.category !== activeCategory) return false;
      if (themeFilter !== 'all' && b.theme !== themeFilter) return false;
      if (!q) return true;
      return `${b.name} ${b.host} ${b.category} ${(b.fonts || []).join(' ')} ${(b.swatches || []).join(' ')}`
        .toLowerCase()
        .includes(q);
    });

    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'tokens') {
      return [...list].sort(
        (a, b) => (b.colorCount + b.typeCount) - (a.colorCount + a.typeCount),
      );
    }
    if (sortBy === 'dark') {
      return [...list].sort((a, b) => (a.theme === b.theme ? 0 : a.theme === 'dark' ? -1 : 1));
    }
    if (sortBy === 'light') {
      return [...list].sort((a, b) => (a.theme === b.theme ? 0 : a.theme === 'light' ? -1 : 1));
    }
    return list;
  }, [manifest, activeCategory, themeFilter, deferredQuery, sortBy]);

  const activeIndex = host ? filteredBrands.findIndex((b) => b.host === host) : -1;
  const prevBrand = activeIndex > 0 ? filteredBrands[activeIndex - 1] : null;
  const nextBrand =
    activeIndex >= 0 && activeIndex < filteredBrands.length - 1
      ? filteredBrands[activeIndex + 1]
      : null;

  // Prefetch adjacent brands so arrow navigation feels instantaneous
  useEffect(() => {
    if (prevBrand) loadBrandStyle(prevBrand.host).catch(() => {});
    if (nextBrand) loadBrandStyle(nextBrand.host).catch(() => {});
  }, [prevBrand, nextBrand]);

  const toggleCompare = (targetHost) => {
    setCompareHosts((prev) => {
      if (prev.includes(targetHost)) return prev.filter((h) => h !== targetHost);
      if (prev.length >= 2) return [prev[1], targetHost];
      return [...prev, targetHost];
    });
  };

  const openComparison = () => {
    if (compareHosts.length !== 2) return;
    setCompareOpen(true);
    setCompareData({ a: null, b: null, loading: true, error: '' });
    Promise.all([loadBrandStyle(compareHosts[0]), loadBrandStyle(compareHosts[1])])
      .then(([a, b]) => setCompareData({ a, b, loading: false, error: '' }))
      .catch((err) => setCompareData({ a: null, b: null, loading: false, error: err?.message || 'Could not load brands to compare.' }));
  };

  const swapComparison = () => {
    setCompareHosts((prev) => (prev.length === 2 ? [prev[1], prev[0]] : prev));
    setCompareData((prev) => ({ ...prev, a: prev.b, b: prev.a }));
  };

  const brandNameByHost = useMemo(() => {
    const map = new Map();
    for (const b of manifest?.brands || []) map.set(b.host, b.name);
    return map;
  }, [manifest]);

  const toggleTheme = () => setSiteTheme(dark ? 'light' : 'dark');

  const renderSidebar = (isMobile = false) => (
    <div
      className={`flex h-full w-full flex-col gap-4 overflow-hidden ${
        isMobile
          ? 'pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-3'
          : 'py-3 pl-3 pr-2'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <PanelLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <FlawikMark size={24} className="shrink-0 text-[var(--text-primary)]" />
            <span className="text-[17px] font-semibold lowercase tracking-[-0.04em] text-[var(--text-primary)]">
              flawik
            </span>
          </Link>
        </div>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <WorkspaceSwitch active="styles" onNavigate={() => setMobileMenuOpen(false)} />

      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(36);
            setCompareOpen(false);
            if (host) navigate('/styles');
          }}
          placeholder={`Search ${manifest?.totalBrands || 409} styles…`}
          aria-label="Search styles"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--elevated)] py-2 md:py-1.5 pl-8 pr-8 text-[16px] md:text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--component-accent,#007aff)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto no-scrollbar">
        <h4 className="mb-1.5 px-2.5 text-[12.5px] font-semibold text-[var(--text-secondary)]">
          Categories
        </h4>
        {[{ name: 'All', count: manifest?.totalBrands || 0 }, ...(manifest?.categories || [])].map((cat) => {
          const active = activeCategory === cat.name && !host && !compareOpen;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => {
                setActiveCategory(cat.name);
                setVisibleCount(36);
                setMobileMenuOpen(false);
                setCompareOpen(false);
                if (host) navigate('/styles');
              }}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-[8px] md:py-[6px] text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active
                  ? 'bg-[var(--elevated)] font-semibold text-[var(--text-primary)]'
                  : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)]/60 hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="truncate">{cat.name}</span>
              <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      <Link
        to="/attributions"
        className="flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-[12.5px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">Attributions &amp; licenses</span>
      </Link>
    </div>
  );

  const stageTitle = compareOpen
    ? 'Compare styles'
    : host
      ? activeBrand?.name || host
      : activeCategory === 'All'
        ? 'All styles'
        : activeCategory;

  return (
    <div className="rw-shell relative flex h-[100dvh] w-full gap-2.5 overflow-hidden bg-[var(--shell-bg)] p-1.5 sm:p-2.5 font-sans transition-colors duration-200">
      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex h-full w-[min(280px,calc(100%-48px))] flex-col border-r border-[var(--border)] bg-[var(--shell-bg)] shadow-2xl md:hidden">
            {renderSidebar(true)}
          </aside>
        </>
      )}

      {/* Desktop Sidebar */}
      {sidebarOpen && (
        <aside className="hidden h-full w-[280px] shrink-0 flex-col overflow-hidden bg-[var(--shell-bg)] md:flex">
          {renderSidebar(false)}
        </aside>
      )}

      {/* Main Stage */}
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[20px] bg-[var(--stage-bg)] text-[var(--text-primary)] sm:rounded-[24px]">
        {/* Top bar */}
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Expand sidebar"
                className="hidden h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] md:grid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <PanelLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <span className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
              {stageTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!host && !compareOpen && (
              <>
                <div className="relative hidden sm:block">
                  <label className="sr-only" htmlFor="flw-styles-sort">Sort styles</label>
                  <select
                    id="flw-styles-sort"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setVisibleCount(36);
                    }}
                    className="h-9 appearance-none cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] pl-3.5 pr-8 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]"
                  />
                </div>

                <div className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5 sm:inline-flex">
                  {['all', 'light', 'dark'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setThemeFilter(mode);
                        setVisibleCount(36);
                      }}
                      aria-pressed={themeFilter === mode}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                        themeFilter === mode
                          ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-clip px-4 py-6 sm:px-8 sm:py-8">
          {compareOpen ? (
            compareData.loading ? (
              <div className="flex h-64 items-center justify-center">
                <LoadingDots />
              </div>
            ) : compareData.error ? (
              <div className="py-24 text-center">
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">Could not load comparison</p>
                <p className="mt-1 text-[13px] text-[var(--text-subtle)]">{compareData.error}</p>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="mt-4 cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-5 py-2 text-[13px] font-semibold text-white"
                >
                  Back to styles
                </button>
              </div>
            ) : (
              <StyleCompareView
                brandA={compareData.a}
                brandB={compareData.b}
                onBack={() => setCompareOpen(false)}
                onSwap={swapComparison}
                onOpenBrand={(h) => {
                  setCompareOpen(false);
                  navigate(`/styles/${h}`);
                }}
              />
            )
          ) : host ? (
            activeBrand ? (
              <StyleDetailView
                brand={activeBrand}
                theme={theme}
                onBack={() => navigate('/styles')}
                onPrev={prevBrand ? () => navigate(`/styles/${prevBrand.host}`) : undefined}
                onNext={nextBrand ? () => navigate(`/styles/${nextBrand.host}`) : undefined}
                prevBrand={prevBrand}
                nextBrand={nextBrand}
                positionLabel={activeIndex >= 0 ? `${activeIndex + 1} / ${filteredBrands.length}` : undefined}
                isCompared={compareHosts.includes(activeBrand.host)}
                onToggleCompare={toggleCompare}
              />
            ) : detailState.error ? (
              <div className="py-24 text-center">
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">Style guide not found</p>
                <button
                  type="button"
                  onClick={() => navigate('/styles')}
                  className="mt-4 cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-5 py-2 text-[13px] font-semibold text-white"
                >
                  Back to styles
                </button>
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center">
                <LoadingDots />
              </div>
            )
          ) : (
            <div className="mx-auto w-full max-w-[1160px] pb-24">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[12px] font-medium text-[var(--text-subtle)]">
                    Design styles
                  </p>
                  <h1 className="mt-1.5 text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)]">
                    {manifest ? `${manifest.totalBrands} measured DESIGN.md styles` : 'Loading styles…'}
                  </h1>
                  <p className="mt-2 max-w-[660px] text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                    Real color, typography, radius, and component tokens measured from live sites. Inspect WCAG contrast, test live specimens, compare two systems side-by-side, or export tokens straight into your repo. Credit:{' '}
                    <a href="https://sitepeel.dev" target="_blank" rel="noreferrer" className="underline hover:text-[var(--text-primary)]">
                      Sitepeel
                    </a>{' '}
                    (CC BY 4.0).
                  </p>
                </div>

                {/* Mobile sort + theme controls */}
                <div className="flex items-center gap-2 sm:hidden">
                  <div className="relative flex-1">
                    <select
                      aria-label="Sort styles"
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setVisibleCount(36);
                      }}
                      className="h-9 w-full appearance-none rounded-full border border-[var(--border)] bg-[var(--surface)] pl-3.5 pr-8 text-[12.5px] font-semibold text-[var(--text-primary)]"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
                  </div>
                  <div className="relative flex-1">
                    <select
                      aria-label="Filter by theme"
                      value={themeFilter}
                      onChange={(e) => {
                        setThemeFilter(e.target.value);
                        setVisibleCount(36);
                      }}
                      className="h-9 w-full appearance-none rounded-full border border-[var(--border)] bg-[var(--surface)] pl-3.5 pr-8 text-[12.5px] font-semibold text-[var(--text-primary)]"
                    >
                      <option value="all">All themes</option>
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
                  </div>
                </div>
              </div>

              {filteredBrands.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredBrands.slice(0, visibleCount).map((brand, idx) => (
                      <StyleCard
                        key={brand.host}
                        brand={brand}
                        dark={dark}
                        priority={idx < 6}
                        isCompared={compareHosts.includes(brand.host)}
                        onToggleCompare={toggleCompare}
                        onOpen={(h) => navigate(`/styles/${h}`)}
                      />
                    ))}
                  </div>
                  {filteredBrands.length > visibleCount && (
                    <div className="mt-10 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((n) => n + 36)}
                        className={`min-h-[44px] cursor-pointer rounded-full border px-6 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                          dark
                            ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/12'
                            : 'border-black/15 bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                        }`}
                      >
                        Load more ({filteredBrands.length - visibleCount} remaining)
                      </button>
                    </div>
                  )}
                </>
              ) : manifestError ? (
                <div className="py-20 text-center" role="alert">
                  <p className="text-[15px] font-semibold text-[var(--text-primary)]">Could not load styles</p>
                  <p className="mt-1 text-[13px] text-[var(--text-subtle)]">{manifestError}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setManifestError('');
                      loadStylesManifest()
                        .then((d) => setManifest(d))
                        .catch((err) => setManifestError(err?.message || 'Could not load styles catalog.'));
                    }}
                    className="mt-4 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    Retry
                  </button>
                </div>
              ) : manifest ? (
                <p className="py-20 text-center text-[14px] text-[var(--text-subtle)]">
                  No styles match your current filter.
                </p>
              ) : (
                <div className="flex h-48 items-center justify-center">
                  <LoadingDots />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Compare Tray */}
        {compareHosts.length > 0 && !compareOpen && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-4">
            <div className="pointer-events-auto flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 px-4 py-2 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] backdrop-blur-md">
              <GitCompareArrows className="h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              <span className="truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
                {compareHosts.length === 1
                  ? `${brandNameByHost.get(compareHosts[0]) || compareHosts[0]} pinned — pick one more`
                  : `${brandNameByHost.get(compareHosts[0]) || compareHosts[0]} vs ${brandNameByHost.get(compareHosts[1]) || compareHosts[1]}`}
              </span>
              {compareHosts.length === 2 && (
                <button
                  type="button"
                  onClick={openComparison}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  Compare
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setCompareHosts([])}
                aria-label="Clear comparison selection"
                className="grid h-7 w-7 cursor-pointer place-items-center rounded-full text-[var(--text-subtle)] transition-colors hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
