import React, { useId, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';

const DEFAULT_SCROLL_THRESHOLD = 24;
const SHRINK_SCROLL_DISTANCE = 120;
const HIDE_DISTANCE = 16;
const NAV_SPRING = { bounce: 0.1, duration: 0.25, type: 'spring' };
const HIDE_TRANSITION = { duration: 0.25, ease: [0.645, 0.045, 0.355, 1] };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFloatingNavbar — pill navigation bar with shared-element active
 * indicator and optional scroll-aware hide/shrink behavior.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFloatingNavbar({
  items = [],
  activeId: controlledActiveId,
  onActiveChange,
  logo,
  actions,
  hideOnScroll = true,
  scrollThreshold = DEFAULT_SCROLL_THRESHOLD,
  blur = true,
  position = 'top',
  containerRef,
  className = '',
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const generatedId = useId();
  const pillLayoutId = `floating-navbar-pill-${generatedId}`;

  const [internalActiveId, setInternalActiveId] = useState(items[0]?.id ?? '');
  const [isHidden, setIsHidden] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const scrollAnchor = useRef(0);
  const hidden = hideOnScroll && !shouldReduceMotion && !focusWithin && isHidden;

  const isControlled = controlledActiveId !== undefined;
  const activeId = isControlled ? controlledActiveId : internalActiveId;

  const { scrollY } = useScroll(containerRef ? { container: containerRef } : undefined);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsShrunk(latest > SHRINK_SCROLL_DISTANCE);
    if (!hideOnScroll || shouldReduceMotion || focusWithin || latest <= scrollThreshold) {
      scrollAnchor.current = latest;
      setIsHidden(false);
      return;
    }
    const distance = latest - scrollAnchor.current;
    if (Math.abs(distance) >= HIDE_DISTANCE) {
      scrollAnchor.current = latest;
      setIsHidden(distance > 0);
    }
  });

  const handleSelect = (item) => {
    if (!isControlled) setInternalActiveId(item.id);
    onActiveChange?.(item.id);
    item.onSelect?.();
  };

  const hiddenOffset = position === 'top' ? -HIDE_DISTANCE : HIDE_DISTANCE;

  return (
    <motion.nav
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? hiddenOffset : 0 }}
      aria-label="Primary"
      className={cn(
        'z-30 mx-auto flex w-fit max-w-[calc(100%-1rem)] items-center gap-1 overflow-x-auto rounded-full border border-[var(--border)] bg-[var(--elevated)]/90 text-[var(--text-primary)] shadow-md',
        blur && 'backdrop-blur-md',
        isShrunk ? 'px-2 py-1' : 'px-2.5 py-1.5',
        className,
      )}
      initial={false}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
      onFocus={() => {
        setIsHidden(false);
        setFocusWithin(true);
      }}
      style={hidden ? { pointerEvents: 'none' } : undefined}
      transition={shouldReduceMotion ? { duration: 0 } : HIDE_TRANSITION}
    >
      {logo ? <div className="flex shrink-0 items-center px-1">{logo}</div> : null}
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li className="relative" key={item.id}>
              <button
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative z-10 flex min-h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]',
                  isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
                onClick={() => handleSelect(item)}
                type="button"
              >
                {item.icon ? <span aria-hidden="true">{item.icon}</span> : null}
                {item.label}
              </button>
              {isActive ? (
                <motion.span
                  className="absolute inset-0 rounded-full bg-[var(--sunken)] ring-1 ring-[var(--border)]"
                  layoutId={pillLayoutId}
                  transition={shouldReduceMotion ? { duration: 0 } : NAV_SPRING}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
      {actions ? <div className="flex shrink-0 items-center gap-2 pl-1">{actions}</div> : null}
    </motion.nav>
  );
}
