import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedIconPack — interactive collection of animated Lucide-style React
 * icons powered by Framer Motion, triggering crisp micro-animations on hover
 * or click. Adapted from pqoqubbw/icons (MIT) and Avijit07x/animateicons (MIT).
 */
const ICONS = [
  {
    id: 'bell',
    label: 'Bell',
    variants: { rest: { rotate: 0 }, active: { rotate: [0, -14, 14, -9, 7, 0] } },
    origin: '12px 3px',
    paths: (
      <>
        <path d="M10.268 21a2 2 0 0 0 3.464 0" />
        <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
      </>
    ),
  },
  {
    id: 'heart',
    label: 'Heart',
    variants: { rest: { scale: 1 }, active: { scale: [1, 1.24, 0.96, 1.12, 1] } },
    origin: '12px 12px',
    paths: (
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    ),
  },
  {
    id: 'refresh',
    label: 'Refresh',
    variants: { rest: { rotate: 0 }, active: { rotate: 360 } },
    origin: '12px 12px',
    paths: (
      <>
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
      </>
    ),
  },
  {
    id: 'send',
    label: 'Send',
    variants: { rest: { x: 0, y: 0 }, active: { x: [0, 3, -1, 0], y: [0, -3, 1, 0] } },
    origin: '12px 12px',
    paths: (
      <>
        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
        <path d="m21.854 2.147-10.94 10.939" />
      </>
    ),
  },
  {
    id: 'bookmark',
    label: 'Bookmark',
    variants: { rest: { scaleY: 1 }, active: { scaleY: [1, 1.2, 0.92, 1] } },
    origin: '12px 4px',
    paths: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
  },
  {
    id: 'search',
    label: 'Search',
    variants: { rest: { x: 0, y: 0 }, active: { x: [0, -2, 2, 0], y: [0, -2, 0, 0] } },
    origin: '12px 12px',
    paths: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    id: 'sparkles',
    label: 'Sparkles',
    variants: { rest: { rotate: 0, scale: 1 }, active: { rotate: [0, 12, -12, 0], scale: [1, 1.18, 1] } },
    origin: '12px 12px',
    paths: (
      <>
        <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
        <path d="M20 3v4" />
        <path d="M22 5h-4" />
      </>
    ),
  },
  {
    id: 'trash',
    label: 'Trash',
    variants: { rest: { rotate: 0 }, active: { rotate: [0, -8, 8, -4, 0] } },
    origin: '12px 18px',
    paths: (
      <>
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      </>
    ),
  },
  {
    id: 'copy',
    label: 'Copy',
    variants: { rest: { x: 0, y: 0 }, active: { x: [0, 2, 0], y: [0, -2, 0] } },
    origin: '12px 12px',
    paths: (
      <>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </>
    ),
  },
  {
    id: 'volume',
    label: 'Volume',
    variants: { rest: { scale: 1 }, active: { scale: [1, 1.16, 0.94, 1.08, 1] } },
    origin: '12px 12px',
    paths: (
      <>
        <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
        <path d="M16 9a5 5 0 0 1 0 6" />
        <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
      </>
    ),
  },
  {
    id: 'sun',
    label: 'Sun',
    variants: { rest: { rotate: 0 }, active: { rotate: 180 } },
    origin: '12px 12px',
    paths: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </>
    ),
  },
  {
    id: 'check',
    label: 'Check',
    variants: { rest: { scale: 1 }, active: { scale: [1, 0.85, 1.2, 1] } },
    origin: '12px 12px',
    paths: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
];

export default function AnimatedIconPack({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(null);
  const [pinned, setPinned] = useState(null);

  return (
    <div className={`grid grid-cols-3 gap-3 sm:grid-cols-4 ${className}`}>
      {ICONS.map((icon) => {
        const isActive = activeId === icon.id;
        const isPinned = pinned === icon.id;
        return (
          <button
            key={icon.id}
            type="button"
            onMouseEnter={() => setActiveId(icon.id)}
            onMouseLeave={() => setActiveId((prev) => (prev === icon.id ? null : prev))}
            onFocus={() => setActiveId(icon.id)}
            onBlur={() => setActiveId((prev) => (prev === icon.id ? null : prev))}
            onClick={() => {
              setPinned(icon.id);
              setActiveId(null);
              requestAnimationFrame(() => setActiveId(icon.id));
            }}
            aria-label={icon.label}
            aria-pressed={isPinned}
            className={`group flex h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-[20px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              isPinned
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--elevated)] text-[var(--component-accent,#007aff)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <motion.svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              variants={icon.variants}
              initial="rest"
              animate={!reduceMotion && isActive ? 'active' : 'rest'}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: icon.origin }}
            >
              {icon.paths}
            </motion.svg>
            <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">
              {icon.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
