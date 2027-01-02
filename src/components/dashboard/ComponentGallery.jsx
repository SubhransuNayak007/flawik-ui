import React, { Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { stageReach } from '../../lib/stageReach';
import { ArrowUpRight, Moon, RotateCcw, Search, Sun } from 'lucide-react';

import { categories } from '../docsRegistry';
import { LATEST_RELEASE } from '../upcomingReleases';
import NewUpcomingSection from './NewUpcomingSection';
import { ClipVideo } from '../clips/ClipVideo';
import { bentoClip, galleryClip } from '../clips/clips';
import ErrorBoundary from '../ui/ErrorBoundary';
import CommunityElementPreview from './CommunityElementPreview';
import {
  getCachedElementsManifest,
  getCachedElementsShard,
  loadElementsManifest,
  loadElementsShard,
  needsDarkBackdrop,
} from './elementsCache';

/* ═══════════════════════════════════════════════════════════════════
   ComponentGallery - calm, scannable archive of React components and
   pure HTML & CSS elements.

   Keeps live lazy mounting via IntersectionObserver (WhenNear) and
   recorded clip previews (ClipVideo), while separating React vs
   HTML & CSS views behind a clear sticky toolbar so 5,000+ elements
   never dump onto a single crowded page.
   ═══════════════════════════════════════════════════════════════════ */

/** The stage every tile renders at, before it is scaled to fit. */
const STAGE = { w: 680, h: 425 };

/** Hand-picked flagship showstoppers surfaced first on /components. */
const FEATURED_SLUGS = [
  'dither-reveal',
  'glass-stretch-nav',
  'glow-cash-chart',
  'liquid-todo',
  'long-press-react',
  'marbled-fluid-orb',
  'pixel-cloud-background',
  'receipt-printer',
  'traffic-globe',
  'webgl2-glass-lens',
  'interactive-orb-canvas',
  'liquid-glass-dock-pro',
  'fluted-glass',
  'liquid-slide-confirm',
  'lanyard-badge-card',
  'specular-metal-button',
  'magic-bento-spotlight',
  'depth-focus-carousel',
  'rb-elastic-mesh',
  'rb-crystalized-ball',
];

const FEATURED_INITIAL_COUNT = 8;

const EMPTY_ITEMS = [];

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]';

/** Mounts its children only while they are near the viewport. */
function WhenNear({ children, placeholder }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const watch = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: '100% 0px' }
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {near ? children : placeholder}
    </div>
  );
}

