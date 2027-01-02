import React, { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  GitCompareArrows,
  Home,
  BookOpen,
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
import { ActiveCursor, RailItem } from '../shared/RailCursor';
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
  { id: 'az', label: 'A-Z' },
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
      className={`group relative flex flex-col rounded-[28px] border p-2.5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        isCompared
          ? 'border-[var(--component-accent)]'
          : 'border-[var(--border)] hover:border-[var(--border-strong)]'
      } bg-[var(--surface)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)]`}
    >
      {/* Preview tray matching ComponentGallery */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[var(--border)]"
        style={{ backgroundColor: p.bg }}
      >
        {brand.screenshot && !imgFailed ? (
          <img
            src={brand.screenshot}
            alt={`${brand.name} preview`}
            width={640}
            height={400}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col justify-between p-4"
            style={{ backgroundColor: p.bg, color: p.text }}
          >
            <span className="truncate font-mono text-[11px]" style={{ color: p.muted }}>{brand.host}</span>
            <p className="truncate text-[22px] font-semibold leading-[1.15] tracking-[-0.025em]">{brand.name}</p>
            <span className="truncate text-[12px]" style={{ color: p.muted }}>{brand.fonts?.[0] || 'System UI'}</span>
          </div>
        )}

        <a
          href={`/styles/${brand.host}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(brand.host);
          }}
          aria-label={`Open ${brand.name} style guide`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleCompare(brand.host);
          }}
          aria-pressed={isCompared}
          aria-label={isCompared ? `Remove ${brand.name} from comparison` : `Pin ${brand.name} to compare`}
          className={`absolute right-2.5 top-2.5 z-20 inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[11.5px] font-semibold transition-opacity focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] ${
            isCompared
              ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-[var(--neutral-0)] opacity-100'
              : 'border-[var(--border-strong)] bg-[var(--surface)]/92 text-[var(--text-primary)] opacity-0 backdrop-blur-xs group-hover:opacity-100'
          }`}
        >
          {isCompared ? <Check className="h-3 w-3" aria-hidden="true" /> : <GitCompareArrows className="h-3 w-3" aria-hidden="true" />}
          {isCompared ? 'Pinned' : 'Compare'}
        </button>
      </div>

      {/* Clickable color swatch strip */}
      {swatches.length > 0 && (
        <div className="mt-2.5 flex h-4 w-full overflow-hidden rounded-lg border border-[var(--border)]">
          {swatches.map((hex, i) => {
            const light = isLightColor(hex);
            return (
              <button
                key={`${hex}-${i}`}
                type="button"
                onClick={(e) => handleCopyHex(e, hex)}
                title={`Copy ${hex}`}
                aria-label={`Copy ${brand.name} color ${hex}`}
                className="flex flex-1 cursor-pointer items-center justify-center transition-opacity hover:opacity-85 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent)]"
                style={{ backgroundColor: hex }}
              >
                {copiedHex === hex && (
                  <Check
                    className={`h-2.5 w-2.5 ${light ? 'text-[var(--neutral-950)]' : 'text-[var(--neutral-0)]'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Clean footer matching ComponentGallery */}
      <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-3.5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
            {brand.name}
          </h3>
          <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
            {brand.fonts?.[0] || brand.category}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpen(brand.host)}
          tabIndex={-1}
          aria-hidden="true"
          className={`grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${
            dark
              ? 'bg-[var(--elevated)] text-[var(--text-subtle)] group-hover:bg-[var(--neutral-0)] group-hover:text-[var(--neutral-1000)]'
              : 'bg-[var(--sunken)] text-[var(--text-subtle)] group-hover:bg-[var(--neutral-900)] group-hover:text-[var(--neutral-0)]'
          }`}
        >
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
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
  const [themeFilter, setThemeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('curated');
  const [visibleCount, setVisibleCount] = useState(36);

  const [compareHosts, setCompareHosts] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareData, setCompareData] = useState({ a: null, b: null, loading: false, error: '' });
  const [detailState, setDetailState] = useState({ host: '', brand: null, error: '' });

  const listRef = useRef(null);
  const activeRef = useRef(null);
  const [cursor, setCursor] = useState({ apex: 0, height: 0, visible: false });

  useEffect(() => {
    const onChange = (e) => setTheme(e.detail?.theme || getSiteTheme());
    window.addEventListener(SITE_THEME_EVENT, onChange);
    return () => window.removeEventListener(SITE_THEME_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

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
    return () => { alive = false; };
  }, [manifest]);

  const cachedDetail = getCachedBrandStyle(host);

  useEffect(() => {
    if (!host || cachedDetail) return undefined;
    let alive = true;
    loadBrandStyle(host)
      .then((data) => alive && setDetailState({ host, brand: data, error: '' }))
      .catch((err) => alive && setDetailState({ host, brand: null, error: err.message || 'Not found' }));
    return () => { alive = false; };
  }, [host, cachedDetail]);

  const activeBrand = host ? (cachedDetail || (detailState.host === host ? detailState.brand : null)) : null;

  useEffect(() => {
    applyMeta(stylesMeta(activeBrand?.name || null, activeBrand?.host || null, manifest?.totalBrands || 409));
  }, [activeBrand, manifest]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const measure = () => {
      const item = activeRef.current;
      setCursor({
        apex: item ? item.offsetTop + item.offsetHeight / 2 : 0,
        height: list.scrollHeight,
        visible: Boolean(item),
      });
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(list);
    return () => watch.disconnect();
  }, [activeCategory, host, compareOpen, manifest]);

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

    if (sortBy === 'az') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'tokens') return [...list].sort((a, b) => (b.colorCount + b.typeCount) - (a.colorCount + a.typeCount));
    if (sortBy === 'dark') return [...list].sort((a, b) => (a.theme === b.theme ? 0 : a.theme === 'dark' ? -1 : 1));
    if (sortBy === 'light') return [...list].sort((a, b) => (a.theme === b.theme ? 0 : a.theme === 'light' ? -1 : 1));
    return list;
  }, [manifest, activeCategory, themeFilter, deferredQuery, sortBy]);

  const activeIndex = host ? filteredBrands.findIndex((b) => b.host === host) : -1;
  const prevBrand = activeIndex > 0 ? filteredBrands[activeIndex - 1] : null;
  const nextBrand = activeIndex >= 0 && activeIndex < filteredBrands.length - 1 ? filteredBrands[activeIndex + 1] : null;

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
      .catch((err) => setCompareData({ a: null, b: null, loading: false, error: err?.message || 'Could not load comparison.' }));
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

  const renderSidebarContent = (isMobile = false) => (
    <div
      className={`flex h-full min-h-0 w-full shrink-0 flex-col pr-2 ${
        isMobile
          ? 'pl-[max(0.75rem,env(safe-area-inset-left))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]'
          : 'py-3 pl-3'
      }`}
    >
      {/* Brand row matching Elements & Icons */}
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-[var(--shadow-sm)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)]"
            >
              <PanelLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex cursor-pointer items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
            title="Back to home"
          >
            <FlawikMark size={24} className="shrink-0 text-[var(--text-primary)]" />
            <span className="text-[17px] font-semibold lowercase tracking-[-0.04em] text-[var(--text-primary)]">
              flawik
            </span>
          </button>
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Shared top-level switch */}
      <div className="pb-1">
        <WorkspaceSwitch
          active="styles"
          onNavigate={() => { if (isMobile) setMobileMenuOpen(false); }}
        />
      </div>

      {isMobile && (
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 pb-1">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to="/components/documentation"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Docs</span>
          </Link>
        </div>
      )}

      {/* Rail with search, spring cursor, and bottom link matching IconsSidebar */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 px-0 pb-3 pt-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(36);
              setCompareOpen(false);
              if (host) navigate('/styles');
            }}
            placeholder={`Search ${manifest?.totalBrands || 409} styles...`}
            aria-label="Search styles"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--elevated)] py-1.5 pl-8 pr-9 text-[16px] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--component-accent)] md:text-[12.5px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          ref={!isMobile ? listRef : undefined}
          className="relative flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto no-scrollbar pr-0.5"
        >
          {!isMobile && (
            <ActiveCursor apex={cursor.apex} height={cursor.height} visible={cursor.visible} />
          )}

          <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
            Categories
          </h4>

          {[{ name: 'All', count: manifest?.totalBrands || 0 }, ...(manifest?.categories || [])].map((cat) => {
            const active = activeCategory === cat.name && !host && !compareOpen;
            return (
              <RailItem
                key={cat.name}
                label={cat.name}
                meta={cat.count}
                active={active}
                onClick={() => {
                  setActiveCategory(cat.name);
                  setVisibleCount(36);
                  setMobileMenuOpen(false);
                  setCompareOpen(false);
                  if (host) navigate('/styles');
                }}
                innerRef={!isMobile && active ? activeRef : undefined}
              />
            );
          })}
        </div>

        <Link
          to="/attributions"
          className="flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-[12.5px] font-normal text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)]"
        >
          <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Attributions &amp; licenses</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="rw-shell relative flex h-[100dvh] w-full gap-2.5 overflow-hidden bg-[var(--shell-bg)] p-1.5 font-sans text-[var(--text-primary)] transition-colors duration-200 sm:p-2.5">
      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex h-full w-[min(280px,calc(100%-48px))] flex-col overflow-hidden border-r border-[var(--border)] bg-[var(--elevated)] shadow-2xl md:hidden"
            >
              {renderSidebarContent(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar matching IconsWorkspace */}
      {sidebarOpen && (
        <aside className="hidden h-full w-[280px] shrink-0 overflow-hidden md:flex">
          {renderSidebarContent(false)}
        </aside>
      )}

      {/* Recessed gallery stage — exact pixel match with Elements & Icons */}
      <motion.div
        initial={{ opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[22px] bg-[var(--stage-bg)] sm:rounded-[36px]"
        style={{
          boxShadow: dark
            ? 'inset 0 1px 2px rgba(255,255,255,0.04)'
            : 'inset 0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-clip px-3.5 pb-24 pt-3.5 sm:px-5 sm:pt-5">
          {compareOpen ? (
            compareData.loading ? (
              <div className="flex h-64 items-center justify-center"><LoadingDots /></div>
            ) : compareData.error ? (
              <div className="py-24 text-center">
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">Could not load comparison</p>
                <p className="mt-1 text-[13px] text-[var(--text-subtle)]">{compareData.error}</p>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="mt-4 cursor-pointer rounded-full bg-[var(--component-accent-fill)] px-5 py-2 text-[13px] font-semibold text-[var(--neutral-0)]"
                >
                  Back to styles
                </button>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-[1220px]">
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
              </div>
            )
          ) : host ? (
            activeBrand ? (
              <div className="mx-auto w-full max-w-[1220px]">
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
              </div>
            ) : detailState.error ? (
              <div className="py-24 text-center">
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">Style guide not found</p>
                <button
                  type="button"
                  onClick={() => navigate('/styles')}
                  className="mt-4 cursor-pointer rounded-full bg-[var(--component-accent-fill)] px-5 py-2 text-[13px] font-semibold text-[var(--neutral-0)]"
                >
                  Back to styles
                </button>
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center"><LoadingDots /></div>
            )
          ) : (
            <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-5">
              {/* Clean foundry header matching IconsWorkspace */}
              <header className="flex flex-col gap-2.5 sm:gap-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open style filters"
                    className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] md:hidden"
                  >
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {!sidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      aria-label="Expand sidebar"
                      className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-[var(--shadow-sm)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] md:flex"
                    >
                      <PanelLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                  <div className="min-w-0">
                    <h1 className="truncate text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[26px]">
                      {activeBrand?.name || (activeCategory === 'All' ? 'Styles' : activeCategory)}
                    </h1>
                    <p className="mt-1 truncate text-[12.5px] text-[var(--text-secondary)] sm:text-[13px]">
                      {manifest
                        ? `${filteredBrands.length.toLocaleString()} DESIGN.md systems (click a swatch to copy)`
                        : 'Loading styles...'}
                    </p>
                  </div>
                </div>

                {/* Sliding-pill theme bar matching IconsWorkspace */}
                <div
                  role="tablist"
                  aria-label="Filter by theme"
                  className="flex w-fit max-w-full flex-nowrap items-center gap-1 rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur-md"
                >
                  {[{ id: 'all', label: 'All' }, { id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }].map((opt) => {
                    const active = themeFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setThemeFilter(opt.id);
                          setVisibleCount(36);
                        }}
                        className={`relative min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-[11px] px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] sm:min-h-0 ${
                          active
                            ? 'font-semibold text-[var(--text-primary)]'
                            : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="flawik-style-theme-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[11px] border border-[var(--border)] bg-[var(--sunken)] shadow-[var(--shadow-sm)]"
                          />
                        )}
                        <span className="relative z-10">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </header>

              {filteredBrands.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((n) => n + 36)}
                        className="min-h-[42px] cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
                      >
                        Load more ({filteredBrands.length - visibleCount})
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
                    className="mt-4 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)]"
                  >
                    Retry
                  </button>
                </div>
              ) : manifest ? (
                <p className="py-20 text-center text-[14px] text-[var(--text-subtle)]">
                  No matching styles.
                </p>
              ) : (
                <div className="flex h-48 items-center justify-center"><LoadingDots /></div>
              )}
            </div>
          )}
        </div>

        {/* Floating liquid-glass bottom dock matching IconsWorkspace */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-3 sm:bottom-4 sm:px-4">
          <div
            role="toolbar"
            aria-label="Styles controls"
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/92 px-3 py-1.5 text-[12px] text-[var(--text-secondary)] backdrop-blur-md shadow-[var(--shadow-lg)]"
          >
            {compareHosts.length > 0 && !compareOpen ? (
              <>
                <GitCompareArrows className="h-3.5 w-3.5 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
                <span className="max-w-[180px] truncate font-semibold text-[var(--text-primary)]">
                  {compareHosts.length === 1
                    ? `${brandNameByHost.get(compareHosts[0]) || compareHosts[0]} pinned`
                    : `${brandNameByHost.get(compareHosts[0]) || compareHosts[0]} vs ${brandNameByHost.get(compareHosts[1]) || compareHosts[1]}`}
                </span>
                {compareHosts.length === 2 && (
                  <button
                    type="button"
                    onClick={openComparison}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--component-accent-fill)] px-3 py-1 text-[11.5px] font-semibold text-[var(--neutral-0)]"
                  >
                    Compare
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setCompareHosts([])}
                  aria-label="Clear comparison"
                  className="grid h-7 w-7 cursor-pointer place-items-center rounded-full hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="h-4 w-px shrink-0 bg-[var(--border)]" aria-hidden="true" />
              </>
            ) : !host && !compareOpen ? (
              <>
                <div className="relative flex items-center">
                  <label className="sr-only" htmlFor="flw-styles-sort">Sort styles</label>
                  <select
                    id="flw-styles-sort"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setVisibleCount(36);
                    }}
                    className="h-7 cursor-pointer appearance-none rounded-full bg-transparent pl-2 pr-6 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
                </div>
                <span className="h-4 w-px shrink-0 bg-[var(--border)]" aria-hidden="true" />
              </>
            ) : null}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)]"
            >
              {dark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
