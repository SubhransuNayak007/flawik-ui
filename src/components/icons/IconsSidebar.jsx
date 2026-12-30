import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useSpring, useTransform, useVelocity } from 'framer-motion';
import { Scale, Search, Sparkles, X } from 'lucide-react';

/* Mirrors SidebarNav.jsx's signature spring pointer so /icons and /components
   read unmistakably as two rooms of the same house. */
const CURSOR_X = 5.5;
const EDGE = 12;
const LANE = 22;
const REST_TILT = -14;
const MAX_LEAN = 22;
const LEAN_PER_PX_S = 0.018;

function ActiveCursor({ apex, height, visible }) {
  const y = useSpring(apex, { stiffness: 160, damping: 22, mass: 1 });
  const settled = useRef(false);

  useEffect(() => {
    if (settled.current) y.set(apex);
    else {
      y.jump(apex);
      settled.current = true;
    }
  }, [apex, y]);

  const cursorY = useTransform(y, (value) =>
    Math.min(Math.max(value, EDGE), Math.max(EDGE, height - EDGE))
  );
  const velocity = useVelocity(y);
  const lean = useSpring(
    useTransform(velocity, (v) => Math.max(-MAX_LEAN, Math.min(MAX_LEAN, v * LEAN_PER_PX_S))),
    { stiffness: 220, damping: 18 }
  );
  const rotate = useTransform(lean, (l) => REST_TILT + l);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      width={LANE}
      height={height}
    >
      {visible && (
        <motion.path
          d="M -4.2 -6.6 L 7.4 0 L -4.2 6.6 Q -1.8 0 -4.2 -6.6 Z"
          style={{ x: CURSOR_X, y: cursorY, rotate, originX: '35%', originY: '50%' }}
          fill="var(--component-accent,#007aff)"
          stroke="var(--component-accent,#007aff)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function RailItem({ label, meta, icon: Icon, active, onClick, onPrefetch, innerRef, compact = false }) {
  return (
    <button
      ref={innerRef}
      type="button"
      onClick={onClick}
      onPointerEnter={onPrefetch}
      onFocus={onPrefetch}
      aria-current={active ? 'true' : undefined}
      className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl pl-[26px] pr-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
        compact ? 'py-[7.5px] text-[13px] md:py-[5.5px]' : 'py-[9px] text-[13.5px] md:py-[7px]'
      } ${
        active
          ? 'font-semibold text-[var(--text-primary)]'
          : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-2">
        {Icon && (
          <Icon
            className={`h-3.5 w-3.5 shrink-0 ${
              active ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-subtle)] group-hover:text-[var(--text-primary)]'
            }`}
            aria-hidden="true"
          />
        )}
        <span className="truncate">{label}</span>
      </span>
      {meta !== undefined && (
        <span
          className={`shrink-0 font-mono text-[10.5px] tabular-nums ${
            active ? 'text-[var(--text-secondary)]' : 'text-[var(--text-subtle)]'
          }`}
        >
          {meta}
        </span>
      )}
    </button>
  );
}

export default function IconsSidebar({
  manifest,
  activeSetId,
  animatedOnly,
  activeCategory,
  query,
  setQuery,
  onSelectSet,
  onSelectAnimated,
  onSelectCategory,
  onPrefetchSet,
}) {
  const listRef = useRef(null);
  const activeRef = useRef(null);
  const [cursor, setCursor] = useState({ apex: 0, height: 0, visible: false });

  const activeSet = manifest?.sets?.find((s) => s.id === activeSetId) || null;
  const showCategories = !animatedOnly && activeSet && activeSet.categories.length > 1;
  const totalLabel = manifest?.totalIcons ? manifest.totalIcons.toLocaleString() : '55,417';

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
  }, [activeSetId, animatedOnly, activeCategory, manifest]);

  return (
    <div className="flex h-full min-h-0 flex-col gap-4 px-3 pb-6 pt-3">
      {/* Search field matching SidebarNav */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${totalLabel} icons…`}
          aria-label="Search icons"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--elevated)] py-1.5 pl-8 pr-9 text-[16px] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--component-accent,#007aff)] md:text-[12.5px]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Scrollable rail with signature Flawik spring pointer */}
      <div
        ref={listRef}
        className="relative flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto no-scrollbar pr-0.5"
      >
        <ActiveCursor apex={cursor.apex} height={cursor.height} visible={cursor.visible} />

        <div>
          <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
            Icon sets
          </h4>
          <div className="flex flex-col gap-0.5">
            {manifest?.sets?.map((set) => {
              const isActive = !animatedOnly && set.id === activeSetId && activeCategory === 'all';
              const isSelectedSet = !animatedOnly && set.id === activeSetId;
              return (
                <RailItem
                  key={set.id}
                  label={set.label}
                  meta={set.total.toLocaleString()}
                  active={isSelectedSet}
                  onClick={() => onSelectSet(set.id)}
                  onPrefetch={() => onPrefetchSet?.(set.id)}
                  innerRef={isActive ? activeRef : undefined}
                />
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
            Motion
          </h4>
          <RailItem
            label="Animated"
            icon={Sparkles}
            meta={
              manifest
                ? (
                    manifest.sets
                      .filter((s) => s.styles.some((st) => st.id === 'animated'))
                      .reduce((sum, s) => sum + s.total, 0) + 10
                  ).toLocaleString()
                : '1,979'
            }
            active={animatedOnly}
            onClick={onSelectAnimated}
            innerRef={animatedOnly ? activeRef : undefined}
          />
        </div>

        {showCategories && (
          <div>
            <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
              Categories
            </h4>
            <div className="flex flex-col gap-0.5">
              <RailItem
                compact
                label="All categories"
                meta={activeSet.total.toLocaleString()}
                active={activeCategory === 'all'}
                onClick={() => onSelectCategory('all')}
              />
              {activeSet.categories.map((cat) => {
                const isActive = activeCategory === cat.name;
                return (
                  <RailItem
                    key={cat.name}
                    compact
                    label={cat.name}
                    meta={cat.count}
                    active={isActive}
                    onClick={() => onSelectCategory(cat.name)}
                    innerRef={isActive ? activeRef : undefined}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Quiet link to dedicated Attributions page */}
      <Link
        to="/attributions"
        className="flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-[12.5px] font-normal text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">Attributions & licenses</span>
      </Link>
    </div>
  );
}
