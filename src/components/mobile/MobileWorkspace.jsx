import React, { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Home,
  Menu,
  Moon,
  PanelLeft,
  Scale,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme';
import { applyMeta, mobileMeta } from '../../lib/pageMeta';
import WorkspaceSwitch from '../WorkspaceSwitch';
import { FlawikMark } from '../brand/FlawikMark';
import { ActiveCursor, RailItem } from '../shared/RailCursor';
import { isLightColor } from '../styles/designTokens';
import LoadingDots from '../ui/LoadingDots';
import MobilePatternDetail from './MobilePatternDetail';
import MobileTokenExplorer from './MobileTokenExplorer';
import MobileGuideDetail from './MobileGuideDetail';
import { MOBILE_TWINS } from './twins';
import {
  getCachedMobileManifest,
  loadMobileGuide,
  loadMobileManifest,
  loadMobilePattern,
} from './mobileCache';

const SECTION_TABS = [
  { id: 'patterns', label: 'Patterns' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'guides', label: 'DESIGN.md' },
];

const GUIDE_SORT_OPTIONS = [
  { id: 'real', label: 'Real previews' },
  { id: 'az', label: 'A-Z' },
  { id: 'dark', label: 'Dark first' },
  { id: 'light', label: 'Light first' },
];

const MCP_SNIPPET = 'claude mcp add flawik -- node d:/ui/mcp/dist/index.js';

function GuideCard({ guide, onOpen, dark, priority = false }) {
  const [copiedHex, setCopiedHex] = useState('');
  const [imgFailed, setImgFailed] = useState(false);
  const [iconFailed, setIconFailed] = useState(false);
  const swatches = (guide.swatches || []).slice(0, 6);
  const realShots = !imgFailed && Array.isArray(guide.appScreenshots) ? guide.appScreenshots.slice(0, 3) : [];
  const accent = guide.palette?.accent || 'var(--component-accent)';
  const stageBg = guide.theme === 'dark' ? 'var(--neutral-950)' : 'var(--neutral-100)';

  const copyHex = (e, hex) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(hex).then(() => {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex((prev) => (prev === hex ? '' : prev)), 1100);
    }).catch(() => {});
  };

  return (
    <article className="group relative flex flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0">
      {/* Real iOS App Store 3-screen showcase matching ComponentGallery tray */}
      <div
        className="relative flex aspect-[16/10] w-full items-end justify-center overflow-hidden rounded-[20px] border border-[var(--border)] px-3 pt-3"
        style={{ backgroundColor: stageBg }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(280px 180px at 50% 0%, color-mix(in srgb, ${accent} ${guide.theme === 'dark' ? '20%' : '13%'}, transparent), transparent 75%)`,
          }}
        />
        {realShots.length > 0 ? (
          <div className="relative z-[1] flex h-full w-full items-end justify-center gap-2.5">
            {realShots.map((src, idx) => (
              <div
                key={src}
                className={`overflow-hidden rounded-t-[14px] border border-b-0 bg-[var(--neutral-950)] shadow-[var(--shadow-lg)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  idx === 1
                    ? 'z-[2] h-[100%] group-hover:-translate-y-1.5'
                    : idx === 0
                      ? 'h-[94%] translate-y-2 group-hover:-translate-x-0.5 group-hover:translate-y-0.5'
                      : 'h-[94%] translate-y-2 group-hover:translate-x-0.5 group-hover:translate-y-0.5'
                }`}
                style={{
                  borderColor: guide.theme === 'dark' ? 'var(--neutral-800)' : 'var(--neutral-300)',
                  aspectRatio: '9 / 19.5',
                }}
              >
                <img
                  src={src}
                  alt={`${guide.name} screen ${idx + 1}`}
                  loading={priority ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        ) : guide.image ? (
          <img
            src={guide.image}
            alt={`${guide.name} preview`}
            width={640}
            height={400}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}

        <a
          href={`/mobile/guides/${guide.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(guide.slug);
          }}
          aria-label={`Open ${guide.name} guide`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        />
      </div>

      {/* Clickable color swatch strip matching StyleCard */}
      {swatches.length > 0 ? (
        <div className="mt-2.5 flex h-4 w-full overflow-hidden rounded-lg border border-[var(--border)]">
          {swatches.map((hex, i) => {
            const light = isLightColor(hex);
            return (
              <button
                key={`${hex}-${i}`}
                type="button"
                onClick={(e) => copyHex(e, hex)}
                title={`Copy ${hex}`}
                aria-label={`Copy ${guide.name} color ${hex}`}
                className="flex flex-1 cursor-pointer items-center justify-center transition-opacity hover:opacity-85 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent)]"
                style={{ backgroundColor: hex }}
              >
                {copiedHex === hex ? (
                  <Check
                    className={`h-2.5 w-2.5 ${light ? 'text-[var(--neutral-950)]' : 'text-[var(--neutral-0)]'}`}
                    aria-hidden="true"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Clean footer matching ComponentGallery & StyleCard */}
      <div className="flex items-center justify-between gap-2.5 px-2.5 pb-2 pt-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          {guide.appIcon && !iconFailed ? (
            <img
              src={guide.appIcon}
              alt=""
              width={32}
              height={32}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setIconFailed(true)}
              className="h-8 w-8 shrink-0 rounded-[8px] border border-[var(--border)] object-cover"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[16px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
              {guide.name}
            </h3>
            <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
              {guide.font || 'SF Pro'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(guide.slug)}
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

function PatternCard({ pattern, platform, dark, onOpen }) {
  const Twin = MOBILE_TWINS[pattern.twinId];
  return (
    <article className="group relative flex flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)] motion-reduce:hover:translate-y-0">
      {/* Recessed preview tray sized so the entire 576px phone frame sits unclipped with even padding */}
      <div className="relative flex h-[292px] w-full items-center justify-center overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--sunken)]">
        {Twin ? (
          <div
            className="pointer-events-none flex h-[576px] w-[288px] shrink-0 items-center justify-center origin-center"
            style={{ transform: 'scale(0.445)' }}
          >
            <Twin platform={platform} dark={dark} />
          </div>
        ) : null}

        <a
          href={`/mobile/patterns/${pattern.slug}`}
          onClick={(e) => {
            e.preventDefault();
            onOpen(pattern.slug);
          }}
          aria-label={`Open ${pattern.title}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        />
      </div>

      {/* Minimal footer matching ComponentGallery — zero pill/paragraph clutter */}
      <div className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-3.5">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[15px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
            {pattern.title}
          </h2>
          <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">
            {pattern.category}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpen(pattern.slug)}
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

export default function MobileWorkspace() {
  const navigate = useNavigate();
  const params = useParams();
  const routePath = typeof window !== 'undefined' ? window.location.pathname : '/mobile';
  const isPatternRoute = routePath.startsWith('/mobile/patterns/');
  const isGuideRoute = routePath.startsWith('/mobile/guides/');

  const routeTab = SECTION_TABS.some((t) => t.id === params.tab) ? params.tab : 'patterns';

  const [dark, setDark] = useState(() => getSiteTheme() === 'dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [manifest, setManifest] = useState(() => getCachedMobileManifest());
  const [error, setError] = useState('');
  const [tab, setTab] = useState(() => (isGuideRoute ? 'guides' : isPatternRoute ? 'patterns' : routeTab));
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const [mcpCopied, setMcpCopied] = useState(false);

  const [previewPlatform, setPreviewPlatform] = useState('ios');
  const [patternCategory, setPatternCategory] = useState('All');
  const [guideCategory, setGuideCategory] = useState('All');
  const [guideTheme, setGuideTheme] = useState('all');
  const [guideSort, setGuideSort] = useState('real');
  const [guideVisible, setGuideVisible] = useState(36);

  const [activePattern, setActivePattern] = useState(null);
  const [activeGuide, setActiveGuide] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const listRef = useRef(null);
  const activeRef = useRef(null);
  const [cursor, setCursor] = useState({ apex: 0, height: 0, visible: false });

  useEffect(() => {
    const sync = (e) => {
      const next = e?.detail?.theme || (typeof e?.detail === 'string' ? e.detail : null) || getSiteTheme();
      setDark(next === 'dark');
    };
    window.addEventListener(SITE_THEME_EVENT, sync);
    return () => window.removeEventListener(SITE_THEME_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !mcpOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (mcpOpen) setMcpOpen(false);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, mcpOpen]);

  useEffect(() => {
    applyMeta(mobileMeta(manifest?.counts));
  }, [manifest]);

  useEffect(() => {
    if (manifest) return;
    loadMobileManifest()
      .then((data) => setManifest(data))
      .catch((err) => setError(err?.message || 'Failed to load mobile dataset'));
  }, [manifest]);

  useEffect(() => {
    if (!manifest) return;
    if (isPatternRoute && params.slug) {
      setTab('patterns');
      if (activePattern?.slug === params.slug) return;
      setLoadingDetail(true);
      loadMobilePattern(params.slug)
        .then((data) => {
          setActivePattern(data);
          setActiveGuide(null);
        })
        .catch(() => setActivePattern(null))
        .finally(() => setLoadingDetail(false));
      return;
    }
    if (isGuideRoute && params.slug) {
      setTab('guides');
      if (activeGuide?.slug === params.slug) return;
      setLoadingDetail(true);
      loadMobileGuide(params.slug)
        .then((data) => {
          setActiveGuide(data);
          setActivePattern(null);
        })
        .catch(() => setActiveGuide(null))
        .finally(() => setLoadingDetail(false));
      return;
    }
    setActivePattern(null);
    setActiveGuide(null);
    setTab(routeTab);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manifest, isPatternRoute, isGuideRoute, params.slug, routeTab]);

  useEffect(() => {
    setGuideVisible(36);
  }, [guideCategory, guideTheme, guideSort, deferredQuery]);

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
  }, [tab, patternCategory, guideCategory, activePattern, activeGuide, manifest]);

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    setSiteTheme(next);
    setDark(next === 'dark');
  };

  const openPattern = (slug) => {
    navigate(`/mobile/patterns/${slug}`);
  };

  const openGuide = (slug) => {
    navigate(`/mobile/guides/${slug}`);
  };

  const switchTab = (nextTab) => {
    setQuery('');
    setMobileMenuOpen(false);
    navigate(nextTab === 'patterns' ? '/mobile' : `/mobile/${nextTab}`);
  };

  const copyMcp = () => {
    navigator.clipboard?.writeText(MCP_SNIPPET).then(() => {
      setMcpCopied(true);
      setTimeout(() => setMcpCopied(false), 1400);
    }).catch(() => {});
  };

  const q = deferredQuery.trim().toLowerCase();

  const patternCategories = useMemo(() => {
    const cats = new Set((manifest?.patterns || []).map((p) => p.category));
    return ['All', ...cats];
  }, [manifest]);

  const filteredPatterns = useMemo(() => {
    const list = manifest?.patterns || [];
    return list.filter((p) => {
      if (patternCategory !== 'All' && p.category !== patternCategory) return false;
      if (q && !`${p.title} ${p.category} ${p.summary} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [manifest, patternCategory, q]);

  const filteredGuides = useMemo(() => {
    const list = manifest?.guides || [];
    const matched = list.filter((g) => {
      if (guideCategory !== 'All' && g.category !== guideCategory) return false;
      if (guideTheme !== 'all' && (g.theme || 'light') !== guideTheme) return false;
      if (q && !`${g.name} ${g.category} ${g.font || ''}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
    if (guideSort === 'real') {
      return [...matched].sort((a, b) => {
        const aReal = a.appScreenshots?.length ? 1 : 0;
        const bReal = b.appScreenshots?.length ? 1 : 0;
        if (aReal !== bReal) return bReal - aReal;
        return a.name.localeCompare(b.name);
      });
    }
    if (guideSort === 'dark') {
      return [...matched].sort((a, b) => (a.theme === b.theme ? a.name.localeCompare(b.name) : a.theme === 'dark' ? -1 : 1));
    }
    if (guideSort === 'light') {
      return [...matched].sort((a, b) => (a.theme === b.theme ? a.name.localeCompare(b.name) : a.theme === 'light' ? -1 : 1));
    }
    return [...matched].sort((a, b) => a.name.localeCompare(b.name));
  }, [manifest, guideCategory, guideTheme, guideSort, q]);

  const counts = manifest?.counts || {};
  const allPatterns = manifest?.patterns || [];
  const activePatternIdx = activePattern ? allPatterns.findIndex((p) => p.slug === activePattern.slug) : -1;
  const prevPattern = activePatternIdx > 0 ? allPatterns[activePatternIdx - 1] : null;
  const nextPattern = activePatternIdx >= 0 && activePatternIdx < allPatterns.length - 1 ? allPatterns[activePatternIdx + 1] : null;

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
          active="mobile"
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tab === 'guides' ? 'Search apps...' : 'Search mobile...'}
            aria-label="Search mobile"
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
          className="relative flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto no-scrollbar pr-0.5"
        >
          {!isMobile && (
            <ActiveCursor apex={cursor.apex} height={cursor.height} visible={cursor.visible} />
          )}

          <div>
            <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
              Sections
            </h4>
            <div className="flex flex-col gap-0.5">
              {SECTION_TABS.map(({ id, label }) => {
                const isActive = tab === id;
                const badge =
                  id === 'patterns' ? counts.patterns : id === 'tokens' ? counts.tokenSets : counts.guides;
                const pointsCursor =
                  isActive &&
                  ((id === 'tokens') ||
                    (id === 'patterns' && patternCategory === 'All') ||
                    (id === 'guides' && guideCategory === 'All'));
                return (
                  <RailItem
                    key={id}
                    label={label}
                    meta={badge}
                    active={isActive}
                    onClick={() => switchTab(id)}
                    innerRef={!isMobile && pointsCursor ? activeRef : undefined}
                  />
                );
              })}
            </div>
          </div>

          {tab === 'patterns' && patternCategories.length > 1 && (
            <div>
              <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
                Categories
              </h4>
              <div className="flex flex-col gap-0.5">
                {patternCategories.map((cat) => {
                  const isActive = patternCategory === cat;
                  return (
                    <RailItem
                      key={cat}
                      compact
                      label={cat}
                      active={isActive}
                      onClick={() => {
                        setPatternCategory(cat);
                        setMobileMenuOpen(false);
                        if (activePattern) navigate('/mobile');
                      }}
                      innerRef={!isMobile && isActive && cat !== 'All' ? activeRef : undefined}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'guides' && manifest?.guideCategories?.length > 0 && (
            <div>
              <h4 className="mb-1.5 pl-[26px] text-[13px] font-semibold normal-case tracking-[-0.01em] text-[var(--text-secondary)]">
                Categories
              </h4>
              <div className="flex flex-col gap-0.5">
                {['All', ...manifest.guideCategories].map((cat) => {
                  const isActive = guideCategory === cat;
                  return (
                    <RailItem
                      key={cat}
                      compact
                      label={cat}
                      active={isActive}
                      onClick={() => {
                        setGuideCategory(cat);
                        setMobileMenuOpen(false);
                        if (activeGuide) navigate('/mobile/guides');
                      }}
                      innerRef={!isMobile && isActive && cat !== 'All' ? activeRef : undefined}
                    />
                  );
                })}
              </div>
            </div>
          )}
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

  const stageHeading =
    tab === 'tokens' ? 'Design Tokens' : tab === 'guides' ? 'DESIGN.md' : 'Mobile Patterns';

  const stageSubtitle =
    tab === 'tokens'
      ? `${counts.tokenSets || 4} W3C DTCG systems with WCAG contrast checks`
      : tab === 'guides'
        ? `${filteredGuides.length} mobile app specs (click a swatch to copy)`
        : `${filteredPatterns.length} interactive twins with native code`;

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

      {/* Recessed gallery stage — exact pixel match with Elements, Icons & Styles */}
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
          {error ? (
            <div className="mx-auto max-w-md py-20 text-center text-[13.5px] text-[var(--text-secondary)]">
              Could not load mobile catalog: {error}
            </div>
          ) : !manifest || loadingDetail ? (
            <div className="flex h-64 items-center justify-center"><LoadingDots /></div>
          ) : activePattern ? (
            <div className="mx-auto w-full max-w-[1280px]">
              <MobilePatternDetail
                key={activePattern.slug}
                pattern={activePattern}
                onBack={() => navigate('/mobile')}
                onPrev={prevPattern ? () => openPattern(prevPattern.slug) : undefined}
                onNext={nextPattern ? () => openPattern(nextPattern.slug) : undefined}
                prevTitle={prevPattern?.title || ''}
                nextTitle={nextPattern?.title || ''}
                positionLabel={activePatternIdx >= 0 ? `${activePatternIdx + 1} / ${allPatterns.length}` : ''}
              />
            </div>
          ) : activeGuide ? (
            <div className="mx-auto w-full max-w-[1280px]">
              <MobileGuideDetail
                key={activeGuide.slug}
                guide={activeGuide}
                dark={dark}
                onBack={() => navigate('/mobile/guides')}
              />
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-5">
              {/* Clean foundry header matching IconsWorkspace */}
              <header className="flex flex-col gap-2.5 sm:gap-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-label="Open mobile menu"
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
                      {stageHeading}
                    </h1>
                    <p className="mt-1 truncate text-[12.5px] text-[var(--text-secondary)] sm:text-[13px]">
                      {stageSubtitle}
                    </p>
                  </div>
                </div>

                {/* Sliding-pill section bar matching IconsWorkspace */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="tablist"
                    aria-label="Mobile sections"
                    className="flex w-fit max-w-full flex-nowrap items-center gap-1 rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur-md"
                  >
                    {SECTION_TABS.map(({ id, label }) => {
                      const active = tab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => switchTab(id)}
                          className={`relative min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-[11px] px-3 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] sm:min-h-0 ${
                            active
                              ? 'font-semibold text-[var(--text-primary)]'
                              : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="flawik-mobile-section-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-[11px] border border-[var(--border)] bg-[var(--sunken)] shadow-[var(--shadow-sm)]"
                            />
                          )}
                          <span className="relative z-10">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {tab === 'guides' && (
                    <div
                      role="group"
                      aria-label="Filter guide theme"
                      className="flex w-fit items-center gap-1 rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/90 p-1 backdrop-blur-md"
                    >
                      {[{ id: 'all', label: 'All' }, { id: 'light', label: 'Light' }, { id: 'dark', label: 'Dark' }].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setGuideTheme(opt.id)}
                          aria-pressed={guideTheme === opt.id}
                          className={`cursor-pointer rounded-[11px] px-2.5 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                            guideTheme === opt.id
                              ? 'border border-[var(--border)] bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </header>

              {tab === 'patterns' ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredPatterns.map((p) => (
                    <PatternCard
                      key={p.slug}
                      pattern={p}
                      platform={previewPlatform}
                      dark={dark}
                      onOpen={openPattern}
                    />
                  ))}
                  {filteredPatterns.length === 0 && (
                    <p className="col-span-full py-20 text-center text-[14px] text-[var(--text-subtle)]">
                      No matching patterns.
                    </p>
                  )}
                </div>
              ) : tab === 'tokens' ? (
                <MobileTokenExplorer tokenSets={manifest.tokens || []} dark={dark} />
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredGuides.slice(0, guideVisible).map((g, i) => (
                      <GuideCard
                        key={g.slug}
                        guide={g}
                        dark={dark}
                        priority={i < 6}
                        onOpen={openGuide}
                      />
                    ))}
                  </div>
                  {filteredGuides.length === 0 && (
                    <p className="py-20 text-center text-[14px] text-[var(--text-subtle)]">
                      No matching apps.
                    </p>
                  )}
                  {guideVisible < filteredGuides.length && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setGuideVisible((v) => v + 36)}
                        className="min-h-[42px] cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
                      >
                        Load more ({filteredGuides.length - guideVisible})
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Floating liquid-glass bottom dock matching IconsWorkspace & StylesWorkspace */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex justify-center px-3 sm:bottom-4 sm:px-4">
          <div
            role="toolbar"
            aria-label="Mobile workspace controls"
            className="pointer-events-auto flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/92 px-3 py-1.5 text-[12px] text-[var(--text-secondary)] backdrop-blur-md shadow-[var(--shadow-lg)]"
          >
            {tab === 'patterns' && !activePattern && (
              <>
                <div className="flex items-center gap-0.5" role="group" aria-label="Device platform">
                  {[{ id: 'ios', label: 'iOS' }, { id: 'android', label: 'Android' }].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPreviewPlatform(p.id)}
                      aria-pressed={previewPlatform === p.id}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                        previewPlatform === p.id
                          ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <span className="h-4 w-px shrink-0 bg-[var(--border)]" aria-hidden="true" />
              </>
            )}

            {tab === 'guides' && !activeGuide && (
              <>
                <div className="relative flex items-center">
                  <label className="sr-only" htmlFor="flw-mobile-guide-sort">Sort guides</label>
                  <select
                    id="flw-mobile-guide-sort"
                    value={guideSort}
                    onChange={(e) => setGuideSort(e.target.value)}
                    className="h-7 cursor-pointer appearance-none rounded-full bg-transparent pl-2 pr-6 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                  >
                    {GUIDE_SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
                </div>
                <span className="h-4 w-px shrink-0 bg-[var(--border)]" aria-hidden="true" />
              </>
            )}

            <button
              type="button"
              onClick={() => setMcpOpen(true)}
              title="Connect MCP server"
              aria-label="Connect MCP server"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)]"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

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

      {/* Connect MCP Server modal */}
      {mcpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Connect Flawik MCP server"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onClick={() => setMcpOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-xl)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-semibold tracking-tight text-[var(--text-primary)]">
                  Flawik MCP
                </h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                  Query patterns, tokens, and 200 mobile DESIGN.md specs from your agent.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMcpOpen(false)}
                aria-label="Close MCP dialog"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 py-2 text-[11.5px] text-[var(--text-subtle)]">
                <span className="font-semibold text-[var(--text-primary)]">Claude Code</span>
                <button
                  type="button"
                  onClick={copyMcp}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                >
                  {mcpCopied ? <Check className="h-3 w-3 text-[var(--component-accent)]" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
                  {mcpCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[12px] text-[var(--text-primary)]">
                <code>{MCP_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
