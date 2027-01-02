import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFigmaComment — compact avatar pin that expands into a full comment
 * bubble with spring motion and click-outside dismissal.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFigmaComment({
  avatarUrl = '/images/cats/moon-cat.jpg',
  avatarAlt = 'Miso',
  className = '',
  authorName = 'Miso',
  timestamp = 'Just now',
  message = 'Checked the cat shelf spacing — ready for light and dark mode.',
  width = 220,
  onOpenChange,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const commentId = useId();
  const containerRef = useRef(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [isOpen]);

  return (
    <div className={cn('relative inline-flex items-end', className)} ref={containerRef}>
      <button
        aria-controls={isOpen ? commentId : undefined}
        aria-expanded={isOpen}
        aria-label={`Comment by ${authorName}`}
        className="flex size-9 cursor-pointer items-center justify-center rounded-2xl rounded-bl-none border border-[var(--border)] bg-[var(--surface)] p-1 shadow-sm transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (isOpen && event.key === 'Escape') {
            event.stopPropagation();
            setIsOpen(false);
          }
        }}
        type="button"
      >
        <img
          alt={avatarAlt}
          className="size-6 rounded-full object-cover ring-1 ring-[var(--border)]"
          src={avatarUrl}
        />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={commentId}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 4 }}
            transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }}
            style={{ width, transformOrigin: 'bottom left' }}
            className="absolute bottom-0 left-0 z-20 flex items-start gap-2.5 rounded-2xl rounded-bl-none border border-[var(--border)] bg-[var(--elevated)] p-3 shadow-lg"
          >
            <button
              type="button"
              aria-label={`Close comment by ${authorName}`}
              onClick={() => setIsOpen(false)}
              className="shrink-0 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <img
                alt={avatarAlt}
                className="size-6 rounded-full object-cover ring-1 ring-[var(--border)]"
                src={avatarUrl}
              />
            </button>
            <div className="min-w-0 flex-1 space-y-0.5 text-left">
              <div className="flex items-baseline gap-1.5">
                <p className="text-[11px] font-semibold text-[var(--text-primary)]">{authorName}</p>
                <p className="text-[10px] text-[var(--text-subtle)]">{timestamp}</p>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">{message}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
