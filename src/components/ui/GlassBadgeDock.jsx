import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, Library, Search, ShoppingBag } from 'lucide-react';

const ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'store', label: 'Store', icon: ShoppingBag, badge: 'New' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassBadgeDock — liquid glass dock hosting a floating blue corner badge
 * whose kinetic sheen accelerates when its parent dock item is hovered.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassBadgeDock({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState('home');
  const [badgeHovered, setBadgeHovered] = useState(false);

  return (
    <nav
      aria-label="Glass dock with floating badge"
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/82 p-2.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_18px_40px_-18px_rgba(0,0,0,0.45)] ${className}`}
    >
      {ITEMS.map(({ id, label, icon: Icon, badge }) => {
        const isAct = active === id;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-pressed={isAct}
            onClick={() => setActive(id)}
            onMouseEnter={() => badge && setBadgeHovered(true)}
            onMouseLeave={() => badge && setBadgeHovered(false)}
            className={`relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full transition-colors ${
              isAct
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
            } ${FOCUS}`}
          >
            <Icon className="h-5 w-5" />
            {badge && (
              <span className="pointer-events-none absolute -right-2 -top-2 overflow-hidden rounded-full border border-white/40 bg-[var(--component-accent-fill,#0071eb)] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-lg">
                <motion.span
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { x: ['-120%', '140%'] }}
                  transition={{
                    duration: badgeHovered ? 0.75 : 2.2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                />
                <span className="relative z-10">{badge}</span>
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