function Card({ entry, categoryName, theme, onOpen }) {
  const dark = theme !== 'light';
  const [clipFailed, setClipFailed] = useState(false);
  const clip = clipFailed
    ? null
    : galleryClip(entry.slug, dark ? 'dark' : 'light') || bentoClip(entry.slug);

  const stageRef = useRef(null);
  const [box, setBox] = useState(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const tile = stageRef.current;
    if (!tile || !box) return undefined;

    const fit = () => {
      const { width, height } = stageReach(box, STAGE);
      setScale(Math.min(tile.clientWidth / width, tile.clientHeight / height));
    };

    let queued = 0;
    const soon = () => {
      cancelAnimationFrame(queued);
      queued = requestAnimationFrame(fit);
    };

    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(tile);
    const mounted = new MutationObserver(soon);
    mounted.observe(box, { childList: true });

    return () => {
      cancelAnimationFrame(queued);
      watch.disconnect();
      mounted.disconnect();
    };
  }, [box]);

  return (
    <article
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[0_10px_28px_-14px_rgb(0_0_0/0.22)] motion-reduce:hover:translate-y-0"
    >
      {/* ── Live preview or recorded clip ── */}
      <div
        ref={stageRef}
        className="g-gal-stage relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--stage-bg)]"
      >
        {clip ? (
          <ClipVideo
            src={clip.src}
            poster={clip.poster}
            className="absolute inset-0 h-full w-full object-cover"
            onFail={() => setClipFailed(true)}
          />
        ) : (
          <WhenNear
            placeholder={
              <div
                className="h-full w-full animate-pulse bg-[var(--elevated)] motion-reduce:animate-none"
              />
            }
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden [&_.blur-3xl]:hidden">
              <div
                ref={setBox}
                className="absolute left-1/2 top-1/2 flex items-center justify-center"
                style={{
                  width: STAGE.w,
                  height: STAGE.h,
                  transform: `translate(-50%, -50%) scale(${scale || 0.44})`,
                  transformOrigin: 'center',
                }}
              >
                <ErrorBoundary className="flex h-full min-h-0 w-full items-center justify-center border-0 bg-transparent p-3">
                  <Suspense fallback={null}>
                    <entry.Component />
                  </Suspense>
                </ErrorBoundary>
              </div>
            </div>
          </WhenNear>
        )}

        <a
          href={`/components/${entry.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(entry.slug);
          }}
          aria-label={`Open ${entry.title}${categoryName ? ` (${categoryName})` : ''}`}
          className={`absolute inset-0 z-10 cursor-pointer rounded-t-2xl ${FOCUS_RING}`}
        />
      </div>

      {/* ── Title, quiet metadata, and open icon ── */}
      <div className="flex items-center gap-3 px-4 py-3.5">
        <div className="min-w-0 flex-1">
          <h3 className="g-gal-name truncate text-[15px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--text-primary)]">
            {entry.title}
          </h3>
          {categoryName && (
            <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
              {categoryName}
            </p>
          )}
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-[transform,color] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--component-accent,#007aff)] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}

function CommunityCard({ element, theme, onOpen }) {
  const dark = theme !== 'light';
  const forceDark = !dark && needsDarkBackdrop(element);

  return (
    <article
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[0_10px_28px_-14px_rgb(0_0_0/0.22)] motion-reduce:hover:translate-y-0"
    >
      <div
        className={`relative isolate aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] ${
          forceDark ? 'bg-[#141414]' : 'bg-[var(--stage-bg)]'
        }`}
        style={{ contain: 'paint' }}
      >
        <WhenNear placeholder={<div className="h-full w-full bg-[var(--elevated)]" />}>
          <CommunityElementPreview
            element={element}
            theme={forceDark ? 'dark' : theme}
            scale={element.category === 'u-patterns' ? 1 : 0.72}
          />
        </WhenNear>

        <a
          href={`/components/${element.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(element.slug);
          }}
          aria-label={`Open ${element.title} (${element.categoryLabel})`}
          className={`absolute inset-0 z-10 cursor-pointer rounded-t-2xl ${FOCUS_RING}`}
        />
      </div>

      <div className="flex items-center gap-3 px-3.5 py-3">
        <div className="min-w-0 flex-1">
          <h3 className="g-gal-name truncate text-[14.5px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--text-primary)]">
            {element.title}
          </h3>
          <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
            {element.categoryLabel}
          </p>
        </div>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-[transform,color] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--component-accent,#007aff)] motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}

function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="my-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-16 text-center">
      <div className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-[var(--sunken)] text-[var(--text-subtle)]">
        <Search className="h-4 w-4" aria-hidden="true" />
      </div>
      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-[38ch] text-[13.5px] text-[var(--text-secondary)]">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={`mt-5 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] ${FOCUS_RING}`}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

/**
 * `embedded` drops the tile's own scroll container and page padding, for when
 * the gallery sits inside a document column that scrolls on its own (the docs
 * shell's index page) rather than filling a fixed viewport.
 */
