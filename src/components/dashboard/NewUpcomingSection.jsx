import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { categories } from '../docsRegistry';
import { RELEASES, UPCOMING } from '../upcomingReleases';

const TABS = [
  { id: 'new', label: 'New' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'all', label: 'All drops' },
];

export default function NewUpcomingSection({
  theme,
  onOpen,
  expanded = false,
  standalone = false,
  CardComponent,
}) {
  const [tab, setTab] = useState('new');
  const [showAllLatest, setShowAllLatest] = useState(expanded);

  const bySlug = useMemo(() => {
    const map = new Map();
    for (const cat of categories) {
      for (const comp of cat.components) {
        map.set(comp.slug, { ...comp, categoryName: cat.name });
      }
    }
    return map;
  }, []);

  const latest = RELEASES[0];
  const latestItems = useMemo(
    () => latest.slugs.map((s) => bySlug.get(s)).filter(Boolean),
    [bySlug, latest]
  );

  const visibleLatest = expanded || showAllLatest ? latestItems : latestItems.slice(0, 4);

  return (
    <section
      id="new-upcoming"
      aria-label={standalone ? 'Release filters and components' : undefined}
      aria-labelledby={standalone ? undefined : 'new-upcoming-heading'}
      className={
        standalone
          ? 'mb-14'
          : 'mb-14 border-b border-[var(--border)] pb-12'
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          {standalone ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[var(--sunken)] border border-[var(--border-strong)] px-2.5 py-0.5 text-[11.5px] font-semibold text-[var(--text-primary)]">
                {latest.version}
              </span>
              <span
                className="text-[12.5px] text-[var(--text-secondary)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {latest.date}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h2
                id="new-upcoming-heading"
                className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
              >
                New &amp; upcoming
              </h2>
              <span className="inline-flex items-center rounded-full bg-[var(--sunken)] border border-[var(--border-strong)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                {latest.version}
              </span>
              <span
                className="text-[12px] text-[var(--text-secondary)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {latest.date}
              </span>
            </div>
          )}
        </div>

        <div
          role="tablist"
          aria-label="New and upcoming filter"
          className="inline-flex shrink-0 self-start rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1 sm:self-auto"
        >
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  active
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={standalone ? 'releases-tab-pill-solo' : 'releases-tab-pill'}
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-[0_1px_2px_rgb(0_0_0/0.08)]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      {tab === 'new' && (
        <motion.div
          key="tab-new"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="mt-6"
        >
          {CardComponent ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {visibleLatest.map((item) => (
                <CardComponent
                  key={item.slug}
                  entry={item}
                  categoryName={item.categoryName}
                  theme={theme}
                  onOpen={onOpen}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleLatest.map((item) => (
                <Link
                  key={item.slug}
                  to={`/components/${item.slug}`}
                  onClick={(e) => {
                    if (onOpen) {
                      e.preventDefault();
                      onOpen(item.slug);
                    }
                  }}
                  className="flex flex-col gap-0.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <span className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </span>
                  <span className="truncate text-[12px] text-[var(--text-subtle)]">
                    {item.categoryName}
                  </span>
                </Link>
              ))}
            </div>
          )}

          {!expanded && latestItems.length > 4 && (
            <div className="mt-6 flex items-center justify-between gap-3">
              <span
                className="text-[12px] text-[var(--text-secondary)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                Showing {visibleLatest.length} of {latestItems.length} in {latest.version}
              </span>
              <button
                type="button"
                onClick={() => setShowAllLatest((v) => !v)}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                {showAllLatest ? 'Show fewer' : `View all ${latestItems.length}`}
              </button>
            </div>
          )}
        </motion.div>
      )}

      {tab === 'upcoming' && (
        <motion.div
          key="tab-upcoming"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
        >
          {UPCOMING.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <p className="text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {item.note}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-[12px] text-[var(--text-subtle)]">
                  {item.category}
                </span>
                <span className="rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {tab === 'all' && (
        <motion.div
          key="tab-all"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className="mt-7 relative pl-6 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[var(--border)]"
        >
          {RELEASES.map((release, rIdx) => {
            const items = release.slugs.map((s) => bySlug.get(s)).filter(Boolean);
            return (
              <div key={release.id} className="relative pb-8 last:pb-2">
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-[var(--bg)] ${
                    rIdx === 0
                      ? 'bg-[var(--component-accent-fill,#0071eb)]'
                      : 'bg-[var(--border-strong)]'
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        rIdx === 0
                          ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                          : 'border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {release.version}
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {release.title}
                    </h3>
                  </div>
                  <span
                    className="text-[12px] text-[var(--text-secondary)]"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {release.date} ({items.length})
                  </span>
                </div>
                <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {release.summary}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/components/${item.slug}`}
                      onClick={(e) => {
                        if (onOpen) {
                          e.preventDefault();
                          onOpen(item.slug);
                        }
                      }}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
