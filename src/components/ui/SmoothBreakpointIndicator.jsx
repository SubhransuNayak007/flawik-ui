import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const DURATION_INSTANT = { duration: 0 };
const SPRING_SNAPPY = { type: 'spring', bounce: 0, duration: 0.2 };
const STORAGE_KEY = 'smoothui:breakpoint-indicator:visible';
const DEFAULT_HOTKEY = 'b';
const DEFAULT_POSITION = 'bottom-left';
const BASE_BREAKPOINT_NAME = 'base';
const RULER_MIN_PERCENT = 0;
const RULER_MAX_PERCENT = 100;

const DEFAULT_BREAKPOINTS = [
  { min: 640, name: 'sm' },
  { min: 768, name: 'md' },
  { min: 1024, name: 'lg' },
  { min: 1280, name: 'xl' },
  { min: 1536, name: '2xl' },
];

const POSITION_CLASSES = {
  'bottom-left': 'bottom-3 left-3',
  'bottom-right': 'bottom-3 right-3',
  'top-left': 'top-3 left-3',
  'top-right': 'top-3 right-3',
};

const cx = (...args) => args.filter(Boolean).join(' ');

const readStoredVisibility = () => {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === null ? true : stored === 'true';
  } catch {
    return true;
  }
};

const getActiveBreakpoint = (breakpoints, width) => {
  let active = { min: 0, name: BASE_BREAKPOINT_NAME };
  for (const candidate of breakpoints) {
    if (width < candidate.min) return { active, next: candidate };
    active = candidate;
  }
  return { active, next: null };
};

const clampPercent = (value) =>
  Math.min(RULER_MAX_PERCENT, Math.max(RULER_MIN_PERCENT, value));

/**
 * SmoothBreakpointIndicator — floating viewport breakpoint pill with optional ruler and hotkey toggle.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBreakpointIndicator({
  breakpoints = DEFAULT_BREAKPOINTS,
  className,
  enabled = true,
  fixed = true,
  hotkey = DEFAULT_HOTKEY,
  position = DEFAULT_POSITION,
  showRuler = false,
  showSize = true,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [size, setSize] = useState();
  const [visible, setVisible] = useState(undefined);

  const ordered = useMemo(
    () =>
      [...breakpoints]
        .filter(({ min }) => Number.isFinite(min) && min >= 0)
        .sort((a, b) => a.min - b.min),
    [breakpoints],
  );
  const labelSize = Math.max(
    BASE_BREAKPOINT_NAME.length,
    ...ordered.map(({ name }) => name.length),
  );

  useEffect(() => {
    if (!enabled) return;
    setVisible(readStoredVisibility());
    let frame = 0;
    const measure = () => {
      frame = 0;
      const { clientHeight: height, clientWidth: width } =
        document.documentElement;
      setSize((previous) =>
        previous?.height === height && previous.width === width
          ? previous
          : { height, width },
      );
    };
    const observer = new ResizeObserver(() => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    });
    observer.observe(document.documentElement);
    measure();
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const normalizedHotkey = hotkey.toLowerCase();
    const handleKeyDown = (event) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.altKey ||
        event.shiftKey ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== normalizedHotkey ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest('input, textarea, select')))
      ) {
        return;
      }
      event.preventDefault();
      const next = !visible;
      setVisible(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors.
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, hotkey, visible]);

  if (!(enabled && visible && size)) return null;

  const { height, width } = size;
  const { active, next } = getActiveBreakpoint(ordered, width);
  const rulerPercent = next
    ? clampPercent(((width - active.min) / (next.min - active.min)) * 100)
    : RULER_MAX_PERCENT;
  const remainingPx = next ? Math.max(0, next.min - width) : 0;

  return (
    <div
      className={cx(
        'z-50 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-xs text-[var(--text-primary)] tabular-nums shadow-sm',
        fixed ? 'fixed' : 'absolute',
        POSITION_CLASSES[position],
        className,
      )}
    >
      <span className="sr-only" role="status">
        Current breakpoint {active.name}
      </span>
      <div
        aria-hidden="true"
        className="relative grid h-6 place-items-center overflow-hidden rounded-full bg-[var(--sunken)] px-2"
        style={{ width: `calc(${labelSize}ch + 1rem)` }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            className="inline-block font-semibold tracking-wide uppercase"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: -8 }
            }
            initial={
              shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            key={active.name}
            transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
          >
            {active.name}
          </motion.span>
        </AnimatePresence>
      </div>

      {showSize ? (
        <span className="text-[var(--text-secondary)]">
          {width} × {height}
        </span>
      ) : null}

      {showRuler ? (
        <div aria-hidden="true" className="flex items-center gap-1.5">
          <div className="h-1 w-12 overflow-hidden rounded-full bg-[var(--sunken)]">
            <motion.div
              animate={{ scaleX: rulerPercent / 100 }}
              className="h-full w-full origin-left bg-[var(--component-accent)] rtl:origin-right"
              initial={false}
              transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
            />
          </div>
          {next ? (
            <span className="text-[var(--text-secondary)]">{remainingPx}px</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
