import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * AcFloatingNavbar — Floating top glass pill navigation bar that smoothly
 * hides on downward scroll and reappears on upward scroll.
 */
export default function AcFloatingNavbar({
  navItems = [],
  actionLabel = 'Browse Cats',
  onAction,
  scrollContainerRef,
  className = '',
}) {
  const [visible, setVisible] = useState(true);
  const lastYRef = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const target = scrollContainerRef?.current || window;
    const getScrollTop = () =>
      scrollContainerRef?.current
        ? scrollContainerRef.current.scrollTop
        : window.scrollY;

    const onScroll = () => {
      const current = getScrollTop();
      const delta = current - lastYRef.current;
      if (current < 16) {
        setVisible(true);
      } else if (delta > 6) {
        setVisible(false);
      } else if (delta < -6) {
        setVisible(true);
      }
      lastYRef.current = current;
    };

    target.addEventListener('scroll', onScroll, { passive: true });
    return () => target.removeEventListener('scroll', onScroll);
  }, [scrollContainerRef]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Floating navigation"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className={`flex items-center gap-4 rounded-full border border-[var(--border-strong)] bg-[var(--elevated)]/90 px-4 py-2 shadow-md backdrop-blur-md ${className}`}
        >
          <div className="flex items-center gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href || '#'}
                onClick={(e) => {
                  if (!item.href || item.href.startsWith('#')) e.preventDefault();
                }}
                className="rounded-full px-2 py-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onAction}
            className="rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {actionLabel}
          </button>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
