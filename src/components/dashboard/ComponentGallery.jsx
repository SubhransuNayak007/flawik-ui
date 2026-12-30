import React, { Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { stageReach } from '../../lib/stageReach';
import { ArrowUpRight } from 'lucide-react';

import { categories } from '../docsRegistry';
import { ClipVideo } from '../clips/ClipVideo';
import { galleryClip } from '../clips/clips';
import CommunityElementPreview from './CommunityElementPreview';
import {
  getCachedElementsManifest,
  getCachedElementsShard,
  loadElementsManifest,
  loadElementsShard,
} from './elementsCache';

/* ═══════════════════════════════════════════════════════════════════
   ComponentGallery - every component, running, on one page.

   /components used to open on whichever component happened to be
   first in the registry, which made the archive feel like a single
   detail page with a long list beside it. This is the archive: a
   two-column grid of cards, each one the component itself running
   inside a panel, with its name, its one-line description and a way
   through to its page.

   Seventy-odd live components cannot all mount at once - several of
   them are WebGL canvases, and the ones that are not still animate.
   So each card watches its own position: it mounts its component
   when it comes within a screen of the viewport and drops it again
   once it is two screens away, which keeps the number of running
   demos to roughly what is on screen.

   The showcases are built for a full stage, so each one is rendered
   at its natural size inside a fixed 16:10 box and scaled down to
   fit. Scaling rather than reflowing is deliberate: a component
   squeezed into a card lays itself out differently and then the
   card is no longer showing what the component actually is.

   Now a tile plays a recording instead, where one exists: the same
   stage, filmed in this theme with a pointer using it (see
   src/components/clips). A tile was always a picture - the component
   is not clickable in here - so a clip shows more (the hover, the
   press) for far less: one paused video per tile instead of a
   canvas and an animation loop each. Everything below still runs for
   a component with no clip yet.
   ═══════════════════════════════════════════════════════════════════ */

/** The stage every tile renders at, before it is scaled to fit. */
const STAGE = { w: 680, h: 425 };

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

function Card({ entry, theme, onOpen }) {
  const dark = theme !== 'light';
  const [clipFailed, setClipFailed] = useState(false);
  const clip = clipFailed ? null : galleryClip(entry.slug, dark ? 'dark' : 'light');

  /* The fit has to be measured. A container query cannot do it: scale()
     takes a number, and calc(100cqw / 680) is a length divided by a
     number, which is still a length - the declaration is invalid and
     the stage renders at full size inside the tile, showing its
     top-left corner. One observer per card, which is cheap next to
     what the components themselves cost.

     Fitting to the tile's width alone was not enough. A showcase that
     asks for more than the stage's 425px - a 550px desktop frame, a
     640px carousel, a card stack that derives its height from its own
     aspect ratio - overflowed it, and the tile clipped the overflow:
     the component came out half cut. So the reach of the showcase is
     measured too, and whichever axis runs out first sets the scale.

     offsetHeight, not getBoundingClientRect: offset sizes are layout
     px and ignore the transform, so reading them cannot feed the scale
     back into its own input. Only the top of the tree is walked. An
     over-tall showcase declares its height on its own root or on the
     panel just inside it, while the elements that would make walking
     expensive - a thousand-span ASCII grid, a field of dots - sit
     deeper than this ever looks. */
  const stageRef = useRef(null);
  /* State, not a ref: WhenNear mounts the stage long after this card, and
     the measuring has to start when it does. */
  const [box, setBox] = useState(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const tile = stageRef.current;
    if (!tile || !box) return undefined;

    const fit = () => {
      const { width, height } = stageReach(box, STAGE);
      setScale(Math.min(tile.clientWidth / width, tile.clientHeight / height));
    };

    /* The showcase is lazy: at this point the box is usually still empty,
       and the box's own size never changes, so a ResizeObserver on it
       would never fire. The mutation is the signal - the chunk resolves,
       the showcase's root is attached as the box's one child, and only
       then is there anything to measure. */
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
    /* The writing cards on the portfolio: a thin tray with real padding
       round an inset preview, a soft drop shadow under it, and a small
       lift on hover. */
    <article
      className={`group relative flex flex-col rounded-[28px] p-2.5 border transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        dark
          ? 'border-white/[0.08] bg-[#141414] shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] hover:border-white/[0.16] hover:shadow-[0_14px_30px_-12px_rgb(0_0_0/0.75)]'
          : 'border-black/[0.07] bg-white shadow-[0_8px_24px_-12px_rgb(0_0_0/0.18)] hover:border-black/[0.14] hover:shadow-[0_14px_30px_-12px_rgb(0_0_0/0.25)]'
      }`}
    >
      {/* ── The component, running ── */}
      {/* A plain element, not a button: half of these components have
          buttons of their own, and a button inside a button is invalid
          HTML. What makes the tile clickable is the stretched link
          below it, laid over the top. */}
      <div
        ref={stageRef}
        className={`g-gal-stage relative block w-full aspect-[16/10] overflow-hidden rounded-[20px] ${
          dark
            ? 'bg-[#0F0F0F] shadow-[inset_0_14px_24px_-18px_rgb(0_0_0/0.9)]'
            : 'bg-[#F5F5F5] shadow-[inset_0_14px_24px_-18px_rgb(0_0_0/0.18)]'
        }`}
      >
        {clip ? (
          <>
            <ClipVideo
              src={clip.src}
              poster={clip.poster}
              className="absolute inset-0 h-full w-full object-cover"
              onFail={() => setClipFailed(true)}
            />
            {/* The tile's inset shadow paints under its content, and the
                clip fills the tile; this lays it back over the top. */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-[20px] ${
                dark
                  ? 'shadow-[inset_0_14px_24px_-18px_rgb(0_0_0/0.9)]'
                  : 'shadow-[inset_0_14px_24px_-18px_rgb(0_0_0/0.18)]'
              }`}
            />
          </>
        ) : (
        <WhenNear
          placeholder={
            <div className="w-full h-full animate-pulse"
              style={{ background: dark ? '#161616' : '#EFEFEF' }} />
          }
        >
          {/* The stage: the showcase at its own size, scaled to the card.
              pointer-events are off so the whole tile stays one click
              target - the component is a picture here, and its real
              controls are on its own page. */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none [&_.blur-3xl]:hidden">
            {/* The virtual stage a tile renders at. The detail page's
                1000px made the small components - an orb, a badge, a
                status pill - vanish into the middle of a tile; 680 is
                close enough to a card's own width that a background
                still fills it and a pill still reads. */}
            {/* Pinned to the tile's centre and scaled about it. Centring
                it with grid instead put the unscaled 680px box's own
                centre wherever the overflow left it, and the scaled
                result landed outside the tile entirely. */}
            <div
              ref={setBox}
              className="absolute left-1/2 top-1/2"
              style={{
                width: STAGE.w,
                height: STAGE.h,
                transform: `translate(-50%, -50%) scale(${scale || 0.44})`,
                transformOrigin: 'center',
              }}
            >
              <Suspense fallback={null}>
                <entry.Component />
              </Suspense>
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
          aria-label={`Open ${entry.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        />
      </div>

      {/* ── Its name, its line, and the way through ── */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <h3
              className={`g-gal-name text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] ${
                dark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              {entry.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => onOpen(entry.slug)}
            tabIndex={-1}
            aria-hidden="true"
            className={`shrink-0 w-9 h-9 rounded-full grid place-items-center transition-colors cursor-pointer ${
              dark
                ? 'bg-white/[0.06] text-neutral-400 group-hover:bg-white group-hover:text-black'
                : 'bg-neutral-100 text-neutral-500 group-hover:bg-neutral-900 group-hover:text-white'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </article>
  );
}

const EMPTY_ITEMS = [];

function CommunityCard({ element, theme, onOpen }) {
  const dark = theme !== 'light';
  const forceDark = element.surface === 'dark' && !dark;
  return (
    <article className="group flex min-w-0 flex-col">
      <div
        className={`relative isolate aspect-[16/10] w-full overflow-hidden rounded-[22px] border transition-colors ${
          forceDark
            ? 'border-black/[0.08] bg-[#181818]'
            : dark
              ? 'border-white/[0.07] bg-[#181818]'
              : 'border-black/[0.06] bg-[#EAEAEA]'
        }`}
        style={{ contain: 'paint' }}
      >
        <WhenNear
          placeholder={
            <div className="h-full w-full" />
          }
        >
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
          aria-label={`Open ${element.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        />
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-3.5">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <h3
              className={`g-gal-name truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] ${
                dark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              {element.title}
            </h3>
            <p className="mt-0.5 truncate text-[12px] text-neutral-500">
              {element.categoryLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpen(element.slug)}
            tabIndex={-1}
            aria-hidden="true"
            className={`grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full transition-colors ${
              dark
                ? 'bg-white/[0.06] text-neutral-400 group-hover:bg-white group-hover:text-black'
                : 'bg-neutral-100 text-neutral-500 group-hover:bg-neutral-900 group-hover:text-white'
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

/**
 * `embedded` drops the tile's own scroll container and page padding, for when
 * the gallery sits inside a document column that scrolls on its own (the docs
 * shell's index page) rather than filling a fixed viewport.
 */
export default function ComponentGallery({
  theme = 'dark',
  onOpen,
  query = '',
  embedded = false,
  communityCategory = null,
  onSelectCommunityCategory,
}) {
  const dark = theme !== 'light';
  const deferredQuery = useDeferredValue(query);
  const needle = deferredQuery.trim().toLowerCase();

  const [manifest, setManifest] = useState(() => getCachedElementsManifest());
  const [selectedCat, setSelectedCat] = useState(communityCategory || 'u-buttons');
  const activeCat = communityCategory || selectedCat;
  const [shardState, setShardState] = useState({ cat: '', items: [] });
  const [visibleCount, setVisibleCount] = useState(48);
  const [reactLimit, setReactLimit] = useState(48);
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

  const groups = useMemo(
    () =>
      categories
        .map((cat) => ({
          ...cat,
          components: needle
            ? cat.components.filter((c) => c.title.toLowerCase().includes(needle))
            : cat.components,
        }))
        .filter((cat) => cat.components.length),
    [needle]
  );

  const coreTotal = useMemo(
    () => groups.reduce((n, c) => n + c.components.length, 0),
    [groups]
  );
  const totalWithLibrary = coreTotal + (manifest?.totalElements || 0);

  // Progressively expand visible React component groups to avoid allocating 500+
  // observers on initial mount when clips are absent.
  useEffect(() => {
    if (needle || reactLimit >= coreTotal) return undefined;
    const node = sentinelRef.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setReactLimit((n) => n + 48);
        }
      },
      { rootMargin: '600px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [needle, reactLimit, coreTotal]);

  const visibleGroups = useMemo(() => {
    if (needle) return groups;
    const out = [];
    let remaining = reactLimit;
    for (const cat of groups) {
      if (remaining <= 0) break;
      if (cat.components.length <= remaining) {
        out.push(cat);
        remaining -= cat.components.length;
      } else {
        out.push({ ...cat, components: cat.components.slice(0, remaining) });
        remaining = 0;
      }
    }
    return out;
  }, [groups, needle, reactLimit]);

  const rawCommunityItems = cachedItems || (shardState.cat === activeCat ? shardState.items : EMPTY_ITEMS);
  const communityItems = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return rawCommunityItems;
    return rawCommunityItems.filter((el) =>
      `${el.title} ${el.author} ${el.categoryLabel} ${el.tags?.join(' ') || ''}`.toLowerCase().includes(q)
    );
  }, [rawCommunityItems, deferredQuery]);

  const activeCatMeta = manifest?.categories?.find((c) => c.id === activeCat);
  const showCommunityOnly = Boolean(communityCategory);

  const handleCatClick = (id) => {
    setSelectedCat(id);
    setVisibleCount(48);
    onSelectCommunityCategory?.(id);
  };

  return (
    <div
      className={
        embedded
          ? 'w-full'
          : 'w-full h-full overflow-y-auto overflow-x-clip no-scrollbar px-4 pt-[max(76px,calc(env(safe-area-inset-top)+64px))] pb-28 sm:pl-8 sm:pr-20 sm:pt-8 sm:pb-16 lg:pl-12 lg:pr-24'
      }
    >
      <div className="mx-auto w-full max-w-[1080px] min-w-0">
        <header className="mb-8 min-w-0">
          <p
            className={`text-[12px] font-medium ${
              dark ? 'text-neutral-500' : 'text-neutral-400'
            }`}
          >
            UI Elements
          </p>
          <h1
            className={`g-gal-name mt-1.5 min-w-0 text-[24px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.03em] [overflow-wrap:break-word] ${
              dark ? 'text-white' : 'text-neutral-900'
            }`}
          >
            {showCommunityOnly
              ? `${activeCatMeta?.label || 'Elements'} (${communityItems.length.toLocaleString()})`
              : `${totalWithLibrary.toLocaleString()} live UI elements`}
          </h1>
          {!showCommunityOnly && (
            <p className={`mt-2 text-[14px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              {coreTotal} animated React components plus {(manifest?.totalElements || 0).toLocaleString()} live HTML & CSS elements — all MIT licensed.
            </p>
          )}
        </header>

        {!showCommunityOnly &&
          visibleGroups.map((cat) => (
            <section key={cat.id} className="mb-12">
              <div className="mb-4 flex items-baseline gap-3">
                <h2
                  className={`g-gal-name text-[16px] font-semibold ${
                    dark ? 'text-neutral-200' : 'text-neutral-800'
                  }`}
                >
                  {cat.name}
                </h2>
                <span className={`font-mono text-[12px] ${dark ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  {cat.components.length}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {cat.components.map((entry) => (
                  <Card
                    key={entry.slug}
                    entry={entry}
                    theme={theme}
                    onOpen={onOpen}
                  />
                ))}
              </div>
            </section>
          ))}

        {!showCommunityOnly && !needle && reactLimit < coreTotal && (
          <div ref={sentinelRef} className="h-8 w-full" aria-hidden="true" />
        )}

        {!embedded && manifest && (
          <section id="community-elements" className={showCommunityOnly ? 'mb-12' : 'mt-16 mb-12 pt-10 border-t border-[var(--border)]'}>
            {!showCommunityOnly && (
              <div className="mb-5">
                <h2
                  className={`g-gal-name text-[22px] font-semibold tracking-[-0.02em] ${
                    dark ? 'text-white' : 'text-neutral-900'
                  }`}
                >
                  More elements
                </h2>
                <p className={`mt-1 text-[13.5px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {manifest.totalElements.toLocaleString()} curated pure HTML & CSS elements (MIT).
                </p>
              </div>
            )}

            {!showCommunityOnly && (
              <div className="mb-6 -mx-1 px-1 flex flex-nowrap overflow-x-auto no-scrollbar pb-1 gap-1.5 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {manifest.categories.map((cat) => {
                  const isActive = cat.id === activeCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCatClick(cat.id)}
                      aria-pressed={isActive}
                      className={`shrink-0 whitespace-nowrap min-h-[36px] sm:min-h-0 cursor-pointer rounded-full border px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                        isActive
                          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                          : dark
                            ? 'border-white/12 bg-white/[0.04] text-neutral-300 hover:bg-white/10'
                            : 'border-black/10 bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                      }`}
                    >
                      {cat.label} <span className="ml-1 font-mono text-[10.5px] opacity-80">{cat.count.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            )}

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
                      className={`min-h-[44px] cursor-pointer rounded-full border px-6 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                        dark
                          ? 'border-white/15 bg-white/[0.06] text-white hover:bg-white/12'
                          : 'border-black/15 bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                      }`}
                    >
                      Load more ({(communityItems.length - visibleCount).toLocaleString()} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className={`py-12 text-center text-[14px] ${dark ? 'text-neutral-500' : 'text-neutral-400'}`}>
                {needle ? `No elements match “${query}” in ${activeCatMeta?.label || 'this category'}.` : 'Loading elements…'}
              </p>
            )}
          </section>
        )}

        {!showCommunityOnly && !groups.length && !communityItems.length ? (
          <p className={`py-20 text-center text-[14px] ${dark ? 'text-neutral-500' : 'text-neutral-400'}`}>
            Nothing matches “{query}”.
          </p>
        ) : null}

        {!embedded && (
          <footer className="mt-12 border-t border-[var(--border)] pt-6 pb-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Icons', to: '/icons' },
                { label: 'Styles', to: '/styles' },
                { label: 'Documentation', to: '/components/documentation' },
                { label: 'Attributions', to: '/attributions' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex min-h-[36px] items-center rounded-md text-[13px] font-normal text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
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
