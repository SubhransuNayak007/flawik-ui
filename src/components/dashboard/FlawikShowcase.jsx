// perf: lazy-loaded component streaming with Suspense, zero-CLS per-component skeletons, isolated ErrorBoundary
import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plane,
  Copy,
  Check,
  Code2,
  Maximize2,
  Minimize2,
  X,
  Search,
  RotateCw,
  Download,
  Droplet,
  Sun,
  Moon,
  Menu,
  Home,
  FileText,
  Heart,
  Github,
  Info,
  Pointer,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { categories, findComponentBySlug } from '../docsRegistry';
import { getCachedBloodManifest, loadBloodManifest, loadBloodSource } from '../blood/bloodCache';
import SidebarNav from './SidebarNav';
import QuickJumpModal from './QuickJumpModal';
import WorkspaceSwitch from '../WorkspaceSwitch';
import { FlawikMark } from '../brand/FlawikMark';
import CommunityElementPreview from './CommunityElementPreview';
import {
  buildCommunityPrompt,
  getCachedElementsManifest,
  getCachedElementsShard,
  getCategoryForCommunitySlug,
  isCommunitySlug,
  loadCommunityElementBySlug,
  loadElementsManifest,
  loadElementsShard,
} from './elementsCache';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../../lib/siteTheme';
import ErrorBoundary from '../ui/ErrorBoundary';
import LoadingDots from '../ui/LoadingDots';
import ReadingProgressPill from '../ui/ReadingProgressPill';
import { getComponentDoc } from '../componentDocs';
import { applyMeta, componentMeta, docsMeta, galleryMeta, missingMeta } from '../../lib/pageMeta';
import {
  GlowTextChipSkeleton,
  FolderCardSkeleton,
  CardSkeleton
} from '../ui/Skeleton';

// Each is one view of this shell, and most visits open only one of them.
const ComponentGallery = lazy(() => import('./ComponentGallery'));
const CodeBlock = lazy(() => import('../ui/CodeBlock'));
const DocumentationContent = lazy(() => import('../ui/DocumentationContent'));

// Raw source files served statically from /source-data/ (emitted by scripts/vite-sources.mjs)
// instead of import.meta.glob('?raw'), removing ~1,050 duplicate chunks from dist/assets/.
let sourceManifestPromise = null;
let sourceJsSet = null;
let sourceCssSet = null;
const sourceTextCache = new Map();

function loadSourceManifest() {
  if (sourceJsSet && sourceCssSet) return Promise.resolve({ js: sourceJsSet, css: sourceCssSet });
  if (sourceManifestPromise) return sourceManifestPromise;
  sourceManifestPromise = fetch('/source-data/manifest.json')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const files = Array.isArray(data?.files) ? data.files : [];
      sourceJsSet = new Set();
      sourceCssSet = new Set();
      for (const rel of files) {
        const key = rel.startsWith('liquid-glass/') ? `../${rel}` : `../ui/${rel}`;
        if (rel.endsWith('.css')) sourceCssSet.add(key);
        else sourceJsSet.add(key);
      }
      return { js: sourceJsSet, css: sourceCssSet };
    })
    .catch((err) => {
      sourceManifestPromise = null;
      throw err;
    });
  return sourceManifestPromise;
}

function fetchRawSource(key) {
  if (sourceTextCache.has(key)) return Promise.resolve(sourceTextCache.get(key));
  const rel = key.startsWith('../liquid-glass/')
    ? key.replace(/^\.\.\//, '')
    : key.replace(/^\.\.\/ui\//, '');
  return fetch(`/source-data/files/${rel}.txt`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    })
    .then((txt) => {
      if (sourceTextCache.size > 40) {
        const oldest = sourceTextCache.keys().next().value;
        sourceTextCache.delete(oldest);
      }
      sourceTextCache.set(key, txt);
      return txt;
    });
}

function resolveRelativeKey(currentPath, spec) {
  const dirParts = currentPath.slice(0, currentPath.lastIndexOf('/')).split('/');
  const relParts = spec.split('/');
  for (const seg of relParts) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      if (dirParts.length > 1) dirParts.pop();
    } else {
      dirParts.push(seg);
    }
  }
  return dirParts.join('/');
}

// Robust resolver for /source-data/ keys in Vite dev and production build
function resolveRawPath(entry, slug, jsSet) {
  const allKeys = jsSet ? [...jsSet] : [];
  if (!allKeys.length) return null;

  // 1. Explicit fileName from docsRegistry entry (e.g. 'TrafficGlobeShowcase')
  if (entry?.fileName) {
    const fn = entry.fileName.replace(/\.(jsx|tsx|js|ts)$/, '');
    const directMatch = allKeys.find((k) =>
      k.endsWith(`/${fn}.jsx`) || k.endsWith(`/${fn}.tsx`) || k.endsWith(`/${fn}.js`) || k.endsWith(`/${fn}.ts`)
    );
    if (directMatch) return directMatch;
  }

  // 2. Try parsing importFn if function
  if (typeof entry?.importFn === 'function') {
    const str = entry.importFn.toString();
    const match = str.match(/['"]([^'"]*(?:ui\/|\/ui\/)[^'"]+)['"]/);
    if (match) {
      const clean = match[1].split('?')[0].replace(/\.(jsx|tsx|js|ts)$/, '');
      const base = clean.slice(clean.lastIndexOf('/') + 1);
      const matchKey = allKeys.find((k) =>
        k.endsWith(`/${base}.jsx`) || k.endsWith(`/${base}.tsx`) || k.endsWith(`/${base}.js`) || k.endsWith(`/${base}.ts`)
      );
      if (matchKey) return matchKey;
    }
  }

  // 3. Match by normalized slug (e.g. "traffic-globe" -> "trafficglobe")
  const targetSlug = (slug || entry?.slug || '').replace(/[^a-z0-9]/gi, '').toLowerCase();
  const targetTitle = (entry?.title || '').replace(/[^a-z0-9]/gi, '').toLowerCase();

  // Special cases for folder components
  if (targetSlug && (targetSlug.includes('folder') || targetTitle.includes('folder'))) {
    const folderMatch = allKeys.find((k) => k.includes('FrostedFolderCardShowcase') || k.includes('FrostedFolderCard'));
    if (folderMatch) return folderMatch;
  }

  if (targetSlug) {
    for (const k of allKeys) {
      const baseName = k.slice(k.lastIndexOf('/') + 1).replace(/\.(jsx|tsx|js|ts)$/, '');
      const normBase = baseName.replace(/[^a-z0-9]/gi, '').toLowerCase();
      const normWithoutShowcase = normBase.replace('showcase', '').replace('background', '');

      if (
        normBase === targetSlug ||
        normBase === `${targetSlug}showcase` ||
        normBase === `${targetSlug}backgroundshowcase` ||
        normWithoutShowcase === targetSlug ||
        (targetTitle && (normBase === targetTitle || normBase === `${targetTitle}showcase` || normWithoutShowcase === targetTitle))
      ) {
        return k;
      }
    }

    // Substring fallback
    for (const k of allKeys) {
      const baseName = k.slice(k.lastIndexOf('/') + 1).replace(/\.(jsx|tsx|js|ts)$/, '');
      const normBase = baseName.replace(/[^a-z0-9]/gi, '').toLowerCase();
      if (normBase.includes(targetSlug) || (targetSlug.length > 4 && targetSlug.includes(normBase.replace('showcase', '')))) {
        return k;
      }
    }
  }

  return null;
}

// Any additional local component file the showcase itself imports (e.g. a
// Showcase wraps a separate `./RealComponent` or `../liquid-glass/...`), so
// the code view isn't just the thin showcase wrapper.
function extractLocalImportPaths(source, currentPath) {
  if (!source || typeof source !== 'string') return [];
  const matches = [...source.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)];
  /* GraphKitFrame and StatusDemoFrame are docs-only staging around the real
     component - the registry never installs them - so keep them out of the
     code view, or the first thing a reader copies is scaffolding. */
  const ignoreList = ['Source', 'Prompt', 'Skeleton', 'ErrorBoundary', 'GraphKitFrame', 'StatusDemoFrame'];
  return matches
    .map((m) => m[1].split('?')[0])
    .filter((p) => !ignoreList.some((ign) => p.includes(ign)))
    .map((p) => resolveRelativeKey(currentPath, p));
}

