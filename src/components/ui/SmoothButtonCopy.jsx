import { Check, Copy, LoaderCircle, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DURATION_INSTANT = { duration: 0 };
const SPRING_SNAPPY = { type: 'spring', bounce: 0, duration: 0.2 };

const labels = {
  error: 'Copy failed. Try again',
  idle: 'Copy',
  loading: 'Copying...',
  success: 'Copied',
};

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothButtonCopy — pill icon button that morphs through idle, loading, copied, and error states.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothButtonCopy({
  onCopy,
  onClick,
  idleIcon = <Copy size={16} />,
  loadingIcon = <LoaderCircle className="motion-safe:animate-spin" size={16} />,
  successIcon = <Check size={16} />,
  errorIcon = <RotateCcw size={16} />,
  className,
  duration = 2000,
  loadingDuration = 180,
  disabled = false,
  text,
  type = 'button',
  'aria-label': accessibleName = labels.idle,
  'aria-disabled': ariaDisabled,
  ...props
}) {
  const [state, setState] = useState('idle');
  const reduce = useReducedMotion();
  const requestId = useRef(0);
  const pending = useRef(false);
  const timer = useRef(null);
  const blocked = disabled || ariaDisabled === true || ariaDisabled === 'true';

  useEffect(
    () => () => {
      requestId.current += 1;
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    pending.current = true;
    const request = ++requestId.current;
    const started = performance.now();
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    setState('loading');
    try {
      if (onCopy) {
        await onCopy();
      } else if (text === undefined) {
        throw new Error('Provide text or onCopy');
      } else {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      if (request === requestId.current) {
        pending.current = false;
        setState('error');
      }
      return;
    }
    if (request !== requestId.current) return;
    const finish = () => {
      pending.current = false;
      setState('success');
      timer.current = setTimeout(() => setState('idle'), Math.max(0, duration));
    };
    const remaining = loadingDuration - (performance.now() - started);
    if (!reduce && remaining > 0) {
      timer.current = setTimeout(finish, remaining);
    } else {
      finish();
    }
  };

  const icon = {
    error: errorIcon,
    idle: idleIcon,
    loading: loadingIcon,
    success: successIcon,
  }[state];

  return (
    <>
      <button
        {...props}
        aria-disabled={state === 'loading' || blocked || undefined}
        aria-label={state === 'idle' ? accessibleName : labels[state]}
        className={cx(
          'grid size-9 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] p-0 outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50',
          state === 'success' && 'text-[var(--component-accent)]',
          state === 'error' && 'text-[var(--text-primary)]',
          state === 'idle' && 'text-[var(--text-secondary)]',
          className,
        )}
        disabled={disabled}
        onClick={async (event) => {
          if (blocked || pending.current) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
          if (!event.defaultPrevented) {
            await copy();
          }
        }}
        type={type}
      >
        <span
          aria-hidden="true"
          className="relative grid size-5 place-items-center"
        >
          <AnimatePresence initial={false}>
            <motion.span
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute inset-0 grid place-items-center"
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 9 }}
              initial={
                reduce ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: -9 }
              }
              key={state}
              transition={reduce ? DURATION_INSTANT : SPRING_SNAPPY}
            >
              {icon}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
      <span className="sr-only" role="status">
        {state === 'idle' ? '' : labels[state]}
      </span>
    </>
  );
}
