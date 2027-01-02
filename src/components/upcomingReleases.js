/**
 * Chronological source of truth for the "New & Upcoming" section at the top
 * of /components.
 *
 * HOW TO UPDATE:
 *   Always prepend the newest release to index 0 of `RELEASES`.
 *   The gallery automatically surfaces `RELEASES[0]` first so every update
 *   appears at the top without editing any layout component.
 */

export const RELEASES = [
  {
    id: '2027-01-01-top-10-demand',
    version: 'Wave 3',
    date: 'Jan 1, 2027',
    title: 'Top 10 High-Demand Categories',
    summary:
      'Forty original components built from December 2026 demand research across AI agent UI, smart inputs, specular buttons, spatial galleries, bento grids, rails, analytics, MCP docs blocks, feeds, and micro-interactions.',
    slugs: [
      'lanyard-badge-card',
      'specular-metal-button',
      'magic-bento-spotlight',
      'depth-focus-carousel',
      'accordion-strip-gallery',
      'drift-wall-mosaic',
      'chrome-pill-cta',
      'slide-confirm-rail',
      'fluid-counter-vessel',
      'infinite-orbit-menu',
      'kpi-delta-card',
      'sparkline-bar-hybrid',
      'pulse-progress-ring',
      'agent-memory-chip-bar',
      'reasoning-trace-step',
      'branch-thread-switch',
      'streaming-json-panel',
      'curved-pill-input',
      'natural-language-filter',
      'token-chip-input',
      'secret-strength-meter',
      'dual-confirm-button',
      'feature-compare-matrix',
      'pricing-tier-slider',
      'editorial-faq-accordion',
      'line-indicator-sidebar',
      'collapsible-rail-nav',
      'context-dock-strip',
      'faceted-filter-bar',
      'pivot-segment-bar',
      'mcp-tool-card',
      'interactive-schema-tree',
      'prompt-diff-compare',
      'terminal-stream-panel',
      'editorial-quote-rail',
      'activity-pulse-feed',
      'release-notes-card',
      'stat-ticker-strip',
      'empty-state-guide',
      'undo-toast-stack',
    ],
  },
  {
    id: '2026-12-31-peak-50',
    version: 'Wave 2',
    date: 'Dec 31, 2026',
    title: 'Peak 50 Interactive Collection',
    summary:
      'Fifty original monochrome-and-blue components covering proximity typography, click sparks, electric borders, flowing hover menus, 3D tilt cards, interactive grids, and mobile-grade sheets.',
    slugs: [
      'proximity-pressure-text',
      'true-focus-headline',
      'curved-marquee-text',
      'letter-glitch-matrix',
      'fuzzy-scan-text',
      'decrypted-reveal-line',
      'depth-scroll-text',
      'ascii-field-heading',
      'click-spark-stage',
      'electric-border-button',
      'star-orbit-button',
      'stateful-action-button',
      'split-action-button',
      'shortcut-recorder-pill',
      'biometric-hold-unlock',
      'gooey-mode-switch',
      'flowing-hover-menu',
      'bubble-cluster-menu',
      'staggered-drawer-nav',
      'card-deck-navbar',
      'direction-aware-tabs',
      'smart-search-bar',
      'breadcrumb-collapse',
      'radial-action-menu',
      'tilted-depth-card',
      'direction-hover-card',
      'reflective-sheen-card',
      'comet-trail-card',
      'interactive-folder',
      'pixel-curtain-card',
      'expandable-gallery-card',
      'interactive-lens-card',
      'circular-deck-carousel',
      'magnetic-lines-field',
      'ripple-grid-canvas',
      'interactive-boxes-grid',
      'lamp-spotlight-stage',
      'moving-dot-field',
      'snap-bottom-sheet',
      'swipe-action-row',
      'pull-to-refresh-list',
      'diff-patch-viewer',
      'resizable-split-pane',
      'notification-inbox',
      'changelog-timeline',
      'inline-editable-title',
      'tree-select-view',
      'presence-avatar-stack',
      'voice-recorder-pill',
      'sparkline-metric-tile',
    ],
  },
];

/**
 * Planned & in-progress items shown in the "Upcoming" tab.
 * Remove an item here and prepend its slug to `RELEASES[0]` once shipped.
 */
export const UPCOMING = [
  {
    id: 'command-action-sheets',
    title: 'Multi-Step Command Flows',
    category: 'AI & Search',
    status: 'Next up',
    note: 'Nested keyboard-first command palettes with async previews and shortcut hints.',
  },
  {
    id: 'data-table-pro',
    title: 'Pinned Column Data Grid',
    category: 'Charts & Data',
    status: 'Planned',
    note: 'Sortable, resizable table primitive with sticky first column and bulk selection bar.',
  },
  {
    id: 'motion-onboarding-tour',
    title: 'Spotlight Onboarding Tour',
    category: 'App & Docs UI',
    status: 'Planned',
    note: 'SVG cutout coachmark sequence tracking target elements smoothly across steps.',
  },
  {
    id: 'calendar-range-reel',
    title: 'Compact Date Range Reel',
    category: 'Forms & Inputs',
    status: 'Planned',
    note: 'Keyboard-navigable dual-month range picker with quick preset chips.',
  },
];

export const LATEST_RELEASE = RELEASES[0];
