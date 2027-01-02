import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Clock, Scale, Search, X } from 'lucide-react';
import { LATEST_RELEASE } from '../upcomingReleases';

/* ═══════════════════════════════════════════════════════════════════
   SidebarNav - calm, collapsible component rail shared by both shells.

   Uses pure monochrome tokens plus a single blue accent
   (--component-accent) strictly for the active indicator bar and
   focus rings. Both major libraries (React components and pure
   HTML & CSS elements) are grouped cleanly and collapse independently
   so 5,000+ elements never turn the rail into a dense wall of links.
   ═══════════════════════════════════════════════════════════════════ */

export const DOCS_SLUG = 'documentation';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]';

export function Tag({ children }) {
  return (
    <span className="shrink-0 rounded-full bg-[var(--sunken)] px-1.5 py-[1px] font-mono text-[10.5px] font-semibold tabular-nums text-[var(--text-secondary)]">
      {children}
    </span>
  );
}

export function NavLink({ label, active, onClick, innerRef, count }) {
  return (
    <button
      ref={innerRef}
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg py-[8px] pl-3.5 pr-2.5 text-left text-[13.5px] transition-colors md:py-[6px] ${FOCUS_RING} ${
        active
          ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
          : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
      }`}
    >
      {active && (
        <motion.span
          layoutId="sidebar-active-rail"
          transition={{ type: 'spring', stiffness: 520, damping: 38 }}
          aria-hidden="true"
          className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--component-accent,#007aff)]"
        />
      )}
      <span className="min-w-0 truncate">{label}</span>
      {count !== undefined && (
        <span className="shrink-0 font-mono text-[10.5px] font-normal tabular-nums text-[var(--text-subtle)]">
          {count}
        </span>
      )}
    </button>
  );
}

export default function SidebarNav({
  activeSlug,
  onSelect,
  query,
  setQuery,
  groups,
  componentCount,
  reactComponentCount,
  communityCategories = [],
  activeCommunityCategory = null,
  onSelectCommunityCategory,
  recentSlugs = [],
  onOpenQuickJump,
}) {
  const [searchParams] = useSearchParams();
  const isHtmlView = searchParams.get('view') === 'html' || Boolean(activeCommunityCategory);
  const isNewView = activeSlug === null && !isHtmlView && searchParams.get('cat') === 'new';
  const activeRef = useRef(null);
  const searchInputRef = useRef(null);
  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const reactCountDisplay = reactComponentCount ?? Math.max(0, componentCount - communityCategories.reduce((sum, c) => sum + (c.count || 0), 0));

  const recentItems = useMemo(() => {
    if (!recentSlugs.length || isSearching) return [];
    const bySlug = new Map();
    for (const g of groups) {
      for (const c of g.components) bySlug.set(c.slug, c);
    }
    return recentSlugs.map((s) => bySlug.get(s)).filter(Boolean).slice(0, 5);
  }, [recentSlugs, groups, isSearching]);

  // Focus sidebar search on '/' when focus is not inside a form control.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
      if (searchInputRef.current && searchInputRef.current.offsetParent !== null) {
        e.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [openGroups, setOpenGroups] = useState(() => {
    const initial = new Set();
    const hit = groups.find((g) => g.components.some((c) => c.slug === activeSlug));
    if (hit) initial.add(hit.id);
    else if (groups[0]) initial.add(groups[0].id);
    return initial;
  });

  const [htmlSectionOpen, setHtmlSectionOpen] = useState(() => isHtmlView);
  const [prevActiveSlug, setPrevActiveSlug] = useState(activeSlug);
  const [prevHtmlView, setPrevHtmlView] = useState(isHtmlView);

  // Keep the group containing the active component open when navigating.
  if (activeSlug !== prevActiveSlug) {
    setPrevActiveSlug(activeSlug);
    const hit = groups.find((g) => g.components.some((c) => c.slug === activeSlug));
    if (hit && !openGroups.has(hit.id)) {
      const next = new Set(openGroups);
      next.add(hit.id);
      setOpenGroups(next);
    }
  }

  // Expand HTML & CSS elements when a community category or ?view=html becomes active.
  if (isHtmlView !== prevHtmlView) {
    setPrevHtmlView(isHtmlView);
    if (isHtmlView) setHtmlSectionOpen(true);
  }

  // Keep active row visible when selection changes.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [activeSlug, activeCommunityCategory]);

  const toggleGroup = (id) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const matchCount = isSearching
    ? groups.reduce((sum, g) => sum + g.components.length, 0)
    : 0;

  const totalCommunityCount = communityCategories.reduce((sum, c) => sum + (c.count || 0), 0);

  return (
    <div className="flex h-full flex-col gap-3 px-3 pb-4 pt-3">
      {/* ── Search input ── */}
      <div>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${componentCount.toLocaleString()} components…`}
            aria-label="Search components"
            className={`w-full rounded-lg border border-[var(--border)] bg-[var(--elevated)] py-2 pl-8 pr-12 text-[16px] text-[var(--text-primary)] transition-colors placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--border-strong)] md:py-1.5 md:text-[12.5px] ${FOCUS_RING}`}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className={`absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] ${FOCUS_RING}`}
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : onOpenQuickJump ? (
            <button
              type="button"
              onClick={onOpenQuickJump}
              title="Quick jump (⌘K)"
              aria-label="Open quick jump command palette"
              className={`absolute right-1.5 top-1/2 hidden -translate-y-1/2 cursor-pointer items-center rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] md:inline-flex ${FOCUS_RING}`}
            >
              ⌘K
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-subtle)] md:inline-block"
            >
              /
            </kbd>
          )}
        </div>
        {isSearching && (
          <p className="mt-1.5 px-1 text-[11.5px] text-[var(--text-subtle)]" aria-live="polite">
            {matchCount > 0
              ? `${matchCount.toLocaleString()} React ${matchCount === 1 ? 'match' : 'matches'}`
              : 'No matching React components'}
          </p>
        )}
      </div>

      {/* ── Scrollable navigation tree ── */}
      <nav
        aria-label="Component library navigation"
        className="no-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-0.5"
      >
        {/* Get started */}
        <div className="space-y-0.5">
          <h4 className="mb-1 px-2 text-[12px] font-semibold tracking-[-0.01em] text-[var(--text-subtle)]">
            Browse
          </h4>
          <NavLink
            label="Introduction"
            active={activeSlug === DOCS_SLUG}
            onClick={() => onSelect(DOCS_SLUG)}
            innerRef={activeSlug === DOCS_SLUG ? activeRef : undefined}
          />
          <NavLink
            label="All components"
            active={activeSlug === null && !isHtmlView && !isNewView}
            onClick={() => onSelect(null)}
            innerRef={activeSlug === null && !isHtmlView && !isNewView ? activeRef : undefined}
          />
          <Link
            to="/components?cat=new"
            ref={isNewView ? activeRef : undefined}
            aria-current={isNewView ? 'page' : undefined}
            className={`relative flex w-full items-center justify-between gap-2 rounded-lg py-[8px] pl-3.5 pr-2.5 text-left text-[13.5px] transition-colors md:py-[6px] ${FOCUS_RING} ${
              isNewView
                ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isNewView && (
              <motion.span
                layoutId="sidebar-active-rail"
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                aria-hidden="true"
                className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--component-accent,#007aff)]"
              />
            )}
            <span className="min-w-0 truncate">New &amp; upcoming</span>
            <Tag>{LATEST_RELEASE.slugs.length}</Tag>
          </Link>
        </div>

        {/* Recently viewed */}
        {recentItems.length > 0 && (
          <div className="border-t border-[var(--border)] pt-3.5">
            <div className="mb-1 flex items-center gap-1.5 px-2">
              <Clock className="h-3 w-3 text-[var(--text-subtle)]" aria-hidden="true" />
              <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-[var(--text-subtle)]">
                Recent
              </h4>
            </div>
            <div className="space-y-0.5">
              {recentItems.map((comp) => (
                <button
                  key={comp.slug}
                  type="button"
                  onClick={() => onSelect(comp.slug)}
                  className={`flex w-full cursor-pointer items-center rounded-lg py-[6px] pl-3.5 pr-2.5 text-left text-[13px] transition-colors ${FOCUS_RING} ${
                    comp.slug === activeSlug
                      ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                      : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="min-w-0 truncate">{comp.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* React component categories */}
        <div className="border-t border-[var(--border)] pt-3.5">
          <div className="mb-1.5 flex items-center justify-between px-2">
            <h4 className="text-[12px] font-semibold tracking-[-0.01em] text-[var(--text-subtle)]">
              React components
            </h4>
            <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
              {reactCountDisplay.toLocaleString()}
            </span>
          </div>

          {groups.length > 0 ? (
            <div className="space-y-0.5">
              {groups.map((group) => {
                const isOpen = isSearching || openGroups.has(group.id);
                const containsActive = group.components.some((c) => c.slug === activeSlug);
                return (
                  <div key={group.id}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isOpen}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-[7px] text-left transition-colors hover:bg-[var(--elevated)] md:py-[5.5px] ${FOCUS_RING}`}
                    >
                      <span
                        className={`min-w-0 truncate text-[13px] tracking-[-0.01em] ${
                          containsActive
                            ? 'font-semibold text-[var(--text-primary)]'
                            : 'font-semibold text-[var(--text-secondary)]'
                        }`}
                      >
                        {group.name}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                          {group.components.length}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-[var(--text-subtle)] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="mb-1.5 mt-0.5 space-y-0.5 pl-1.5">
                        {group.components.map((comp) => (
                          <NavLink
                            key={comp.slug}
                            label={comp.title}
                            active={comp.slug === activeSlug}
                            onClick={() => onSelect(comp.slug)}
                            innerRef={comp.slug === activeSlug ? activeRef : undefined}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-lg bg-[var(--sunken)] px-3 py-3 text-[12.5px] text-[var(--text-secondary)]">
              <p>Nothing matches “{query}”.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className={`mt-1.5 cursor-pointer font-semibold text-[var(--component-accent,#007aff)] hover:underline ${FOCUS_RING}`}
              >
                Clear search
              </button>
            </div>
          )}
        </div>

        {/* Pure HTML & CSS categories (collapsible section) */}
        {communityCategories.length > 0 && (
          <div className="border-t border-[var(--border)] pt-3.5">
            <button
              type="button"
              onClick={() => setHtmlSectionOpen((prev) => !prev)}
              aria-expanded={htmlSectionOpen || isSearching}
              className={`mb-1 flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-left transition-colors hover:bg-[var(--elevated)] ${FOCUS_RING}`}
            >
              <span className="text-[12px] font-semibold tracking-[-0.01em] text-[var(--text-subtle)]">
                HTML &amp; CSS elements
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                  {totalCommunityCount.toLocaleString()}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[var(--text-subtle)] transition-transform duration-150 ${
                    htmlSectionOpen || isSearching ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            {(htmlSectionOpen || isSearching) && (
              <div className="space-y-0.5">
                {communityCategories.map((cat) => {
                  const active = activeCommunityCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      ref={active ? activeRef : undefined}
                      type="button"
                      onClick={() => onSelectCommunityCategory?.(cat.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg py-[8px] pl-3.5 pr-2.5 text-left text-[13px] transition-colors md:py-[6px] ${FOCUS_RING} ${
                        active
                          ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                          : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active-rail"
                          transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                          aria-hidden="true"
                          className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--component-accent,#007aff)]"
                        />
                      )}
                      <span className="min-w-0 truncate">{cat.label}</span>
                      <span className="shrink-0 font-mono text-[10.5px] font-normal tabular-nums text-[var(--text-subtle)]">
                        {cat.count.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Quiet footer link */}
      <Link
        to="/attributions"
        className={`flex min-h-[38px] shrink-0 items-center gap-2 border-t border-[var(--border)] px-2 pt-3 text-[12.5px] font-normal text-[var(--text-subtle)] transition-colors hover:text-[var(--text-primary)] ${FOCUS_RING}`}
      >
        <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">Attributions &amp; licenses</span>
      </Link>
    </div>
  );
}
