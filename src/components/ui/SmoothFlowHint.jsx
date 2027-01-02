import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Command } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform, useVelocity } from 'framer-motion';

const ROW_HEIGHT = 44;
const HINT_HEIGHT = 32;
const SPRING = { damping: 28, mass: 0.85, stiffness: 400 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const DURATION_INSTANT = { duration: 0 };
const cn = (...args) => args.filter(Boolean).join(' ');

function HintLabel({ index, item, active, anchored, travel }) {
  const offset = useTransform(travel, (position) => index * ROW_HEIGHT - position);
  const opacity = useTransform(offset, (distance) => Math.max(0, 1 - Math.abs(distance) / HINT_HEIGHT));
  return (
    <motion.span
      className="absolute inset-0 flex items-center gap-2 whitespace-nowrap px-3 text-xs font-semibold text-[var(--text-primary)]"
      data-flow-hint-label={active ? item.label : undefined}
      style={{ opacity: anchored ? 1 : opacity, y: anchored ? 0 : offset }}
    >
      {item.label}
      {item.shortcut ? (
        <kbd className="flex shrink-0 items-center gap-0.5 rounded-sm px-1 font-mono text-[10px] text-[var(--text-subtle)]">
          <Command className="size-2.5" aria-hidden="true" />
          {item.shortcut}
        </kbd>
      ) : null}
    </motion.span>
  );
}

/**
 * SmoothFlowHint — vertical icon rail with a velocity-stretched floating
 * tooltip pill that glides smoothly between items.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFlowHint({
  className = '',
  defaultSelected,
  items = [],
  onSelect,
}) {
  const [pointer, setPointer] = useState(null);
  const [focused, setFocused] = useState(null);
  const [pressed, setPressed] = useState(defaultSelected ?? null);
  const active = pointer ?? focused;
  const [previous, setPrevious] = useState(null);
  const remember = (next) => {
    if (active !== next) setPrevious(active);
  };
  const item = active === null ? null : items[active];
  const reduced = Boolean(useReducedMotion());
  const travel = useSpring(0, SPRING);
  const pillWidth = useSpring(72, SPRING);
  const measurement = useRef(null);
  const visible = useRef(false);

  useLayoutEffect(() => {
    const node = measurement.current;
    if (!(node && item)) {
      visible.current = false;
      return undefined;
    }
    const resize = () => {
      const next = Math.ceil(node.getBoundingClientRect().width);
      if (reduced || !visible.current) pillWidth.jump(next);
      else pillWidth.set(next);
      visible.current = true;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => observer.disconnect();
  }, [item, reduced, pillWidth]);

  const entered = useRef(false);
  const velocity = useVelocity(travel);
  const stretch = useTransform(velocity, (speed) => (reduced ? 1 : 1 + Math.min(0.13, Math.abs(speed) / 3600)));
  const transition = reduced ? DURATION_INSTANT : { duration: 0.2, ease: EASE_OUT };

  useEffect(() => {
    if (active === null) {
      entered.current = false;
    } else {
      if (reduced || !entered.current) travel.jump(active * ROW_HEIGHT);
      else travel.set(active * ROW_HEIGHT);
      entered.current = true;
    }
  }, [active, reduced, travel]);

  return (
    <nav aria-label="Workspace" className={cn('relative flex w-full max-w-[14rem] items-start gap-3', className)}>
      <div className="relative grid w-11 shrink-0" onPointerLeave={() => setPointer(null)}>
        {items.map((entry, i) => (
          <button
            key={entry.id}
            aria-current={pressed === entry.id ? 'page' : undefined}
            aria-keyshortcuts={entry.shortcut ? `Meta+${entry.shortcut} Control+${entry.shortcut}` : undefined}
            aria-label={entry.label}
            className={cn(
              'grid size-11 cursor-pointer place-items-center rounded-xl text-[var(--text-secondary)] transition-colors duration-150 hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] [&_svg]:size-[1.05rem]',
              pressed === entry.id && 'bg-[var(--sunken)] text-[var(--component-accent,#007aff)]',
            )}
            onBlur={() => setFocused(null)}
            onClick={() => {
              setPressed(entry.id);
              onSelect?.(entry.id);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) {
                remember(i);
                setFocused(i);
              }
            }}
            onKeyDown={(event) => {
              if (!(event.metaKey || event.ctrlKey)) return;
              const next = items.find((option) => option.shortcut === event.key);
              if (next) {
                event.preventDefault();
                setPressed(next.id);
                onSelect?.(next.id);
              }
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                remember(i);
                setPointer(i);
              }
            }}
            type="button"
          >
            <span aria-hidden="true">{entry.icon}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {item ? (
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-14 grid h-8 rounded-full shadow-md"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            style={{ width: pillWidth, y: travel }}
            transition={transition}
          >
            <motion.div
              className="absolute inset-0 rounded-full border border-[var(--border)] bg-[var(--elevated)]"
              style={{ scaleY: stretch }}
              transition={transition}
            />
            <span
              aria-hidden="true"
              className="invisible absolute inset-y-0 left-0 flex w-max items-center gap-2 whitespace-nowrap px-3 text-xs font-semibold"
              ref={measurement}
            >
              {item.label}
              {item.shortcut ? (
                <span className="flex items-center gap-0.5 px-1 font-mono text-[10px]">
                  <Command className="size-2.5" />
                  {item.shortcut}
                </span>
              ) : null}
            </span>
            <div className="absolute inset-0 overflow-hidden rounded-full">
              {previous !== null && previous !== active && !reduced && items[previous] ? (
                <HintLabel active={false} anchored={false} index={previous} item={items[previous]} travel={travel} />
              ) : null}
              {active === null ? null : (
                <HintLabel active anchored={reduced} index={active} item={item} travel={travel} />
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}
