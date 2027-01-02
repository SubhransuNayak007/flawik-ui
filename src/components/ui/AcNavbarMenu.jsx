import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * AcNavbarMenu — Top navigation bar with animated Framer Motion popover
 * panels that morph size and crossfade content between active links.
 */
export default function AcNavbarMenu({
  items = [],
  className = '',
}) {
  const [activeId, setActiveId] = useState(null);
  const reduceMotion = useReducedMotion();
  const menuId = useId();
  const activeItem = items.find((i) => i.id === activeId) || null;

  return (
    <div
      onMouseLeave={() => setActiveId(null)}
      className={`relative flex flex-col items-center ${className}`}
    >
      <nav
        aria-label="Mega menu navigation"
        className="flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-4 py-2 shadow-sm"
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              aria-expanded={isActive}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isActive
                  ? 'text-[var(--component-accent,#007aff)]'
                  : 'text-[var(--text-primary)] hover:text-[var(--text-secondary)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="mega-popover"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="mt-2.5 w-full max-w-sm overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-lg"
          >
            <motion.div
              layoutId={`mega-content-${menuId}`}
              key={activeItem.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="grid gap-2"
            >
              {activeItem.links.map((link) => (
                <a
                  key={link.title}
                  href={link.href || '#'}
                  onClick={(e) => {
                    if (!link.href || link.href.startsWith('#')) e.preventDefault();
                  }}
                  className="rounded-xl border border-transparent p-2.5 transition-colors hover:border-[var(--border)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {link.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {link.description}
                  </div>
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
