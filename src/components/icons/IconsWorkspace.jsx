import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Home, Menu, Moon, PanelLeft, RotateCcw, Sun, X } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme';
import { applyMeta, iconsMeta } from '../../lib/pageMeta';
import WorkspaceSwitch from '../WorkspaceSwitch';
import { FlawikMark } from '../brand/FlawikMark';
import IconsSidebar from './IconsSidebar';
import IconsGrid from './IconsGrid';
import IconInspector from './IconInspector';
import { MOTION_NAMES } from './iconMotion';
import { svgMarkup } from './iconSnippets';
import {
  getCachedManifest,
  getCachedShard,
  loadManifest,
  loadShard,
  prefetchSetShard,
  prefetchStyleShard,
} from './iconCache';

const COLOR_PRESETS = [
  { id: 'ink', label: 'Ink', value: 'currentColor' },
  { id: 'blue', label: 'Flawik Blue', value: 'var(--component-accent)' },
];

// Cache assembled animated list so navigating back to /icons/animated avoids re-cloning.
let cachedAnimatedList = null;

export default function IconsWorkspace() {
  const { set: setParam } = useParams();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(() => getSiteTheme());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [manifest, setManifest] = useState(() => getCachedManifest());
  const [manifestError, setManifestError] = useState('');

  const [styleOverrides, setStyleOverrides] = useState({});
  const [animatedFilter, setAnimatedFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const [shardState, setShardState] = useState({ file: '', icons: [], error: '' });
  const [animatedState, setAnimatedState] = useState(() =>
    cachedAnimatedList
      ? { ready: true, icons: cachedAnimatedList, error: '' }
      : { ready: false, icons: [], error: '' }
  );

  const [size, setSize] = useState(28);
  const [strokeOverride, setStrokeOverride] = useState(null);
  const [color, setColor] = useState('currentColor');
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [copiedName, setCopiedName] = useState('');

  useEffect(() => {
    const onChange = (e) => setTheme(e.detail?.theme || getSiteTheme());
    window.addEventListener(SITE_THEME_EVENT, onChange);
    return () => window.removeEventListener(SITE_THEME_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !selectedIcon) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (selectedIcon) setSelectedIcon(null);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, selectedIcon]);

  useEffect(() => {
    if (manifest) return undefined;
    let cancelled = false;
    loadManifest()
      .then((data) => {
        if (!cancelled) setManifest(data);
      })
      .catch((err) => {
        if (!cancelled) setManifestError(err.message || 'Could not load icons manifest');
      });
    return () => {
      cancelled = true;
    };
  }, [manifest]);

  const animatedOnly = setParam === 'animated';
  const animatedSources = useMemo(() => {
    if (!manifest) return [];
    const list = [];
    const solar = manifest.sets.find((s) => s.id === 'solar');
    const solarLinear = solar?.styles?.find((st) => st.id === 'linear');
    if (solar && solarLinear) {
      list.push({ id: 'solar', label: 'Solar WAAPI', set: solar, style: solarLinear, filterWaapi: true });
    }
    for (const s of manifest.sets) {
      const animStyle = s.styles.find((st) => st.id === 'animated');
      if (animStyle) {
        list.push({ id: s.id, label: s.label, set: s, style: animStyle, filterWaapi: false });
      }
    }
    return list;
  }, [manifest]);

  const activeSet = useMemo(() => {
    if (!manifest) return null;
    if (animatedOnly) return manifest.sets.find((s) => s.id === 'pqoqubbw') || manifest.sets.find((s) => s.id === 'solar') || manifest.sets[0];
    return (
      manifest.sets.find((s) => s.id === setParam || s.subpath === setParam) ||
      manifest.sets.find((s) => s.id === 'solar') ||
      manifest.sets[0]
    );
  }, [manifest, setParam, animatedOnly]);

  const activeSetId = activeSet?.id || 'solar';
  const activeStyle = useMemo(() => {
    if (!activeSet) return null;
    if (animatedOnly) return activeSet.styles.find((st) => st.id === 'animated') || activeSet.styles[0];
    const picked = styleOverrides[activeSet.id];
    return activeSet.styles.find((st) => st.id === picked) || activeSet.styles[0];
  }, [activeSet, animatedOnly, styleOverrides]);

  const strokeWidth = strokeOverride ?? activeSet?.defaultStrokeWidth ?? 1.5;

  useEffect(() => {
    if (!manifest) return;
    if (animatedOnly) {
      applyMeta(iconsMeta('Animated', manifest.totalIcons, 'animated', undefined, manifest.sets.length));
    } else if (!setParam || activeSet?.id === 'solar') {
      applyMeta(iconsMeta(null, manifest.totalIcons, null, undefined, manifest.sets.length));
    } else if (activeSet) {
      applyMeta(
        iconsMeta(
          activeSet.label,
          manifest.totalIcons,
          activeSet.id,
          {
            total: activeSet.total,
            styles: activeSet.styles?.length || 1,
            license: activeSet.license?.title || activeSet.license?.spdx || 'MIT',
          },
          manifest.sets.length
        )
      );
    }
  }, [manifest, setParam, activeSet, animatedOnly]);

  const cachedIcons = !animatedOnly && activeStyle ? getCachedShard(activeStyle.file) : null;

  useEffect(() => {
    if (animatedOnly || !activeStyle || cachedIcons) return undefined;
    const targetFile = activeStyle.file;
    let cancelled = false;
    loadShard(targetFile)
      .then((data) => {
        if (!cancelled) setShardState({ file: targetFile, icons: data, error: '' });
      })
      .catch((err) => {
        if (!cancelled) setShardState({ file: targetFile, icons: [], error: err.message || 'Could not load icons' });
      });
    return () => {
      cancelled = true;
    };
  }, [animatedOnly, activeStyle, cachedIcons]);

  useEffect(() => {
    if (!animatedOnly || !animatedSources.length || animatedState.ready) return undefined;
    let cancelled = false;
    const waapiSet = new Set(MOTION_NAMES);
    Promise.all(
      animatedSources.map((src) =>
        loadShard(src.style.file).then((list) => {
          const picked = src.filterWaapi ? list.filter((ic) => waapiSet.has(ic.name)) : list;
          return picked.map((ic) => Object.assign(Object.create(ic), {
            _sourceId: src.id,
            _set: src.set,
            _style: src.style,
          }));
        })
      )
    )
      .then((groups) => {
        const flat = groups.flat();
        cachedAnimatedList = flat;
        if (!cancelled) setAnimatedState({ ready: true, icons: flat, error: '' });
      })
      .catch((err) => {
        if (!cancelled) setAnimatedState({ ready: true, icons: [], error: err.message || 'Could not load animated icons' });
      });
    return () => {
      cancelled = true;
    };
  }, [animatedOnly, animatedSources, animatedState.ready]);

  const icons = useMemo(() => {
    if (animatedOnly) return animatedState.icons;
    return cachedIcons || (activeStyle && shardState.file === activeStyle.file ? shardState.icons : []);
  }, [animatedOnly, animatedState.icons, cachedIcons, activeStyle, shardState]);

  const loadingIcons = animatedOnly
    ? !animatedState.ready
    : Boolean(activeStyle && !cachedIcons && shardState.file !== activeStyle.file);
  const loadError = animatedOnly
    ? animatedState.error
    : activeStyle && !cachedIcons && shardState.file === activeStyle.file
      ? shardState.error
      : '';

  const filteredIcons = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!animatedOnly && activeCategory === 'all' && !q) return icons;
    return icons.filter((icon) => {
      if (animatedOnly && animatedFilter !== 'all' && icon._sourceId !== animatedFilter) return false;
      if (!animatedOnly && activeCategory !== 'all' && icon.category !== activeCategory) return false;
      if (q && !icon.haystack.includes(q)) return false;
      return true;
    });
  }, [icons, animatedOnly, animatedFilter, activeCategory, deferredQuery]);

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setSiteTheme(next);
    setTheme(next);
  };

  const handleSelectSet = (id) => {
    setActiveCategory('all');
    setSelectedIcon(null);
    setStrokeOverride(null);
    setMobileMenuOpen(false);
    navigate(id === 'solar' ? '/icons' : `/icons/${id}`);
  };

  const handleSelectAnimated = () => {
    setActiveCategory('all');
    setSelectedIcon(null);
    setStrokeOverride(null);
    setMobileMenuOpen(false);
    navigate('/icons/animated');
  };

  const handleResetControls = () => {
    setSize(28);
    setStrokeOverride(null);
    setColor('currentColor');
  };

  const handleQuickCopy = useCallback((icon) => {
    const targetSet = icon._set || activeSet;
    const targetStyle = icon._style || activeStyle;
    if (!targetSet) return;
    const svg = svgMarkup(icon, targetSet, {
      size,
      strokeWidth,
      stroked: Boolean(targetStyle?.stroked),
      color,
    });
    navigator.clipboard?.writeText(svg).then(() => {
      setCopiedName(icon.name);
      setTimeout(() => setCopiedName((prev) => (prev === icon.name ? '' : prev)), 1400);
    }).catch(() => {});
  }, [activeSet, activeStyle, size, strokeWidth, color]);

  const handleCloseInspector = useCallback(() => setSelectedIcon(null), []);

  const isDark = theme === 'dark';

  const renderSidebarContent = (isMobile = false) => (
    <div
      className={`flex h-full min-h-0 w-full shrink-0 flex-col pr-2 ${
        isMobile
          ? 'pl-[max(0.75rem,env(safe-area-inset-left))] pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]'
          : 'py-3 pl-3'
      }`}
    >
      {/* Brand row matching FlawikShowcase */}
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex cursor-pointer items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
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
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Shared top-level switch */}
      <div className="pb-1">
        <WorkspaceSwitch
          active="icons"
          onNavigate={() => {
            if (isMobile) setMobileMenuOpen(false);
          }}
        />
      </div>

      {/* Quick Home & Docs links inside mobile drawer */}
      {isMobile && (
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 pb-1">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <Link
            to="/components/documentation"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Docs</span>
          </Link>
        </div>
      )}

      <div className="-mx-3 min-h-0 flex-1">
        <IconsSidebar
          manifest={manifest}
          activeSetId={activeSetId}
          animatedOnly={animatedOnly}
          activeCategory={activeCategory}
          query={query}
          setQuery={setQuery}
          onSelectSet={handleSelectSet}
          onSelectAnimated={handleSelectAnimated}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setMobileMenuOpen(false);
          }}
          onPrefetchSet={(id) => prefetchSetShard(manifest, id)}
        />
      </div>
    </div>
  );

  return (
    <div
      className="rw-icons rw-shell relative flex h-[100dvh] w-full gap-2.5 overflow-hidden bg-[var(--shell-bg)] p-1.5 font-sans text-[var(--text-primary)] transition-colors duration-200 sm:p-2.5"
    >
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

      {/* Desktop sidebar */}
      {sidebarOpen && (
        <aside className="hidden h-full w-[280px] shrink-0 overflow-hidden md:flex">
          {renderSidebarContent(false)}
        </aside>
      )}

      {/* Recessed gallery stage — exact pixel match with FlawikShowcase */}
      <motion.div
        initial={{ opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[22px] bg-[var(--stage-bg)] sm:rounded-[36px]"
        style={{
          boxShadow: isDark
            ? 'inset 0 1px 2px rgba(255,255,255,0.04)'
            : 'inset 0 1px 2px rgba(0,0,0,0.04)',
        }}
      >
        {/* Clean foundry header */}
        <header className="flex shrink-0 flex-col gap-2.5 px-3.5 pb-2.5 pt-3.5 sm:gap-3 sm:px-5 sm:pb-3 sm:pt-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open icon filters"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
              {!sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Expand sidebar"
                  className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] md:flex"
                >
                  <PanelLeft className="h-4 w-4" />
                </button>
              )}
              <div className="min-w-0">
                <h1 className="truncate text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[26px]">
                  {animatedOnly ? 'Animated Icons' : activeSet?.label || 'Icons'}
                </h1>
                <p className="mt-1 truncate text-[12.5px] text-[var(--text-secondary)] sm:text-[13px]">
                  {loadingIcons
                    ? 'Loading icons…'
                    : `${filteredIcons.length.toLocaleString()} icons`}
                  {!animatedOnly && activeStyle ? ` in ${activeStyle.label}` : ''}
                  {!animatedOnly && activeCategory !== 'all' ? ` — ${activeCategory}` : ''}
                  {!loadingIcons && <span className="hidden sm:inline"> (Shift+Click copies SVG)</span>}
                </p>
              </div>
            </div>
          </div>

          {/* Sliding-pill style / animated source bar */}
          {animatedOnly && animatedSources.length > 0 && (
            <div
              role="tablist"
              aria-label="Animated icon source"
              className="flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto no-scrollbar rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur-md sm:flex-wrap sm:overflow-visible"
            >
              {[{ id: 'all', label: 'All animated' }, ...animatedSources.map((s) => ({ id: s.id, label: s.label }))].map((opt) => {
                const active = animatedFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setAnimatedFilter(opt.id);
                      setSelectedIcon(null);
                    }}
                    className={`relative min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-[11px] px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:min-h-0 ${
                      active
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="flawik-icon-anim-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[11px] border border-[var(--border)] bg-[var(--sunken)] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {!animatedOnly && activeSet && activeSet.styles.length > 1 && (
            <div
              role="tablist"
              aria-label="Icon style"
              className="flex w-fit max-w-full flex-nowrap items-center gap-1 overflow-x-auto no-scrollbar rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur-md sm:flex-wrap sm:overflow-visible"
            >
              {activeSet.styles.map((st) => {
                const active = st.id === activeStyle?.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setStyleOverrides((prev) => ({ ...prev, [activeSet.id]: st.id }));
                      setSelectedIcon(null);
                    }}
                    onPointerEnter={() => prefetchStyleShard(st.file)}
                    onFocus={() => prefetchStyleShard(st.file)}
                    className={`relative min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-[11px] px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:min-h-0 ${
                      active
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="flawik-icon-style-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[11px] border border-[var(--border)] bg-[var(--sunken)] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                      />
                    )}
                    <span className="relative z-10">{st.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Grid body */}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {manifestError || loadError ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
              <p className="text-[15px] font-semibold text-[var(--text-primary)]">
                Could not load icons
              </p>
              <p className="max-w-[44ch] text-[13px] text-[var(--text-secondary)]">
                {manifestError || loadError}. Run <code className="font-mono">npm run icons</code> to regenerate <code className="font-mono">public/icons-data/</code>.
              </p>
            </div>
          ) : loadingIcons || !activeSet ? (
            <div className="grid h-full grid-cols-3 gap-3 overflow-hidden px-5 pt-5 sm:grid-cols-5 lg:grid-cols-8">
              {Array.from({ length: 24 }, (_, i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-[22px] border border-[var(--border)] bg-[var(--surface)]"
                />
              ))}
            </div>
          ) : filteredIcons.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
              <p className="text-[16px] font-semibold text-[var(--text-primary)]">
                No matching icons
              </p>
              <p className="text-[13px] text-[var(--text-secondary)]">
                Try a different keyword or switch icon sets in the left rail.
              </p>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-2 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)]"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <IconsGrid
              icons={filteredIcons}
              set={activeSet}
              size={size}
              strokeWidth={strokeWidth}
              stroked={Boolean(activeStyle?.stroked)}
              color={color}
              selectedName={selectedIcon?.name}
              copiedName={copiedName}
              onSelect={setSelectedIcon}
              onQuickCopy={handleQuickCopy}
            />
          )}

          {/* Signature floating liquid-glass control dock — smoothly shifts left on xl when inspector opens */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-3 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:bottom-4 sm:px-4 ${
              selectedIcon ? 'xl:-translate-x-[204px]' : 'xl:translate-x-0'
            }`}
          >
            <div
              role="toolbar"
              aria-label="Icon preview controls"
              className="pointer-events-auto flex w-full max-w-[360px] flex-col gap-1.5 rounded-[20px] border border-[var(--border)] bg-[var(--surface)]/92 px-3 py-2 text-[12px] text-[var(--text-secondary)] backdrop-blur-md sm:w-auto sm:max-w-full sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:px-4 sm:py-2"
              style={{
                boxShadow: isDark
                  ? '0 14px 36px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.08)'
                  : '0 14px 36px rgba(0,0,0,0.12), inset 0 1px 1px rgba(255,255,255,0.9)',
              }}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <label className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:gap-2">
                  <span className="shrink-0 font-medium">Size</span>
                  <input
                    type="range"
                    min={16}
                    max={44}
                    step={2}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="min-h-[28px] min-w-[40px] flex-1 cursor-pointer accent-[var(--component-accent,#007aff)] sm:w-20 sm:flex-none"
                  />
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)] sm:w-7">
                    {size}
                  </span>
                </label>

                <span className="h-4 w-px shrink-0 bg-[var(--border)]" aria-hidden="true" />

                <label className={`flex min-w-0 flex-1 items-center gap-1.5 sm:flex-none sm:gap-2 ${activeStyle?.stroked ? '' : 'opacity-40'}`}>
                  <span className="shrink-0 font-medium">Stroke</span>
                  <input
                    type="range"
                    min={0.75}
                    max={3}
                    step={0.25}
                    disabled={!activeStyle?.stroked}
                    value={strokeWidth}
                    onChange={(e) => setStrokeOverride(Number(e.target.value))}
                    className="min-h-[28px] min-w-[40px] flex-1 cursor-pointer accent-[var(--component-accent,#007aff)] disabled:cursor-not-allowed sm:w-20 sm:flex-none"
                  />
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)] sm:w-7">
                    {activeStyle?.stroked ? strokeWidth : '—'}
                  </span>
                </label>
              </div>

              <span className="hidden h-4 w-px shrink-0 bg-[var(--border)] sm:block" aria-hidden="true" />

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-1.5 sm:justify-start sm:gap-3 sm:border-t-0 sm:pt-0">
                <div className={`flex items-center gap-2 sm:gap-1.5 ${activeSet?.multicolor ? 'opacity-40' : ''}`}>
                  {COLOR_PRESETS.map((preset) => {
                    const active = color === preset.value;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        disabled={activeSet?.multicolor}
                        onClick={() => setColor(preset.value)}
                        title={preset.label}
                        aria-label={preset.label}
                        className={`h-6 w-6 cursor-pointer rounded-full border transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] disabled:cursor-not-allowed sm:h-5 sm:w-5 ${
                          active
                            ? 'scale-110 border-[var(--text-primary)] ring-2 ring-[var(--border)]'
                            : 'border-[var(--border-strong)] hover:scale-105'
                        }`}
                        style={{
                          backgroundColor:
                            preset.id === 'ink' ? 'var(--text-primary)' : 'var(--component-accent,#007aff)',
                        }}
                      />
                    );
                  })}
                </div>

                <span className="hidden h-4 w-px shrink-0 bg-[var(--border)] sm:block" aria-hidden="true" />

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleResetControls}
                    title="Reset size, stroke and color"
                    aria-label="Reset controls"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* GPU-composited floating inspector sheet — zero grid reflow on open/close */}
      <AnimatePresence>
        {selectedIcon && activeSet && (
          <>
            <motion.div
              key="icon-inspector-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={handleCloseInspector}
              className="fixed inset-0 z-40 bg-black/25 xl:bg-transparent xl:pointer-events-none"
            />
            <motion.div
              key="icon-inspector"
              initial={{ opacity: 0, x: 40, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 32, scale: 0.985 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] left-[max(0.625rem,env(safe-area-inset-left))] right-[max(0.625rem,env(safe-area-inset-right))] top-[max(0.625rem,env(safe-area-inset-top))] z-50 sm:left-auto sm:w-[420px] xl:w-[408px]"
            >
              <IconInspector
                icon={selectedIcon}
                set={selectedIcon._set || activeSet}
                styleInfo={selectedIcon._style || activeStyle}
                size={size}
                strokeWidth={strokeWidth}
                color={color}
                theme={theme}
                onClose={handleCloseInspector}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
