import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_LINKS = [
  { label: 'Reading Room', href: '#reading-room' },
  { label: 'Feline Archive', href: '#feline-archive' },
  { label: 'Quiet Hours', href: '#quiet-hours' },
];

/**
 * AnimataStaggeredCard — dropdown menu button with staggered item entrance and sliding hover highlight.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataStaggeredCard({
  links = DEFAULT_LINKS,
  className,
  delay = 0.05,
  openingDelay = 0.06,
  ...props
}) {
  const easeOut = [0, 0, 0.2, 1];
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const containerRef = useRef(null);

  return (
    <div className={cn('relative h-fit w-fit', className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        className="h-9 cursor-pointer rounded-md bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        onClick={() => setOpen((prev) => !prev)}
      >
        Shelf Menu
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={prefersReduced ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.15, ease: easeOut, delay: prefersReduced ? 0 : openingDelay }}
            className="absolute right-0 top-full z-20 mt-2 w-max origin-top-right rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text-primary)] shadow-lg"
          >
            <div ref={containerRef} className="relative" onMouseLeave={() => setHoveredIndex(null)}>
              {links.map((link, i) => (
                <motion.li
                  key={link.label}
                  onMouseEnter={() => setHoveredIndex(i)}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.22,
                    ease: easeOut,
                    delay: prefersReduced ? 0 : i * delay + openingDelay,
                  }}
                  className="relative"
                >
                  {hoveredIndex === i && (
                    <motion.div
                      layoutId="animata-staggered-hover"
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-xl bg-[var(--sunken)]"
                    />
                  )}
                  <a
                    className="relative z-10 flex min-h-10 w-full cursor-pointer items-center justify-center rounded-xl px-6 text-sm font-medium focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                    onClick={(e) => {
                      if (link.href.startsWith('#')) e.preventDefault();
                      setOpen(false);
                    }}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </div>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
