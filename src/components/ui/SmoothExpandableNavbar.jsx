import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const FOCUSABLE =
  "a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex='0']";
const DEFAULT_CLOSE_DELAY = 200;
const EASE_OUT = [0.23, 1, 0.32, 1];
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothExpandableNavbar — accessible disclosure navigation bar with hover
 * preview, keyboard arrow navigation, and smooth panel reveal.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothExpandableNavbar({
  items = [],
  openId: controlled,
  onOpenChange,
  openOnHover = true,
  closeDelay = DEFAULT_CLOSE_DELAY,
  width = 560,
  className = '',
}) {
  const reduce = Boolean(useReducedMotion());
  const id = useId();
  const nav = useRef(null);
  const buttons = useRef(new Map());
  const panels = useRef(new Map());
  const timer = useRef(null);
  const pinned = useRef(null);
  const focusOnOpen = useRef(null);
  const [uncontrolled, setUncontrolled] = useState(null);
  const open = controlled === undefined ? uncontrolled : controlled;
  const active = items.some((item) => item.id === open) ? open : null;

  const stopClose = useCallback(() => {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const setOpen = useCallback(
    (next) => {
      if (next === open) return;
      setUncontrolled(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  const close = useCallback(() => {
    stopClose();
    pinned.current = null;
    focusOnOpen.current = null;
    setOpen(null);
  }, [stopClose, setOpen]);

  useEffect(() => {
    if (!active) return;
    if (active === focusOnOpen.current) {
      focusOnOpen.current = null;
      panels.current.get(active)?.querySelector(FOCUSABLE)?.focus();
    }
    const outside = (event) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        close();
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => {
      stopClose();
      document.removeEventListener('pointerdown', outside);
    };
  }, [active, close, stopClose]);

  const preview = (event, next) => {
    if (
      event.pointerType !== 'mouse' ||
      !openOnHover ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    stopClose();
    const activePanel = active ? panels.current.get(active) : undefined;
    if ((pinned.current === active && active !== null) || activePanel?.contains(document.activeElement)) {
      return;
    }
    setOpen(next);
  };

  const leave = (event) => {
    if (event.pointerType !== 'mouse' || !active || pinned.current === active) return;
    stopClose();
    timer.current = setTimeout(() => {
      timer.current = null;
      if (!panels.current.get(active)?.contains(document.activeElement)) {
        close();
      }
    }, closeDelay);
  };

  const toggle = (next) => {
    stopClose();
    if (active === next && pinned.current === next) {
      close();
    } else {
      pinned.current = next;
      setOpen(next);
    }
  };

  const keyboard = (event, next) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    stopClose();
    pinned.current = next;
    if (active === next) {
      panels.current.get(next)?.querySelector(FOCUSABLE)?.focus();
    } else {
      focusOnOpen.current = next;
      setOpen(next);
    }
  };

  const activeItem = items.find((item) => item.id === active);

  return (
    <nav
      aria-label="Expandable navigation"
      className={cn(
        'relative w-full max-w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm',
        className,
      )}
      onBlur={(event) => {
        if (active && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          close();
        }
      }}
      onKeyDown={(event) => {
        if (active && event.key === 'Escape' && !event.defaultPrevented) {
          event.preventDefault();
          event.stopPropagation();
          buttons.current.get(active)?.focus();
          close();
        }
      }}
      onPointerEnter={stopClose}
      onPointerLeave={leave}
      ref={nav}
      style={{ width }}
    >
      <ul className="flex flex-wrap items-center gap-1 p-1.5">
        {items.map((item) => (
          <li key={item.id}>
            <button
              aria-controls={`nav-panel-${id}-${item.id}`}
              aria-expanded={item.id === active}
              className={cn(
                'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]',
                item.id === active
                  ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]',
              )}
              id={`nav-trigger-${id}-${item.id}`}
              onClick={() => toggle(item.id)}
              onKeyDown={(event) => keyboard(event, item.id)}
              onPointerEnter={(event) => preview(event, item.id)}
              ref={(node) => {
                if (node) buttons.current.set(item.id, node);
                else buttons.current.delete(item.id);
              }}
              type="button"
            >
              {item.label}
              <svg
                aria-hidden="true"
                className={cn(
                  'size-3 transition-transform duration-150 motion-reduce:transition-none',
                  item.id === active ? 'rotate-180 text-white' : 'text-[var(--text-subtle)]',
                )}
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                viewBox="0 0 16 16"
              >
                <path d="m4 6 4 4 4-4" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <AnimatePresence initial={false}>
        {activeItem ? (
          <motion.section
            key={activeItem.id}
            aria-labelledby={`nav-trigger-${id}-${activeItem.id}`}
            className="border-t border-[var(--border)] p-3"
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
            id={`nav-panel-${id}-${activeItem.id}`}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            ref={(node) => {
              if (node) panels.current.set(activeItem.id, node);
              else panels.current.delete(activeItem.id);
            }}
            transition={reduce ? { duration: 0 } : { duration: 0.18, ease: EASE_OUT }}
          >
            {activeItem.panel}
          </motion.section>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
