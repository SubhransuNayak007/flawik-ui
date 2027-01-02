import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';

function DockItem({ item, mouseX, reduceMotion }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleRaw = useTransform(distance, [-130, 0, 130], [1, 1.45, 1]);
  const scale = useSpring(scaleRaw, { mass: 0.15, stiffness: 220, damping: 16 });
  const Icon = item.icon;

  return (
    <a
      ref={ref}
      href={item.href || '#'}
      onClick={(e) => {
        if (!item.href || item.href.startsWith('#')) e.preventDefault();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={item.title}
      className="relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-sm"
          >
            {item.title}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        style={{ scale: reduceMotion ? 1 : scale }}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--component-accent,#007aff)] hover:text-[var(--component-accent,#007aff)]"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </motion.span>
    </a>
  );
}

/**
 * AcFloatingDock — Bottom icon dock where icons smoothly scale with spring
 * physics based on pointer horizontal distance, plus mobile drawer fallback.
 */
export default function AcFloatingDock({
  items = [],
  className = '',
}) {
  const mouseX = useMotionValue(Infinity);
  const reduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Desktop magnifying dock */}
      <nav
        aria-label="Cat library dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="hidden items-end gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--elevated)]/90 px-4 py-2.5 shadow-md backdrop-blur-md sm:flex"
      >
        {items.map((item) => (
          <DockItem
            key={item.title}
            item={item}
            mouseX={mouseX}
            reduceMotion={reduceMotion}
          />
        ))}
      </nav>

      {/* Mobile drawer fallback */}
      <div className="relative flex flex-col items-end sm:hidden">
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mb-2 flex flex-col gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--elevated)] p-2 shadow-lg"
            >
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.href || '#'}
                    onClick={(e) => {
                      if (!item.href || item.href.startsWith('#')) e.preventDefault();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.title}</span>
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-label="Toggle dock menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] text-[var(--text-primary)] shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