export default function ComponentGallery({
  theme = 'dark',
  onToggleTheme,
  onOpen,
  query = '',
  embedded = false,
  communityCategory = null,
  onSelectCommunityCategory,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCatFilter = searchParams.get('cat') || 'all';
  const viewParam = searchParams.get('view') || '';
  const deferredQuery = useDeferredValue(query);
  const needle = deferredQuery.trim().toLowerCase();

  const [manifest, setManifest] = useState(() => getCachedElementsManifest());
  const [selectedCat, setSelectedCat] = useState(communityCategory || 'u-buttons');
  const activeCat = communityCategory || selectedCat;
  const [shardState, setShardState] = useState({ cat: '', items: [] });
  const [visibleCount, setVisibleCount] = useState(48);
  const [reactLimit, setReactLimit] = useState(48);
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (embedded || manifest) return undefined;
    let alive = true;
    loadElementsManifest()
      .then((d) => alive && setManifest(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [embedded, manifest]);

  const cachedItems = getCachedElementsShard(activeCat);

  useEffect(() => {
    if (embedded || !manifest || !activeCat || cachedItems) return undefined;
    let alive = true;
    loadElementsShard(activeCat)
      .then((items) => {
        if (alive) setShardState({ cat: activeCat, items });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [embedded, manifest, activeCat, cachedItems]);

  const showCommunityOnly = Boolean(communityCategory);
  // Top-level library view mode: 'react' | 'html' | 'all'
  const activeView = showCommunityOnly
    ? 'html'
    : viewParam === 'html'
      ? 'html'
      : viewParam === 'react'
        ? 'react'
        : 'all';

  const setView = (nextView) => {
    const next = new URLSearchParams(searchParams);
    if (nextView === 'all') next.delete('view');
    else next.set('view', nextView);
    if (nextView === 'html') next.delete('cat');
    setSearchParams(next, { replace: true });
    setReactLimit(48);
    setVisibleCount(48);
    if (nextView !== 'html' && showCommunityOnly) {
      onSelectCommunityCategory?.(null);
    }
  };

  const setCategoryFilter = (catId) => {
    const next = new URLSearchParams(searchParams);
    if (!catId || catId === 'all') next.delete('cat');
    else next.set('cat', catId);
    if (catId && catId !== 'all' && next.get('view') === 'html') {
      next.delete('view');
    }
    setSearchParams(next, { replace: true });
    setReactLimit(catId && catId !== 'all' ? 96 : 48);
  };

  const clearFilters = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('cat');
    next.delete('view');
    setSearchParams(next, { replace: true });
    setReactLimit(48);
    setVisibleCount(48);
  };

  const categoryNameBySlug = useMemo(() => {
    const map = new Map();
    for (const cat of categories) {
      for (const c of cat.components) map.set(c.slug, cat.name);
    }
    return map;
  }, []);

  const groups = useMemo(
    () =>
      categories
        .filter((cat) => activeCatFilter === 'all' || cat.id === activeCatFilter)
        .map((cat) => ({
          ...cat,
          components: needle
            ? cat.components.filter(
                (c) =>
                  c.title.toLowerCase().includes(needle) ||
                  cat.name.toLowerCase().includes(needle)
              )
            : cat.components,
        }))
        .filter((cat) => cat.components.length),
    [needle, activeCatFilter]
  );

  const allReactTotal = useMemo(
    () => categories.reduce((n, c) => n + c.components.length, 0),
    []
  );

  const featuredEntries = useMemo(() => {
    const bySlug = new Map();
    for (const cat of categories) {
      for (const c of cat.components) bySlug.set(c.slug, c);
    }
    return FEATURED_SLUGS.map((s) => bySlug.get(s)).filter(Boolean);
  }, []);

  const displayedFeatured = showAllFeatured
    ? featuredEntries
    : featuredEntries.slice(0, FEATURED_INITIAL_COUNT);

  const coreTotal = useMemo(
    () => groups.reduce((n, c) => n + c.components.length, 0),
    [groups]
  );

  const htmlTotal = manifest?.totalElements || 0;
  const totalAll = allReactTotal + htmlTotal;

  const activeReactCatMeta = useMemo(
    () => categories.find((c) => c.id === activeCatFilter) || null,
    [activeCatFilter]
  );

  // Progressively expand visible React component groups to keep observer count low.
  useEffect(() => {
    if (needle || activeView === 'html' || reactLimit >= coreTotal) return undefined;
    const node = sentinelRef.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setReactLimit((n) => n + 96);
        }
      },
      { rootMargin: '1200px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [needle, activeView, reactLimit, coreTotal]);

  const visibleGroups = useMemo(() => {
    if (needle) return groups.map((cat) => ({ ...cat, totalCount: cat.components.length }));
    const out = [];
    let remaining = reactLimit;
    for (const cat of groups) {
      if (remaining <= 0) break;
      const totalCount = cat.components.length;
      if (totalCount <= remaining) {
        out.push({ ...cat, totalCount });
        remaining -= totalCount;
      } else {
        out.push({ ...cat, components: cat.components.slice(0, remaining), totalCount });
        remaining = 0;
      }
    }
    return out;
  }, [groups, needle, reactLimit]);

  const rawCommunityItems =
    cachedItems || (shardState.cat === activeCat ? shardState.items : EMPTY_ITEMS);

  const communityItems = useMemo(() => {
    if (!needle) return rawCommunityItems;
    return rawCommunityItems.filter((el) =>
      `${el.title} ${el.author} ${el.categoryLabel} ${el.tags?.join(' ') || ''}`
        .toLowerCase()
        .includes(needle)
    );
  }, [rawCommunityItems, needle]);

  const activeCatMeta = manifest?.categories?.find((c) => c.id === activeCat);
  const showNewOnly = !showCommunityOnly && activeView !== 'html' && activeCatFilter === 'new';
  const showReactSection = !showCommunityOnly && activeView !== 'html';
  const showHtmlSection = !embedded && manifest && (showCommunityOnly || activeView === 'html');
  const showHtmlGateway = !embedded && manifest && !showCommunityOnly && activeView === 'all' && activeCatFilter === 'all' && !needle;

  const handleCatClick = (id) => {
    setSelectedCat(id);
    setVisibleCount(48);
    onSelectCommunityCategory?.(id);
  };

  const hasActiveFilter = activeCatFilter !== 'all' || viewParam === 'html' || viewParam === 'react';

  const headingTitle = showCommunityOnly
    ? activeCatMeta?.label || 'HTML & CSS Elements'
    : activeView === 'html'
      ? 'HTML & CSS Elements'
      : showNewOnly
        ? 'New & upcoming'
        : activeReactCatMeta
          ? activeReactCatMeta.name
          : activeView === 'react'
            ? 'React Components'
            : 'UI Library';

  const headingSubtitle = showCommunityOnly
    ? `${communityItems.length.toLocaleString()} pure HTML & CSS elements${needle ? ` matching “${query}”` : ''}.`
    : activeView === 'html'
      ? `${htmlTotal.toLocaleString()} copy-ready pure HTML & CSS elements across ${manifest?.categories?.length || 0} categories.`
      : showNewOnly
        ? `${LATEST_RELEASE.slugs.length} recently added and upcoming React components.`
        : activeReactCatMeta
          ? `${coreTotal.toLocaleString()} animated React components in ${activeReactCatMeta.name}.`
          : activeView === 'react'
            ? `${allReactTotal.toLocaleString()} animated React components across ${categories.length} categories.`
            : `${allReactTotal.toLocaleString()} React components and ${htmlTotal.toLocaleString()} pure HTML & CSS elements, all MIT licensed.`;

  return (
    <div
      className={
        embedded
          ? 'w-full'
          : 'no-scrollbar h-full w-full overflow-y-auto overflow-x-clip px-4 pt-[max(76px,calc(env(safe-area-inset-top)+64px))] pb-28 sm:pl-8 sm:pr-12 sm:pt-8 sm:pb-16 lg:pl-12 lg:pr-16'
      }
    >
      <div className="mx-auto w-full min-w-0 max-w-[1160px]">
        {/* ── Single calm header row (no stacked duplicate bars) ── */}
        <header className={`${showNewOnly ? 'mb-5' : 'mb-7'} min-w-0 border-b border-[var(--border)] pb-5`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="g-gal-name min-w-0 text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--text-primary)] [overflow-wrap:break-word] sm:text-[30px]">
                  {headingTitle}
                </h1>
                {hasActiveFilter && !showNewOnly && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--component-accent,#007aff)] ${FOCUS_RING}`}
                    aria-label="Clear active category and view filters"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
                {needle ? (
                  <>
                    Showing{' '}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {(activeView === 'html' ? communityItems.length : coreTotal).toLocaleString()}
                    </span>{' '}
                    results for “{query}”
                    {activeReactCatMeta && activeView !== 'html' ? ` in ${activeReactCatMeta.name}` : ''}
                  </>
                ) : (
                  headingSubtitle
                )}
              </p>
            </div>

            {/* Right cluster: spring-gliding segmented switcher + inline theme toggle */}
            {!embedded && (
              <div className="flex shrink-0 items-center gap-2 self-start sm:self-auto">
                {!showCommunityOnly && (
                  <div
                    role="tablist"
                    aria-label="Library type"
                    className="inline-flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1"
                  >
                    {[
                      { id: 'all', label: 'All', count: totalAll },
                      { id: 'react', label: 'React', count: allReactTotal },
                      ...(htmlTotal > 0 ? [{ id: 'html', label: 'HTML & CSS', count: htmlTotal }] : []),
                    ].map((tab) => {
                      const selected = activeView === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setView(tab.id)}
                          className={`relative inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1 text-[12.5px] transition-colors ${FOCUS_RING} ${
                            selected
                              ? 'font-semibold text-[var(--text-primary)]'
                              : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="gallery-library-pill"
                              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-[0_1px_2px_rgb(0_0_0/0.08)]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                          <span className="relative z-10 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                            {tab.count.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {onToggleTheme && (
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                    className={`grid h-[42px] w-[42px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] ${FOCUS_RING}`}
                  >
                    {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </button>
                )}
              </div>
            )}
          </div>
        </header>

        {/* ── Category strip ONLY on mobile/tablet where the sidebar is collapsed ── */}
        {!showCommunityOnly && (
          <div className={`${embedded ? 'mb-6' : 'mb-6 lg:hidden'}`}>
            {activeView === 'html' && manifest ? (
              <nav
                aria-label="HTML and CSS categories"
                className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1"
              >
                {manifest.categories.map((cat) => {
                  const isActive = cat.id === activeCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCatClick(cat.id)}
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] transition-colors ${FOCUS_RING} ${
                        isActive
                          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                          : 'border-[var(--border)] bg-[var(--surface)] font-normal text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          isActive ? 'text-white/85' : 'text-[var(--text-subtle)]'
                        }`}
                      >
                        {cat.count.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </nav>
            ) : (
              <nav
                aria-label="Filter React categories"
                className="no-scrollbar flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1"
              >
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  aria-pressed={activeCatFilter === 'all'}
                  className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] transition-colors ${FOCUS_RING} ${
                    activeCatFilter === 'all'
                      ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                      : 'border-[var(--border)] bg-[var(--surface)] font-normal text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setCategoryFilter('new')}
                  aria-pressed={activeCatFilter === 'new'}
                  className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] transition-colors ${FOCUS_RING} ${
                    activeCatFilter === 'new'
                      ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                      : 'border-[var(--border)] bg-[var(--surface)] font-normal text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>New</span>
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      activeCatFilter === 'new' ? 'text-white/85' : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    {LATEST_RELEASE.slugs.length}
                  </span>
                </button>
                {categories.map((c) => {
                  const selected = activeCatFilter === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategoryFilter(c.id)}
                      aria-pressed={selected}
                      className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] transition-colors ${FOCUS_RING} ${
                        selected
                          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                          : 'border-[var(--border)] bg-[var(--surface)] font-normal text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{c.name}</span>
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          selected ? 'text-white/85' : 'text-[var(--text-subtle)]'
                        }`}
                      >
                        {c.components.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            )}
          </div>
        )}

        {/* ── Most popular (curated, compact by default) ── */}
        {showReactSection && activeCatFilter === 'all' && !needle && featuredEntries.length > 0 && (
          <section
            id="featured-popular"
            aria-labelledby="featured-popular-heading"
            className="mb-12 border-b border-[var(--border)] pb-10"
          >
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="featured-popular-heading"
                  className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  Most popular
                </h2>
                <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
                  Flagship lenses, liquid glass, spatial cards, and kinetic motion.
                </p>
              </div>
              {featuredEntries.length > FEATURED_INITIAL_COUNT && (
                <button
                  type="button"
                  onClick={() => setShowAllFeatured((prev) => !prev)}
                  className={`shrink-0 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] ${FOCUS_RING}`}
                >
                  {showAllFeatured
                    ? 'Show fewer'
                    : `Show all ${featuredEntries.length}`}
                </button>
              )}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {displayedFeatured.map((entry) => (
                <Card
                  key={entry.slug}
                  entry={entry}
                  categoryName={categoryNameBySlug.get(entry.slug)}
                  theme={theme}
                  onOpen={onOpen}
                />
              ))}
            </div>
          </section>
        )}

        {/* ── New & upcoming ── */}
        {showReactSection && (showNewOnly || (activeCatFilter === 'all' && !needle)) && (
          <NewUpcomingSection
            theme={theme}
            onOpen={onOpen}
            expanded={showNewOnly}
            standalone={showNewOnly}
            CardComponent={Card}
          />
        )}

        {/* ── Compact HTML & CSS gateway on Overview so users don't scroll past 1,861 cards ── */}
        {showHtmlGateway && (
          <section
            aria-labelledby="html-css-gateway-heading"
            className="mb-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id="html-css-gateway-heading"
                  className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
                >
                  Pure HTML &amp; CSS elements
                </h2>
                <p className="mt-1 text-[13.5px] text-[var(--text-secondary)]">
                  {htmlTotal.toLocaleString()} lightweight, copy-ready elements organized by type.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setView('html')}
                className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90 sm:self-auto ${FOCUS_RING}`}
              >
                <span>Browse all</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {manifest.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    handleCatClick(cat.id);
                    setView('html');
                  }}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-3 py-1 text-[12.5px] font-normal text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] ${FOCUS_RING}`}
                >
                  <span>{cat.label}</span>
                  <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                    {cat.count.toLocaleString()}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ── React category sections ── */}
        {showReactSection &&
          !showNewOnly &&
          visibleGroups.map((cat) => (
            <section key={cat.id} className="mb-12">
              <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--border)] pb-2.5">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <h2 className="g-gal-name truncate text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {cat.name}
                  </h2>
                  <span className="font-mono text-[12px] tabular-nums text-[var(--text-subtle)]">
                    {(cat.totalCount ?? cat.components.length).toLocaleString()}
                  </span>
                </div>
                {activeCatFilter === 'all' && !needle && (
                  <button
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`shrink-0 cursor-pointer rounded-md px-2 py-1 text-[12px] font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--component-accent,#007aff)] ${FOCUS_RING}`}
                    aria-label={`View only ${cat.name}`}
                  >
                    View only
                  </button>
                )}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {cat.components.map((entry) => (
                  <Card
                    key={entry.slug}
                    entry={entry}
                    categoryName={needle ? cat.name : undefined}
                    theme={theme}
                    onOpen={onOpen}
                  />
                ))}
              </div>
            </section>
          ))}

        {showReactSection && !showNewOnly && !needle && reactLimit < coreTotal && (
          <div ref={sentinelRef} className="h-8 w-full" aria-hidden="true" />
        )}

        {/* ── HTML & CSS elements view ── */}
        {showHtmlSection && (
          <section id="community-elements" className="mb-12">
            {communityItems.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {communityItems.slice(0, visibleCount).map((el) => (
                    <CommunityCard key={el.slug} element={el} theme={theme} onOpen={onOpen} />
                  ))}
                </div>
                {communityItems.length > visibleCount && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((n) => n + 48)}
                      className={`min-h-[42px] cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] ${FOCUS_RING}`}
                    >
                      Load more ({(communityItems.length - visibleCount).toLocaleString()} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : needle ? (
              <EmptyState
                title={`No elements match “${query}”`}
                description={`Try another term or switch out of ${activeCatMeta?.label || 'this category'}.`}
                actionLabel="Browse React components"
                onAction={() => setView('react')}
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading elements">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                  >
                    <div className="aspect-[16/10] animate-pulse bg-[var(--sunken)] motion-reduce:animate-none" />
                    <div className="space-y-2 p-3.5">
                      <div className="h-4 w-2/3 rounded bg-[var(--sunken)]" />
                      <div className="h-3 w-1/3 rounded bg-[var(--sunken)]" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ── Empty state for React search/filter ── */}
        {showReactSection && !showNewOnly && groups.length === 0 && (
          <EmptyState
            title={needle ? `No components match “${query}”` : 'No components in this category'}
            description={
              hasActiveFilter
                ? 'Clear the active category filter to search across the full library.'
                : 'Try a shorter keyword or browse the HTML & CSS elements tab.'
            }
            actionLabel={hasActiveFilter ? 'Clear filters' : undefined}
            onAction={hasActiveFilter ? clearFilters : undefined}
          />
        )}

        {/* ── Footer ── */}
        {!embedded && (
          <footer className="mt-12 flex flex-col gap-4 border-t border-[var(--border)] pt-6 pb-2 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Icons', to: '/icons' },
                { label: 'Styles', to: '/styles' },
                { label: 'Blood', to: '/blood' },
                { label: 'Documentation', to: '/components/documentation' },
                { label: 'Attributions', to: '/attributions' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex min-h-[36px] items-center rounded-md text-[13px] font-normal text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] ${FOCUS_RING}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="text-[12.5px] text-[var(--text-subtle)]">
              MIT licensed
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}
