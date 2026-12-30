import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, Menu, Moon, PanelLeft, Scale, Search, Sun, X } from 'lucide-react';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme';
import { applyMeta, stylesMeta } from '../../lib/pageMeta';
import WorkspaceSwitch from '../WorkspaceSwitch';
import { FlawikMark } from '../brand/FlawikMark';
import LoadingDots from '../ui/LoadingDots';
import StyleDetailView from './StyleDetailView';
import {
  getCachedBrandStyle,
  getCachedStylesManifest,
  loadBrandStyle,
  loadStylesManifest,
} from './stylesCache';

function StyleCard({ brand, dark, onOpen, priority = false }) {
  const [copiedHex, setCopiedHex] = useState('');
  const [imgFailed, setImgFailed] = useState(false);
  const p = brand.preview || {};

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
      className={`group relative flex flex-col rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-2.5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] motion-reduce:hover:translate-y-0 ${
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
            <span className="truncate text-[11px]" style={{ color: p.muted }}>{brand.host}</span>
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
      </div>

      {/* Brand metadata + interactive color swatch strip */}
      <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-3.5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
            {brand.name}
          </h3>
          <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
            {brand.fonts?.[0] || brand.category}
            <span className="ml-2 font-mono text-[10.5px] opacity-70">{brand.theme}</span>
          </p>
        </div>

        <div className="relative z-20 flex shrink-0 items-center gap-1">
          {(brand.swatches || []).slice(0, 4).map((hex, i) => (
            <button
              key={`${hex}-${i}`}
              type="button"
              onClick={(e) => handleCopyHex(e, hex)}
              title={`Copy ${hex}`}
              aria-label={`Copy color ${hex}`}
              className={`grid h-5 w-5 cursor-pointer place-items-center rounded-full border border-[var(--border-strong)] transition-transform hover:scale-115 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]`}
              style={{ backgroundColor: hex }}
            >
              {copiedHex === hex && <Check className="h-3 w-3 text-white mix-blend-difference" />}
            </button>
          ))}
          <ArrowUpRight
            aria-hidden="true"
            className="ml-1 h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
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
  const [visibleCount, setVisibleCount] = useState(36);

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
    return all.filter((b) => {
      if (activeCategory !== 'All' && b.category !== activeCategory) return false;
      if (themeFilter !== 'all' && b.theme !== themeFilter) return false;
      if (!q) return true;
      return `${b.name} ${b.host} ${b.category} ${(b.fonts || []).join(' ')} ${(b.swatches || []).join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [manifest, activeCategory, themeFilter, deferredQuery]);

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
              <PanelLeft className="h-4 w-4" />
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
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <WorkspaceSwitch active="styles" onNavigate={() => setMobileMenuOpen(false)} />

      <div className="relative">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(36);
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
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto no-scrollbar">
        <h4 className="mb-1.5 px-2.5 text-[12.5px] font-semibold text-[var(--text-secondary)]">
          Categories
        </h4>
        {[{ name: 'All', count: manifest?.totalBrands || 0 }, ...(manifest?.categories || [])].map((cat) => {
          const active = activeCategory === cat.name && !host;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => {
                setActiveCategory(cat.name);
                setVisibleCount(36);
                setMobileMenuOpen(false);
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
              <Menu className="h-4 w-4" />
            </button>
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Expand sidebar"
                className="hidden h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] md:grid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
            )}
            <span className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
              {host ? activeBrand?.name || host : `${activeCategory === 'All' ? 'All styles' : activeCategory}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!host && (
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
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-clip px-4 py-6 sm:px-8 sm:py-8">
          {host ? (
            activeBrand ? (
              <StyleDetailView
                brand={activeBrand}
                theme={theme}
                onBack={() => navigate('/styles')}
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
            <div className="mx-auto w-full max-w-[1160px] pb-12">
              <div className="mb-8">
                <p className="text-[12px] font-medium text-[var(--text-subtle)]">
                  Design styles
                </p>
                <h1 className="mt-1.5 text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)]">
                  {manifest ? `${manifest.totalBrands} measured DESIGN.md styles` : 'Loading styles…'}
                </h1>
                <p className="mt-2 max-w-[660px] text-[14px] leading-[1.55] text-[var(--text-secondary)]">
                  Real color, typography, radius, and component tokens measured from live sites. Preview any system, copy CSS tokens, or drop its DESIGN.md into your repo. Credit:{' '}
                  <a href="https://sitepeel.dev" target="_blank" rel="noreferrer" className="underline hover:text-[var(--text-primary)]">
                    Sitepeel
                  </a>{' '}
                  (CC BY 4.0).
                </p>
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
      </div>
    </div>
  );
}