// Extract *Source file imports from a showcase file's raw text
function extractSourceImportPaths(source, currentPath) {
  if (!source || typeof source !== 'string') return [];
  const dir = currentPath.slice(0, currentPath.lastIndexOf('/'));
  const matches = [...source.matchAll(/from\s+['"](\.\/[^'"]+Source[^'"]*)['"]/g)];
  return matches
    .map((m) => m[1])
    .map((p) => `${dir}/${p.replace(/^\.\//, '')}`);
}

// Source files export string constants as: export const fooCode = `...`;
function parseSourceExports(rawText) {
  const result = { code: '', usage: '' };
  if (!rawText || typeof rawText !== 'string') return result;
  for (const [, name, value] of rawText.matchAll(/export\s+const\s+(\w+(?:Code|Usage))\s*=\s*`([\s\S]*?)`;/g)) {
    result[name.endsWith('Code') ? 'code' : 'usage'] = value;
  }
  return result;
}

function extractDependencies(sources) {
  const deps = new Set();
  for (const src of sources) {
    if (!src || typeof src !== 'string') continue;
    const matches = [...src.matchAll(/(?:^|\n)\s*import[^'"]*from\s+['"]([^'".][^'"]*)['"]/g)];
    for (const m of matches) {
      const pkg = m[1];
      if (pkg === 'react' || pkg === 'react-dom') continue;
      // keep scoped/package root only, e.g. "lucide-react/foo" -> "lucide-react"
      const root = pkg.startsWith('@') ? pkg.split('/').slice(0, 2).join('/') : pkg.split('/')[0];
      deps.add(root);
    }
  }
  return [...deps];
}

// Single icon in the right-side vertical liquid-glass dock: macOS-style magnify on hover + tooltip
function DockIcon({ children, label, onClick, theme, accent = false, active = false }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative flex items-center justify-center">
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 6, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 6, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 sm:bottom-auto sm:left-auto sm:translate-x-0 sm:right-full sm:mr-3 px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap pointer-events-none z-50 backdrop-blur-md ${
              theme === 'light'
                ? 'bg-white/95 text-neutral-900 border border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.08)]'
                : 'bg-[#1B1B1B]/95 text-white border border-white/12 shadow-[0_4px_16px_rgba(0,0,0,0.45)]'
            }`}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
        title={label}
        aria-label={label}
        className={`relative shrink-0 flex items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
          accent
            ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_4px_14px_rgba(0,0,0,0.25)]'
            : active
            ? (theme === 'light' ? 'bg-black/10 text-black' : 'bg-white/20 text-white')
            : (theme === 'light'
                ? 'bg-white/50 text-neutral-700 hover:bg-white/80 hover:text-black'
                : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white')
        }`}
      >
        {children}
      </motion.button>
    </div>
  );
}

const EMPTY_SOURCE = Object.freeze({
  code: '', css: '', usage: '', dependencies: [], fileName: '', loading: false,
});

function NotFound() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 text-center">
      <h1 className="g-gal-name text-[22px] font-semibold text-[var(--text-primary)]">This cat wandered off</h1>
      <p className="max-w-[36ch] text-[14px] text-[var(--text-secondary)]">There is no component at this address.</p>
      <Link
        to="/components"
        className="mt-3 rounded-full bg-[var(--component-accent-fill)] px-5 py-2.5 text-[14px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        See all components
      </Link>
    </div>
  );
}

export default function FlawikShowcase({ missing = false, mode = 'react' }) {
  const isBloodMode = mode === 'blood';
  const basePath = isBloodMode ? '/blood' : '/components';
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isCommunityView = !missing && !isBloodMode && isCommunitySlug(slug);

  const [elementsManifest, setElementsManifest] = useState(() => getCachedElementsManifest());
  const [communityState, setCommunityState] = useState({ slug: '', element: null, loading: false });

  useEffect(() => {
    if (elementsManifest) return undefined;
    let alive = true;
    loadElementsManifest()
      .then((d) => alive && setElementsManifest(d))
      .catch(() => {});
    return () => { alive = false; };
  }, [elementsManifest]);

  useEffect(() => {
    if (!isCommunityView || !slug) return undefined;
    let alive = true;
    loadCommunityElementBySlug(slug)
      .then((el) => {
        if (alive) setCommunityState({ slug, element: el, loading: false });
      })
      .catch(() => {
        if (alive) setCommunityState({ slug, element: null, loading: false });
      });
    return () => { alive = false; };
  }, [isCommunityView, slug]);

  const communityElement = isCommunityView && communityState.slug === slug ? communityState.element : null;
  const communityLoading = isCommunityView && communityState.slug !== slug;
  const activeCommunityCat = !slug
    ? searchParams.get('set')
    : isCommunityView
      ? communityElement?.category || getCategoryForCommunitySlug(slug, elementsManifest)
      : null;

  // Derived from the route, not mirrored in state: every selection navigates,
  // so the URL is the single source of truth for which component is shown.
  const activeSlug = missing ? 'not-found' : slug || (isBloodMode ? 'liquid-glass-card' : 'soft-aurora');
  const [theme, setTheme] = useState(() => getSiteTheme());
  const [copiedCode, setCopiedCode] = useState(false);
  const [codeDrawerOpen, setCodeDrawerOpen] = useState(false);
  const [descDrawerOpen, setDescDrawerOpen] = useState(false);
  const [loadedSource, setLoadedSource] = useState(EMPTY_SOURCE);
  const loadedFor = useRef(null);
  const [codeTab, setCodeTab] = useState('component'); // 'component' | 'css' | 'usage' | 'deps'
  const [codeTabSlug, setCodeTabSlug] = useState(slug || 'soft-aurora');
  const [windowWidth, setWindowWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1200));

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDesktop = windowWidth >= 1024;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });
  const [query, setQuery] = useState('');

  // Derived: is any side panel open? Used to scale down the canvas component.
  // Only a component has code and a description. On the gallery, the docs and
  // the not-found page an open drawer steps aside, and returns with the next one.
  const hasPanels = !missing && slug !== 'documentation' && Boolean((isBloodMode && activeSlug && findComponentBySlug(activeSlug)) || (slug && (findComponentBySlug(slug) || isCommunityView)));
  const panelOpen = hasPanels && (codeDrawerOpen || descDrawerOpen);

  // Close overlays on Escape without collapsing the persistent desktop sidebar.
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (codeDrawerOpen || descDrawerOpen) {
        setCodeDrawerOpen(false);
        setDescDrawerOpen(false);
      } else if (windowWidth < 768 && !sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [codeDrawerOpen, descDrawerOpen, windowWidth, sidebarCollapsed]);

  useEffect(() => {
    setSiteTheme(theme);
  }, [theme]);

  // Stay in sync when some other control (e.g. a Toggle showcase demo) changes the theme
  useEffect(() => {
    const handleExternalChange = (e) => setTheme(e.detail.theme);
    window.addEventListener(SITE_THEME_EVENT, handleExternalChange);
    return () => window.removeEventListener(SITE_THEME_EVENT, handleExternalChange);
  }, []);

  const reactComponentCount = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.components.length, 0),
    []
  );

  const totalComponentCount = useMemo(
    () => reactComponentCount + (elementsManifest?.totalElements || 0),
    [reactComponentCount, elementsManifest]
  );

  /* The sidebar is the documentation page's rail now, at the owner's
     instruction: the same grouped list, the same search, in this shell.
     The flower flightpath it replaces - a curved SVG path with a bloom
     gliding along it - and the geometry that placed every node went
     with it. The groups arrive already filtered, as that rail expects. */
  const groups = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return categories
      .map((cat) => ({
        id: cat.id,
        name: cat.name,
        components: trimmed
          ? cat.components.filter((c) => c.title.toLowerCase().includes(trimmed) || c.slug.includes(trimmed))
          : cat.components,
      }))
      .filter((cat) => cat.components.length > 0);
  }, [query]);

  const handleSelectComponent = (next) => {
    navigate(next ? `${basePath}/${next}` : basePath);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarCollapsed(true);
    }
  };

  const handleSelectCommunityCategory = (catId) => {
    navigate(catId ? `/components?set=${catId}` : '/components');
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setSidebarCollapsed(true);
    }
  };

  const handleOpenInstall = () => {
    setDescDrawerOpen(false);
    setCodeDrawerOpen((prev) => !prev || codeTab !== 'install');
    setCodeTab('install');
    if (!isDesktop) {
      setSidebarCollapsed(true);
    }
  };

  const handleToggleCode = () => {
    setDescDrawerOpen(false);
    // From the install tab this button moves to the code, rather than closing.
    setCodeDrawerOpen((prev) => !prev || codeTab === 'install');
    setCodeTab('component');
    if (!isDesktop) {
      setSidebarCollapsed(true);
    }
  };

  const handleToggleDescription = () => {
    setCodeDrawerOpen(false);
    setDescDrawerOpen((prev) => !prev);
    if (!isDesktop) {
      setSidebarCollapsed(true);
    }
  };

  // "documentation" is a pseudo-slug: it renders the docs prose in the canvas
  // instead of a live component, using the same shell/sidebar/dock as everything else.
  const isDocsView = activeSlug === 'documentation';
  const communitySource = useMemo(() => {
    if (!communityElement) return { ...EMPTY_SOURCE, loading: communityLoading };
    return {
      code: communityElement.html,
      css: communityElement.css,
      usage: `<!-- ${communityElement.title} (${communityElement.source} by ${communityElement.author}, ${communityElement.license}) -->\n${communityElement.html}\n\n<style>\n${communityElement.css}\n</style>`,
      dependencies: [],
      fileName: `${communityElement.slug}.html`,
      loading: false,
    };
  }, [communityElement, communityLoading]);
  const [bloodSource, setBloodSource] = useState({ slug: '', code: '', loading: false, bloodPath: '', tier: 1 });

  useEffect(() => {
    if (!isBloodMode || !activeSlug) return undefined;
    let alive = true;
    setBloodSource((prev) => (prev.slug === activeSlug && prev.code ? prev : { slug: activeSlug, code: '', loading: true, bloodPath: '', tier: 1 }));
    loadBloodManifest()
      .then(async (manifest) => {
        const entry = manifest?.items?.find((it) => it.slug === activeSlug);
        if (!entry) {
          if (alive) {
            setBloodSource({
              slug: activeSlug,
              code: `// Blood module not yet generated for "${activeSlug}".`,
              loading: false,
              bloodPath: `blood-ui/components/${activeSlug}.blood`,
              tier: 1,
            });
          }
          return;
        }
        const code = await loadBloodSource(entry.category, entry.slug);
        if (alive) {
          setBloodSource({
            slug: activeSlug,
            code,
            loading: false,
            bloodPath: entry.bloodPath,
            tier: entry.tier,
          });
        }
      })
      .catch(() => {
        if (alive) {
          setBloodSource({
            slug: activeSlug,
            code: '// Could not load Blood source file.',
            loading: false,
            bloodPath: `blood-ui/components/${activeSlug}.blood`,
            tier: 1,
          });
        }
      });
    return () => { alive = false; };
  }, [isBloodMode, activeSlug]);

  const bloodSourceInfo = useMemo(() => {
    const modIdent = activeSlug.replace(/[^a-zA-Z0-9]+/g, '_');
    const cached = getCachedBloodManifest()?.items?.find((it) => it.slug === activeSlug);
    const tier = cached?.tier || bloodSource.tier || 1;
    const bloodPath = cached?.bloodPath || bloodSource.bloodPath || `blood-ui/components/${activeSlug}.blood`;
    return {
      code: bloodSource.slug === activeSlug ? bloodSource.code : '',
      css: '',
      usage: `// Run with Blood v0.0.30 (pkg/ui + ui.web)\nblood pkg add ui --allow-ffi --allow-callback blood_ui_live_relayout_cb\nblood check ${bloodPath}\nblood test ${bloodPath}\nblood build --target wasm32-unknown ${bloodPath}`,
      dependencies: ['ui', 'ui.web', `tier-${tier}`],
      fileName: `${activeSlug}.blood`,
      loading: bloodSource.slug !== activeSlug || bloodSource.loading,
      prompt: `Build the "${modIdent}" UI component in Blood v0.0.30 using pkg/ui Elm architecture (State + Msg + draw + on).`,
    };
  }, [activeSlug, bloodSource]);

  const sourceInfo = isDocsView ? EMPTY_SOURCE : isBloodMode ? bloodSourceInfo : isCommunityView ? communitySource : loadedSource;

  // Reset the code drawer's tab when the component changes. Adjusting state
  // during render (React's documented pattern) rather than in an effect, so
  // the drawer never paints one frame on the previous component's tab.
  if (codeTabSlug !== activeSlug) {
    setCodeTabSlug(activeSlug);
    setCodeTab('component');
  }

  /* The docs pane scrolls, not the document, so the reading pill is told
     what to measure. */
  const docsScroller = useRef(null);

  /* /components with nothing after it is the archive: every component
     running at once in a grid, rather than whichever one happens to be
     first in the registry. Picking one from the sidebar or a tile sets
     a slug and the canvas takes over again. */
  const isGalleryView = !slug && !missing && !isBloodMode;

  // Find active component for canvas
  const currentFound = useMemo(() => {
    if (isDocsView) {
      return { entry: { title: 'Documentation', Component: null } };
    }
    if (isCommunityView) {
      return {
        entry: {
          slug: activeSlug,
          title: communityElement?.title || 'Loading element…',
          Component: null,
        },
      };
    }
    return findComponentBySlug(activeSlug) || { entry: { title: 'Not found', Component: NotFound } };
  }, [activeSlug, isDocsView, isCommunityView, communityElement]);

  // Structured documentation (description, interaction, props) for the active
  // component, if it's been written yet - null falls back to the older
  // auto-generated prompt text in the Description drawer.
  const activeDoc = useMemo(() => {
    if (isCommunityView && communityElement) {
      return {
        hint: communityElement.hint || null,
        description: `Pure HTML & CSS ${communityElement.categoryLabel.toLowerCase()} element (${communityElement.license}). Zero JavaScript required — runs natively with CSS hover, focus, checked states, and keyframes. Credits: ${communityElement.source} by ${communityElement.author}.`,
        interaction: communityElement.hint
          ? `${communityElement.hint} directly on the stage. Source repository: ${communityElement.repoUrl}`
          : `Live animated CSS preview on the stage. Source repository: ${communityElement.repoUrl}`,
        props: [],
      };
    }
    return getComponentDoc(activeSlug);
  }, [activeSlug, isCommunityView, communityElement]);
  // "Hover" is no help to a finger, so a touch screen gets its own wording.
  // An empty hintTouch means there is nothing to do by touch: show nothing.
  const [isTouch] = useState(() => window.matchMedia?.('(hover: none)').matches ?? false);
  const hint = isDocsView ? null : (isTouch ? activeDoc?.hintTouch : null) ?? activeDoc?.hint ?? null;

  // Load real source (+ any CSS + dependency list) for active component.
  useEffect(() => {
    // The documentation view has no component source to load; sourceInfo is
    // derived as EMPTY_SOURCE for it, so there is nothing to reset here.
    // Nor is the source fetched before a drawer asks for it.
    if (isDocsView || isCommunityView || isBloodMode || !panelOpen || loadedFor.current === activeSlug) return;
    const entry = currentFound?.entry;
    let cancelled = false;
    setLoadedSource((prev) => ({ ...prev, loading: true }));

    (async () => {
      try {
        const { js: jsSet, css: cssSet } = await loadSourceManifest();
        if (cancelled) return;
        const mainPath = resolveRawPath(entry, activeSlug, jsSet);
        if (!mainPath) {
          const title = entry?.title || 'Component';
          const componentName = title.replace(/\s+/g, '');
          setLoadedSource({
            code: `// Source for ${title}\n// Please see documentation for full props and configuration.`,
            css: '',
            usage:
              `import ${componentName} from './${componentName}';\n\nexport default function Example() {\n  return (\n    <div className="w-full h-full flex items-center justify-center p-8">\n      <${componentName} />\n    </div>\n  );\n}`,
            dependencies: [],
            loading: false,
          });
          return;
        }

        const mainSource = await fetchRawSource(mainPath);
        const localPaths = extractLocalImportPaths(mainSource, mainPath);
        const sourcePaths = extractSourceImportPaths(mainSource, mainPath);

        // 1. Load the actual reusable component files (not the Showcase wrapper)
        const localSources = [];
        const localFiles = [];
        const seenFiles = new Set([mainPath]);
        const resolveCandidate = (rawRel) =>
          [
            `${rawRel}.jsx`,
            `${rawRel}.tsx`,
            `${rawRel}.js`,
            `${rawRel}.ts`,
            `${rawRel}/index.tsx`,
            `${rawRel}/index.ts`,
            `${rawRel}/index.jsx`,
            `${rawRel}/index.js`,
            rawRel,
          ].find((p) => jsSet.has(p));

        for (const rawRel of localPaths) {
          const match = resolveCandidate(rawRel);
          if (match && !seenFiles.has(match)) {
            seenFiles.add(match);
            const txt = await fetchRawSource(match);
            // When a showcase wraps a thin liquid-glass demo, also pull in its primary implementation file(s).
            if (match.includes('/liquid-glass/demos/')) {
              const nestedPaths = extractLocalImportPaths(txt, match);
              let loadedNested = false;
              for (const nRel of nestedPaths) {
                const nMatch = resolveCandidate(nRel);
                if (nMatch && !seenFiles.has(nMatch) && !nMatch.endsWith('/liquid-glass/index.ts')) {
                  seenFiles.add(nMatch);
                  localSources.push(await fetchRawSource(nMatch));
                  localFiles.push(nMatch);
                  loadedNested = true;
                }
              }
              if (!loadedNested) {
                localSources.push(txt);
                localFiles.push(match);
              }
            } else {
              localSources.push(txt);
              localFiles.push(match);
            }
          }
        }

        // 2. Load *Source files and parse their *Code/*Usage exports
        let sourceCode = '';
        let sourceUsage = '';
        for (const rawRel of sourcePaths) {
          const candidates = [`${rawRel}.ts`, `${rawRel}.js`, `${rawRel}.tsx`, `${rawRel}.jsx`, rawRel];
          const match = candidates.find((p) => jsSet.has(p));
          if (match) {
            const rawSourceText = await fetchRawSource(match);
            const parsed = parseSourceExports(rawSourceText);
            if (parsed.code) sourceCode = parsed.code;
            if (parsed.usage) sourceUsage = parsed.usage;
          }
        }

        // 3. Load CSS files from both the showcase and component paths
        const cssCandidates = [mainPath, ...localFiles].map((p) => p.replace(/\.(jsx|tsx|js|ts)$/, '.css'));
        let cssText = '';
        for (const cssPath of cssCandidates) {
          if (cssSet.has(cssPath)) {
            cssText += await fetchRawSource(cssPath);
          }
        }

        // 4. Determine the best code to show:
        let finalCode = '';
        const allRawSources = [mainSource, ...localSources];
        const isRealComponent = sourceCode && /(?:export\s+(?:default\s+)?)?(?:function|class|const\s+\w+\s*=\s*(?:\(|React))/.test(sourceCode);

        if (sourceCode && isRealComponent) {
          // Clean embedded component code
          finalCode = sourceCode;
        } else if (localSources.length > 0) {
          // Show the actual component files
          finalCode = localSources.join('\n\n// ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ── ──\n\n');
          if (sourceCode && !isRealComponent && !sourceUsage) {
            sourceUsage = sourceCode;
          }
        } else {
          // Self-contained showcase
          finalCode = mainSource;
        }

        // 5. The hand-written snippet wins: the generated fallback below
        //    derives its import from the gallery title, which does not match
        //    the installed filename wherever the two differ (the charts all
        //    live in GraphKit.tsx, Health Stack in HealthStackV2.tsx, the
        //    Effort pair in ThinkingEffort.tsx, the backgrounds under
        //    ui/backgrounds/), so that code would not run if copied.
        const { getComponentUsage } = await import('../componentUsage');
        const authoredUsage = getComponentUsage(activeSlug);
        const title = entry?.title || 'Component';
        const componentName = title.replace(/\s+/g, '');
        if (authoredUsage) {
          sourceUsage = authoredUsage;
        } else if (!sourceUsage) {
          sourceUsage = `import ${componentName} from './${componentName}';\n\nexport default function Example() {\n  return (\n    <div className="w-full h-full flex items-center justify-center p-8">\n      <${componentName} />\n    </div>\n  );\n}`;
        }

        /* No guessed dependencies: plenty of these components are plain
           React and canvas, and listing lucide-react/framer-motion for them
           told readers to install packages the component never imports. An
           empty list renders as "none", which is the truth. */
        const deps = extractDependencies(allRawSources);

        if (!cancelled) {
          loadedFor.current = activeSlug;
          setLoadedSource({
            code: finalCode,
            css: cssText,
            usage: sourceUsage,
            dependencies: deps,
            // The file the shown code really came from, so the drawer's label
            // is not a filename guessed from the gallery title.
            fileName: (localFiles.length ? localFiles[0] : mainPath).split('/').pop(),
            loading: false,
          });
        }
      } catch (err) {
        console.error('Failed to load source for component:', err);
        if (!cancelled) {
          setLoadedSource((prev) => ({ ...prev, loading: false }));
        }
      }
    })();

    return () => { cancelled = true; };
  }, [activeSlug, currentFound, isDocsView, isCommunityView, isBloodMode, panelOpen]);

  // A brief that has an AI build this component from nothing. The construction
  // notes for all fifty are a large file, so they load when a drawer opens.
  const [buildPrompt, setBuildPrompt] = useState(null);
  const [copiedPromptBar, setCopiedPromptBar] = useState(false);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const [recentSlugs, setRecentSlugs] = useState(() => {
    try {
      const raw = localStorage.getItem('flawik_recent_components');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
    } catch {
      return [];
    }
  });
  const [communityShardItems, setCommunityShardItems] = useState([]);

  // Record recently viewed React components for SidebarNav & QuickJump.
  useEffect(() => {
    if (isGalleryView || isDocsView || isCommunityView || isBloodMode || !activeSlug) return;
    if (!currentFound?.entry?.slug) return;
    setRecentSlugs((prev) => {
      const next = [activeSlug, ...prev.filter((s) => s !== activeSlug)].slice(0, 6);
      try {
        localStorage.setItem('flawik_recent_components', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, [activeSlug, isGalleryView, isDocsView, isCommunityView, isBloodMode, currentFound]);

  useEffect(() => {
    if (!isCommunityView || !activeCommunityCat) {
      setCommunityShardItems([]);
      return undefined;
    }
    const cached = getCachedElementsShard(activeCommunityCat);
    if (cached) {
      setCommunityShardItems(cached);
      return undefined;
    }
    let alive = true;
    loadElementsShard(activeCommunityCat)
      .then((items) => {
        if (alive && Array.isArray(items)) setCommunityShardItems(items);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [isCommunityView, activeCommunityCat]);

  const neighborNav = useMemo(() => {
    if (isGalleryView || isDocsView || missing) {
      return { prev: null, next: null, index: -1, total: 0 };
    }
    if (isCommunityView) {
      if (!communityShardItems.length) return { prev: null, next: null, index: -1, total: 0 };
      const idx = communityShardItems.findIndex((it) => it.slug === activeSlug);
      if (idx === -1) return { prev: null, next: null, index: -1, total: communityShardItems.length };
      return {
        prev: idx > 0 ? { slug: communityShardItems[idx - 1].slug, title: communityShardItems[idx - 1].title } : null,
        next: idx < communityShardItems.length - 1 ? { slug: communityShardItems[idx + 1].slug, title: communityShardItems[idx + 1].title } : null,
        index: idx + 1,
        total: communityShardItems.length,
      };
    }
    const cat = currentFound?.category;
    const list = cat?.components || [];
    if (!list.length) return { prev: null, next: null, index: -1, total: 0 };
    const idx = list.findIndex((c) => c.slug === activeSlug);
    if (idx === -1) return { prev: null, next: null, index: -1, total: list.length };
    return {
      prev: idx > 0 ? { slug: list[idx - 1].slug, title: list[idx - 1].title } : null,
      next: idx < list.length - 1 ? { slug: list[idx + 1].slug, title: list[idx + 1].title } : null,
      index: idx + 1,
      total: list.length,
    };
  }, [isGalleryView, isDocsView, missing, isCommunityView, communityShardItems, currentFound, activeSlug]);

  // Scoped keyboard shortcuts: ⌘K / Ctrl+K quick jump, [ / ] prev/next, C toggle code.
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickJumpOpen((prev) => !prev);
        return;
      }
      if (quickJumpOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
      if (hasPanels) {
        if (e.key === '[' && neighborNav.prev) {
          e.preventDefault();
          handleSelectComponent(neighborNav.prev.slug);
        } else if (e.key === ']' && neighborNav.next) {
          e.preventDefault();
          handleSelectComponent(neighborNav.next.slug);
        } else if (e.key.toLowerCase() === 'c') {
          e.preventDefault();
          handleToggleCode();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    if (!panelOpen || buildPrompt || isCommunityView) return undefined;
    let cancelled = false;
    import('../componentPrompts').then((m) => {
      if (!cancelled) setBuildPrompt(() => m.buildComponentPrompt);
    });
    return () => { cancelled = true; };
  }, [panelOpen, buildPrompt, isCommunityView]);
  const prompt = isCommunityView
    ? buildCommunityPrompt(communityElement)
    : buildPrompt?.({ slug: activeSlug, title: currentFound?.entry?.title, doc: activeDoc }) || '';

  const copyTextToClipboard = async (text) => {
    if (!text) return false;
    let ok = false;
    try {
      await navigator.clipboard?.writeText(text);
      ok = Boolean(navigator.clipboard?.writeText);
    } catch {
      ok = false;
    }
    if (!ok) {
      const field = document.createElement('textarea');
      field.value = text;
      field.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        field.remove();
      }
    }
    return ok;
  };

  const handleCopyPrompt = async () => {
    let text = prompt;
    if (!text && !isCommunityView && !isBloodMode) {
      try {
        const m = await import('../componentPrompts');
        setBuildPrompt(() => m.buildComponentPrompt);
        text = m.buildComponentPrompt({ slug: activeSlug, title: currentFound?.entry?.title, doc: activeDoc });
      } catch {
        text = '';
      }
    } else if (!text && isBloodMode) {
      text = bloodSourceInfo.prompt || '';
    }
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopiedPromptBar(true);
    setTimeout(() => setCopiedPromptBar(false), 1800);
  };

  useEffect(() => {
    const entry = currentFound.entry;
    if (isGalleryView) {
      const catLabel = activeCommunityCat
        ? elementsManifest?.categories?.find((c) => c.id === activeCommunityCat)?.label
        : undefined;
      applyMeta(galleryMeta(totalComponentCount, catLabel));
    }
    else if (isDocsView) applyMeta(docsMeta());
    else if (entry.slug)
      applyMeta(
        componentMeta({
          slug: entry.slug,
          title: entry.title,
          doc: activeDoc,
          categoryLabel: isCommunityView ? communityElement?.categoryLabel : currentFound.category?.name,
        })
      );
    else applyMeta(missingMeta());
  }, [isGalleryView, isDocsView, isCommunityView, communityElement, activeCommunityCat, elementsManifest, currentFound, activeDoc, totalComponentCount]);

  const renderSidebarInner = (isMobile = false) => (
    <div
      data-nosnippet
      className={`w-full h-full flex flex-col justify-between shrink-0 overflow-hidden ${
        isMobile
          ? 'pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-2'
          : 'py-3 pl-3 pr-2'
      }`}
    >
      {/* Top Row: Sidebar Toggle on Left & Flawik Brand */}
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2 min-w-0">
          {!isMobile && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              className="w-8 h-8 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors shadow-2xs cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
              </svg>
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            title="Back to landing page"
          >
            <FlawikMark size={24} className="shrink-0 text-[var(--text-primary)]" />
            <span className="text-[17px] font-semibold lowercase tracking-[-0.04em] text-[var(--text-primary)]">
              flawik
            </span>
          </button>
        </div>

        {/* Mobile close button */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setSidebarCollapsed(true)}
            className="w-10 h-10 rounded-2xl bg-[var(--elevated)] border border-[var(--border)] flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            title="Close navigation"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Clean separation between UI Elements and Icons */}
      <div className="pb-1">
        <WorkspaceSwitch
          active={isBloodMode ? 'blood' : 'components'}
          onNavigate={() => {
            if (isMobile) setSidebarCollapsed(true);
          }}
        />
      </div>

      {/* Mobile Quick Nav Bar (Home & Docs) */}
      {isMobile && (
        <div className="flex items-center gap-2 pb-3 pt-1">
          <button
            type="button"
            onClick={() => {
              navigate('/');
              setSidebarCollapsed(true);
            }}
            className="flex-1 min-h-[40px] flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-2xl bg-[var(--elevated)] hover:bg-[var(--surface)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Home className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <span>Home</span>
          </button>
          <button
            type="button"
            onClick={() => {
              navigate('/components/documentation');
              setSidebarCollapsed(true);
            }}
            className="flex-1 min-h-[40px] flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-2xl bg-[var(--elevated)] hover:bg-[var(--surface)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <FileText className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
            <span>Docs</span>
          </button>
        </div>
      )}

      {/* The documentation page's rail, shared rather than copied: the same
          grouped component list, the same search, the same New tags. It
          reports a slug, the docs pseudo-slug, or null for the archive. */}
      <div className="flex-1 min-h-0 -mx-3">
        <SidebarNav
          activeSlug={isGalleryView ? null : activeSlug}
          onSelect={handleSelectComponent}
          query={query}
          setQuery={setQuery}
          groups={groups}
          componentCount={totalComponentCount}
          reactComponentCount={reactComponentCount}
          communityCategories={elementsManifest?.categories || []}
          activeCommunityCategory={activeCommunityCat}
          onSelectCommunityCategory={handleSelectCommunityCategory}
          recentSlugs={recentSlugs}
          onOpenQuickJump={() => setQuickJumpOpen(true)}
        />
      </div>
    </div>
  );

  return (
    <div
      className="rw-shell relative h-[100dvh] w-full overflow-hidden p-1.5 sm:p-2.5 flex gap-2.5 font-sans select-none transition-colors duration-200 bg-[var(--shell-bg)]"
    >
      {/* ── 1. Airplane Flightpath Sidebar (All 74 Components) ── */}
      {/* Mobile Drawer */}
      <AnimatePresence>
        {!sidebarCollapsed && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSidebarCollapsed(true)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 md:hidden"
            />
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Component navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 h-full w-[min(280px,calc(100%-48px))] overflow-hidden shadow-2xl border-r border-[var(--border)] bg-[var(--shell-bg)] md:hidden flex flex-col justify-between"
            >
              {renderSidebarInner(true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar (Zero remounts, no width animation) */}
      <aside
        className={`hidden md:flex flex-col h-full shrink-0 overflow-hidden border-r md:border-r-0 border-[var(--border)] bg-[var(--shell-bg)] transition-opacity duration-200 motion-reduce:transition-none ${
          sidebarCollapsed ? 'w-0 opacity-0 pointer-events-none' : 'w-[280px] opacity-100 pointer-events-auto'
        }`}
        aria-hidden={sidebarCollapsed || undefined}
      >
        {renderSidebarInner(false)}
      </aside>

      {/* ── Mobile Burger Nav Bar ── */}
      <header className="md:hidden absolute top-[max(0.75rem,env(safe-area-inset-top))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] z-30 flex items-center justify-between gap-2 pointer-events-none">
        {/* Brand & Active Component Badge */}
        <div className="pointer-events-auto min-w-0 max-w-[calc(100%-52px)] flex items-center gap-2 bg-[var(--surface)]/95 backdrop-blur-xl border border-[var(--border)] px-3 py-1.5 rounded-2xl shadow-md">
          <FlawikMark size={19} className="shrink-0 text-[var(--text-primary)]" />
          <div className="flex flex-col min-w-0">
            <span className="text-[12px] font-semibold lowercase tracking-[-0.04em] text-[var(--text-primary)] leading-tight">
              flawik
            </span>
            <span className="text-[10px] text-[var(--text-subtle)] truncate max-w-[160px] leading-tight font-medium">
              {isGalleryView
                ? activeCommunityCat
                  ? elementsManifest?.categories?.find((c) => c.id === activeCommunityCat)?.label || 'Elements'
                  : 'All components'
                : currentFound?.entry?.title || 'Components'}
            </span>
          </div>
        </div>

        {/* Animated 3-Bar Burger Nav Button */}
        <button
          type="button"
          onClick={() => {
            setSidebarCollapsed(!sidebarCollapsed);
            setCodeDrawerOpen(false);
            setDescDrawerOpen(false);
          }}
          className="pointer-events-auto w-10 h-10 rounded-2xl bg-[var(--surface)]/95 backdrop-blur-xl border border-[var(--border)] shadow-md flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--elevated)] active:scale-95 transition-[background-color,transform] motion-reduce:transition-none cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          aria-label={sidebarCollapsed ? "Open navigation" : "Close navigation"}
          aria-expanded={!sidebarCollapsed}
          aria-controls="mobile-nav-drawer"
          title={sidebarCollapsed ? "Open navigation" : "Close navigation"}
        >
          <div className="w-4 h-3 flex flex-col justify-between items-center relative">
            <motion.span
              animate={!sidebarCollapsed ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-0.5 bg-current rounded-full origin-center"
            />
            <motion.span
              animate={!sidebarCollapsed ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="w-4 h-0.5 bg-current rounded-full"
            />
            <motion.span
              animate={!sidebarCollapsed ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-4 h-0.5 bg-current rounded-full origin-center"
            />
          </div>
        </button>
      </header>

      {/* Floating Re-Open Button when sidebar is collapsed on non-component views (Desktop only; component views put this inside the stage top bar) */}
      <AnimatePresence>
        {sidebarCollapsed && !hasPanels && (
          <motion.button
            key="reopen-sidebar"
            initial={{ opacity: 0, scale: 0.9, x: -6 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={() => setSidebarCollapsed(false)}
            className="hidden md:flex absolute top-5 left-5 z-30 w-9 h-9 rounded-xl bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--border)] items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            title="Open sidebar"
            aria-label="Open sidebar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M9 3v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── 2. Main Content Area - Canvas + Side Panel Split ── */}
      <div className="flex-1 h-full flex gap-2.5 overflow-hidden relative">
        {/* Canvas Stage - shares row with side panel on desktop, stays full width on mobile/tablet */}
        <div
          className="h-full flex-1 rounded-[22px] sm:rounded-[32px] relative overflow-hidden flex flex-col bg-[var(--stage-bg)]"
          style={{
            minWidth: 0,
            boxShadow: theme === 'light'
              ? 'inset 0 1px 2px rgba(0,0,0,0.04)'
              : 'inset 0 1px 2px rgba(255,255,255,0.04)'
          }}
        >
          {/* Theme toggle now lives inline inside ComponentGallery header — zero overlap on cards */}

          {/* Calm Unified Top Stage Bar on Desktop (Component Showcase views) */}
          {hasPanels && (() => {
            const compactBar = codeDrawerOpen || descDrawerOpen;
            return (
            <div className="hidden md:flex shrink-0 items-center justify-between gap-2.5 px-4 lg:px-5 h-14 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md z-20 overflow-hidden">
              {/* Left: Sidebar toggle (when collapsed) + Breadcrumb */}
              <div className="flex flex-1 items-center gap-2 min-w-0 overflow-hidden">
                {sidebarCollapsed && (
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed(false)}
                    className="w-8 h-8 rounded-lg bg-[var(--elevated)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    title="Open sidebar"
                    aria-label="Open sidebar"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M9 3v18" />
                    </svg>
                  </button>
                )}

                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 min-w-0 overflow-hidden text-[13px]">
                  {!compactBar && (
                    <>
                      <button
                        type="button"
                        onClick={() => navigate(basePath)}
                        className="shrink-0 text-[var(--text-subtle)] hover:text-[var(--text-primary)] transition-colors cursor-pointer rounded px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                      >
                        All
                      </button>
                      {(isCommunityView ? communityElement?.categoryLabel : currentFound?.category?.name) && (
                        <>
                          <span aria-hidden="true" className="text-[var(--text-subtle)] select-none shrink-0">/</span>
                          <button
                            type="button"
                            onClick={() =>
                              isCommunityView && communityElement?.category
                                ? navigate(`/components?set=${communityElement.category}`)
                                : navigate(basePath)
                            }
                            className="shrink-0 max-w-[140px] truncate text-[var(--text-subtle)] hover:text-[var(--text-primary)] transition-colors cursor-pointer rounded px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                          >
                            {isCommunityView ? communityElement.categoryLabel : currentFound.category.name}
                          </button>
                        </>
                      )}
                      <span aria-hidden="true" className="text-[var(--text-subtle)] select-none shrink-0">/</span>
                    </>
                  )}
                  <h1 className="min-w-0 truncate font-semibold tracking-[-0.015em] text-[var(--text-primary)] text-[14px]">
                    {currentFound?.entry?.title || 'Component'}
                  </h1>
                </nav>
              </div>

              {/* Right: Traversal + Clear Action Group + Theme Utility */}
              <div className="flex items-center gap-1 shrink-0">
                {/* Prev / Next Category Traversal */}
                {neighborNav.total > 1 && (
                  <>
                    <div className="flex items-center gap-0.5 rounded-lg border border-[var(--border)] bg-[var(--elevated)]/60 p-0.5">
                      <button
                        type="button"
                        disabled={!neighborNav.prev}
                        onClick={() => neighborNav.prev && handleSelectComponent(neighborNav.prev.slug)}
                        aria-label={neighborNav.prev ? `Previous component: ${neighborNav.prev.title}` : 'No previous component'}
                        title={neighborNav.prev ? `Previous: ${neighborNav.prev.title} ([)` : 'First in category'}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      {!compactBar && (
                        <span className="px-1.5 text-[11px] font-medium tabular-nums text-[var(--text-subtle)] select-none">
                          {neighborNav.index}/{neighborNav.total}
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={!neighborNav.next}
                        onClick={() => neighborNav.next && handleSelectComponent(neighborNav.next.slug)}
                        aria-label={neighborNav.next ? `Next component: ${neighborNav.next.title}` : 'No next component'}
                        title={neighborNav.next ? `Next: ${neighborNav.next.title} (])` : 'Last in category'}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[var(--border)]" />
                  </>
                )}

                {/* Secondary Actions */}
                {!isCommunityView && !compactBar && (
                  <button
                    type="button"
                    onClick={handleOpenInstall}
                    aria-pressed={codeDrawerOpen && codeTab === 'install'}
                    title="Install command"
                    className={`hidden xl:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                      codeDrawerOpen && codeTab === 'install'
                        ? 'bg-[var(--accent-soft)] text-[var(--component-accent,#007aff)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Install</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  title="Copy AI build prompt"
                  aria-label={copiedPromptBar ? 'Prompt copied' : 'Copy AI prompt'}
                  className={`inline-flex items-center gap-1.5 h-8 ${compactBar ? 'w-8 justify-center px-0' : 'px-2.5'} rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    copiedPromptBar
                      ? 'bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  {copiedPromptBar ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {!compactBar && <span className="hidden lg:inline">{copiedPromptBar ? 'Copied' : 'Prompt'}</span>}
                </button>

                <button
                  type="button"
                  onClick={handleToggleDescription}
                  aria-pressed={descDrawerOpen}
                  aria-label="Component details"
                  title="Details & props"
                  className={`inline-flex items-center gap-1.5 h-8 ${compactBar ? 'w-8 justify-center px-0' : 'px-2.5'} rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    descDrawerOpen
                      ? 'bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  {!compactBar && <span className="hidden xl:inline">Details</span>}
                </button>

                {!isBloodMode && !isCommunityView && activeSlug && !compactBar && (
                  <button
                    type="button"
                    onClick={() => navigate(`/blood/${activeSlug}`)}
                    aria-label="Open Blood version"
                    title="Open Blood version"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    <Droplet className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}

                {/* Primary Action: Code */}
                <button
                  type="button"
                  onClick={handleToggleCode}
                  aria-pressed={codeDrawerOpen && codeTab !== 'install'}
                  title="Toggle code drawer (C)"
                  className={`ml-0.5 inline-flex items-center gap-1.5 h-8 ${compactBar ? 'px-2.5' : 'px-3'} rounded-lg text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    codeDrawerOpen && codeTab !== 'install'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--component-accent-fill,#0071eb)] text-white hover:opacity-90'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{codeDrawerOpen && codeTab !== 'install' ? 'Hide' : 'Code'}</span>
                </button>

                <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[var(--border)]" />

                {/* Isolated Theme Toggle */}
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </div>
            );
          })()}

          {/* Mobile Bottom Action Bar (Component Showcase views) */}
          {hasPanels && (
            <div className="md:hidden absolute z-30 inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-center px-3 pointer-events-none">
              <div
                className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xl px-1.5 py-1.5 shadow-lg max-w-full"
              >
                <button
                  type="button"
                  disabled={!neighborNav.prev}
                  onClick={() => neighborNav.prev && handleSelectComponent(neighborNav.prev.slug)}
                  aria-label={neighborNav.prev ? `Previous component: ${neighborNav.prev.title}` : 'No previous component'}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)] disabled:opacity-35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleCode}
                  aria-pressed={codeDrawerOpen && codeTab !== 'install'}
                  className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-[12.5px] font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    codeDrawerOpen && codeTab !== 'install'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Code</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  aria-label={copiedPromptBar ? 'Prompt copied' : 'Copy AI prompt'}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    copiedPromptBar
                      ? 'bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  {copiedPromptBar ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={handleToggleDescription}
                  aria-label="Component details"
                  aria-pressed={descDrawerOpen}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    descDrawerOpen
                      ? 'bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
                  }`}
                >
                  <Info className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  disabled={!neighborNav.next}
                  onClick={() => neighborNav.next && handleSelectComponent(neighborNav.next.slug)}
                  aria-label={neighborNav.next ? `Next component: ${neighborNav.next.title}` : 'No next component'}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)] disabled:opacity-35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ── Centered Showcase Stage ── */}
          {isGalleryView ? (
            <div
              className={`w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden ${
                theme === 'light' ? 'bg-white' : 'bg-[#121212]'
              }`}
            >
              <Suspense fallback={<LoadingDots />}>
              <ComponentGallery
                theme={theme}
                onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                query={query}
                communityCategory={activeCommunityCat}
                onSelectCommunityCategory={handleSelectCommunityCategory}
                onOpen={(next) => {
                  navigate(`/components/${next}`);
                }}
              />
              </Suspense>
            </div>
          ) : isDocsView ? (
            /* The docs are a long read, so they get the reading furniture
               that goes with one: the pill rides the scroll at the foot of
               the pane, naming the section and offering the way back up. */
            <div
              className={`relative w-full h-full rounded-[20px] sm:rounded-[24px] overflow-hidden ${
                theme === 'light' ? 'bg-white text-neutral-900' : 'bg-[#1A1A1A] text-white'
              }`}
              style={{ '--text': theme === 'light' ? '#171717' : '#FAFAFA', '--text-2': theme === 'light' ? '#737373' : '#A3A3A3', '--border': theme === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)', '--surface': theme === 'light' ? '#F5F5F5' : '#242424', '--elevated': theme === 'light' ? '#EDEDED' : '#2E2E2E', '--accent': theme === 'light' ? '#0A0A0A' : '#FAFAFA' }}
            >
              <div
                ref={docsScroller}
                className="w-full h-full overflow-y-auto no-scrollbar p-6 pt-[max(72px,calc(env(safe-area-inset-top)+60px))] pb-28 sm:p-10 sm:pt-10 sm:pb-28 lg:p-14 lg:pb-28"
              >
                {/* The reading layout brings a contents rail beside the
                    column, so the pane is wider than the measure it sets. */}
                <div className="max-w-[900px] mx-auto">
                  <Suspense fallback={<LoadingDots />}>
                    <DocumentationContent />
                  </Suspense>
                </div>
              </div>

              {/* The soft fade the pill rests on, so the text does not run
                  into it on its way past. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                style={{
                  background: `linear-gradient(to top, ${
                    theme === 'light' ? '#ffffff, #ffffffb3' : '#1A1A1A, #1A1A1Ab3'
                  }, transparent)`,
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-6">
                <div className="pointer-events-auto max-w-full">
                  <ReadingProgressPill
                    scrollRef={docsScroller}
                    theme={theme === 'light' ? 'light' : 'dark'}
                    fallbackLabel="Documentation"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className={`w-full flex-1 min-h-0 flex items-center p-2 pt-[max(72px,calc(env(safe-area-inset-top)+60px))] pb-24 md:pt-6 md:p-6 lg:p-10 md:pb-10 overflow-y-auto overflow-x-hidden no-scrollbar relative ${isCommunityView ? 'flex-col justify-start md:flex-row md:justify-center' : 'justify-center'}`}>
              {currentFound.entry.slug && !hasPanels && (
                <div className="sr-only">
                  <p>{currentFound.entry.title}</p>
                  <p>{activeDoc?.description}</p>
                </div>
              )}
              {isCommunityView && communityElement && (
                <div className="md:hidden pointer-events-none relative z-20 mb-2 flex w-full max-w-full shrink-0 items-center gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => navigate(`/components?set=${communityElement.category}`)}
                    className="pointer-events-auto shrink-0 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-3 py-1 text-[12px] font-semibold text-[var(--text-secondary)] backdrop-blur-md transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    {communityElement.categoryLabel}
                  </button>
                  <span className="min-w-0 truncate text-[13px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {communityElement.title}
                  </span>
                </div>
              )}
              <motion.div
                key={activeSlug}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: panelOpen && isDesktop ? 0.82 : 1 }}
                transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                className={
                  isCommunityView
                    ? 'relative flex min-h-0 flex-1 sm:h-full w-full items-center justify-center overflow-visible'
                    : 'canvas-stage relative flex items-center justify-center w-full max-w-full sm:max-w-[1080px] h-full sm:h-auto sm:aspect-[16/10] sm:max-h-[640px] rounded-[20px] sm:rounded-[24px] overflow-visible [&_.blur-3xl]:hidden [&_.shadow-sm:has(code)]:hidden'
                }
                style={{ transformOrigin: 'center center' }}
              >
                <ErrorBoundary key={activeSlug}>
                  <Suspense fallback={<LoadingDots />}>
                    <div className={`animate-component-fade-in flex items-center justify-center w-full max-w-full h-full ${isCommunityView ? '' : 'p-1 sm:p-4'} overflow-visible`}>
                      {isCommunityView ? (
                        communityLoading ? (
                          <LoadingDots />
                        ) : communityElement ? (
                          communityElement.category === 'u-patterns' ? (
                            <div className="h-[min(560px,80vh)] w-[min(860px,92%)] overflow-hidden rounded-[24px] border border-[var(--border)]">
                              <CommunityElementPreview
                                element={communityElement}
                                theme={theme}
                                scale={1}
                                interactive
                              />
                            </div>
                          ) : (
                            <div
                              className={`h-full w-full ${
                                communityElement.surface === 'dark' && theme === 'light'
                                  ? 'flex items-center justify-center'
                                  : ''
                              }`}
                            >
                              {communityElement.surface === 'dark' && theme === 'light' ? (
                                <div className="h-[min(480px,76vh)] w-[min(680px,90%)] overflow-hidden rounded-[28px] bg-[#181818] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]">
                                  <CommunityElementPreview
                                    element={communityElement}
                                    theme="dark"
                                    scale={isDesktop ? 1.1 : 0.9}
                                    interactive
                                  />
                                </div>
                              ) : (
                                <CommunityElementPreview
                                  element={communityElement}
                                  theme={theme}
                                  scale={isDesktop ? 1.15 : 0.9}
                                  interactive
                                />
                              )}
                            </div>
                          )
                        ) : (
                          <NotFound />
                        )
                      ) : (
                        currentFound?.entry?.Component && <currentFound.entry.Component />
                      )}
                    </div>
                  </Suspense>
                </ErrorBoundary>
              </motion.div>

              {/* One line, for a component whose interaction you cannot
                  see: a hold, a drag, a hover. Components that explain
                  themselves carry none - a hint under everything is a
                  hint under nothing. */}
              {hint && (
                <div className="pointer-events-none absolute inset-x-0 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+58px)] sm:bottom-3 flex justify-center px-4">
                  <p className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] leading-snug ${
                    theme === 'light' ? 'bg-white text-neutral-700' : 'bg-[#262626] text-neutral-200'
                  }`}>
                    <Pointer aria-hidden className="h-3.5 w-3.5 shrink-0 text-[var(--component-accent)]" />
                    {hint}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Mobile/Tablet Backdrop for drawers ── */}
        <AnimatePresence>
          {!isDesktop && panelOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setCodeDrawerOpen(false);
                setDescDrawerOpen(false);
              }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
            />
          )}
        </AnimatePresence>

        {/* ── Side Code Panel ── */}
        <AnimatePresence>
          {hasPanels && codeDrawerOpen && (
            <motion.div
              initial={{ x: isDesktop ? 24 : 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isDesktop ? 24 : 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className={`h-full overflow-hidden flex flex-col shrink-0 ${
                isDesktop ? 'w-[46%]' : 'fixed top-[max(0.5rem,env(safe-area-inset-top))] bottom-[max(0.5rem,env(safe-area-inset-bottom))] right-[max(0.5rem,env(safe-area-inset-right))] z-50 w-[min(500px,calc(100%-16px))]'
              }`}
              style={{ minWidth: 0 }}
            >
              {/* The drawer is the code block now: its own header, its
                  tabs, its copy and its wrap, rather than two hundred lines
                  of panel here doing the same job less well. Styles only
                  appears for a component that ships CSS. */}
              <Suspense fallback={<LoadingDots />}>
              <CodeBlock
                key={`${activeSlug}-${codeTab}`}
                pureHtml={isCommunityView}
                bloodOnly={isBloodMode}
                initialTab={codeTab === 'install' ? 'Install' : 'Component'}
                filename={sourceInfo.fileName || `${(currentFound?.entry?.title || 'Component').replace(/\s+/g, '')}.tsx`}
                source={sourceInfo.code || (sourceInfo.loading ? '// Fetching the source…' : '// Source unavailable for this component')}
                usage={sourceInfo.usage}
                styles={sourceInfo.css || undefined}
                prompt={isBloodMode ? sourceInfo.prompt : (prompt || undefined)}
                packages={sourceInfo.dependencies}
                slug={isDocsView || isCommunityView || isBloodMode ? undefined : activeSlug}
                theme={theme}
                onClose={() => setCodeDrawerOpen(false)}
                height="100%"
              />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Side Description Panel ── */}
        <AnimatePresence>
          {hasPanels && descDrawerOpen && (
            <motion.div
              initial={{ x: isDesktop ? 24 : 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isDesktop ? 24 : 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className={`h-full overflow-hidden flex flex-col shrink-0 border backdrop-blur-2xl ${
                isDesktop
                  ? 'w-[46%] rounded-[22px] sm:rounded-[24px]'
                  : 'fixed top-[max(0.5rem,env(safe-area-inset-top))] bottom-[max(0.5rem,env(safe-area-inset-bottom))] right-[max(0.5rem,env(safe-area-inset-right))] z-50 w-[min(500px,calc(100%-16px))] rounded-[22px] shadow-2xl'
              } ${
                theme === 'light' ? 'text-neutral-900' : 'text-white'
              }`}
              style={{
                minWidth: 0,
                // Solid: on a phone it lies over a dark backdrop, which a
                // translucent sheet let through until the text was unreadable.
                background: theme === 'light' ? '#FAFAFA' : '#1C1C1C',
                borderColor: theme === 'light' ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)',
                boxShadow: theme === 'light'
                  ? '0 24px 60px -20px rgba(0,0,0,0.22), inset 0 1px 1px rgba(255,255,255,0.9)'
                  : '0 24px 60px -20px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.06)',
              }}
            >
              {/* Header bar */}
              <div className={`flex items-center justify-between px-4 py-3 border-b shrink-0 ${
                theme === 'light' ? 'border-black/10' : 'border-white/10'
              }`}>
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                    theme === 'light' ? 'bg-neutral-100 text-neutral-500' : 'bg-[#222222] text-neutral-400'
                  }`}>
                    <Info className="w-3.5 h-3.5" />
                  </div>
                  <span className={`font-semibold text-sm ${theme === 'light' ? 'text-neutral-900' : 'text-white'}`}>
                    Description
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {prompt && (
                    <button
                      type="button"
                      onClick={async () => {
                        const ok = await copyTextToClipboard(prompt);
                        if (!ok) return;
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className={`flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                        copiedCode
                          ? 'bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                          : theme === 'light'
                            ? 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                            : 'bg-white/[0.06] hover:bg-white/[0.12] text-neutral-300'
                      }`}
                      title="Copy a prompt that has your AI build this component from scratch"
                    >
                      {copiedCode ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCode ? 'Copied' : 'Copy prompt'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDescDrawerOpen(false)}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                      theme === 'light' ? 'hover:bg-neutral-100 text-neutral-500' : 'hover:bg-[#222222] text-neutral-400'
                    }`}
                    title="Close"
                    aria-label="Close description"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Description content */}
              <div className="flex-1 overflow-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                {activeDoc ? (
                  <div className="space-y-5">
                    <div>
                      <span className={`block text-[12px] font-semibold mb-2 ${
                        theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'
                      }`}>
                        {currentFound?.entry?.title || 'Component'}
                      </span>
                      <p className={`text-[14px] leading-relaxed ${theme === 'light' ? 'text-neutral-800' : 'text-neutral-200'}`}>
                        {activeDoc.description}
                      </p>
                    </div>

                    <div>
                      <span className={`block text-[12px] font-semibold mb-2 ${
                        theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'
                      }`}>Dependencies</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(sourceInfo.dependencies && sourceInfo.dependencies.length > 0 ? sourceInfo.dependencies : ['none']).map((dep) => (
                          <code
                            key={dep}
                            className={`px-1.5 py-0.5 rounded font-mono text-[11.5px] ${
                              theme === 'light' ? 'bg-neutral-100 text-neutral-800' : 'bg-[#222222] text-neutral-200'
                            }`}
                          >
                            {dep}
                          </code>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className={`block text-[12px] font-semibold mb-2 ${
                        theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'
                      }`}>Interaction</span>
                      <p className={`text-[13px] leading-relaxed ${theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'}`}>
                        {activeDoc.interaction}
                      </p>
                    </div>

                    <div>
                      <span className={`block text-[12px] font-semibold mb-2 ${
                        theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'
                      }`}>Props</span>
                      {activeDoc.props.length > 0 ? (
                        <div className="space-y-2.5">
                          {activeDoc.props.map((p) => (
                            <div key={p.name} className={`pb-2.5 border-b last:border-0 ${theme === 'light' ? 'border-neutral-100' : 'border-[#222222]'}`}>
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <code className={`px-1.5 py-0.5 rounded font-mono text-[11.5px] ${
                                  theme === 'light' ? 'bg-neutral-100 text-neutral-800' : 'bg-[#222222] text-neutral-200'
                                }`}>{p.name}</code>
                                <span className={`text-[11px] font-mono italic ${theme === 'light' ? 'text-neutral-400' : 'text-neutral-500'}`}>{p.type}</span>
                              </div>
                              <p className={`text-[13px] leading-relaxed mt-1 ${theme === 'light' ? 'text-neutral-700' : 'text-neutral-300'}`}>{p.description}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className={`text-[13px] leading-relaxed ${theme === 'light' ? 'text-neutral-500' : 'text-neutral-400'}`}>
                          Self-contained demo - no configurable props.
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 h-full text-center py-16">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      theme === 'light' ? 'bg-neutral-100 text-neutral-400' : 'bg-[#222222] text-neutral-500'
                    }`}>
                      <Info className="w-5 h-5" />
                    </div>
                    <p className="text-neutral-400 font-mono text-xs">No description available for this component yet.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <QuickJumpModal
        open={quickJumpOpen}
        onClose={() => setQuickJumpOpen(false)}
        categories={categories}
        communityCategories={elementsManifest?.categories || []}
        recentSlugs={recentSlugs}
        onSelectComponent={handleSelectComponent}
        onSelectCommunityCategory={handleSelectCommunityCategory}
      />
    </div>
  );
}
