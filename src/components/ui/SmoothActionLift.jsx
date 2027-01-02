import { Plus } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';

const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const veilTransition = { duration: 0.18, ease: EASE_OUT };
const tileTransition = { type: 'spring', bounce: 0, duration: 0.24 };
const step = 0.035;

const cx = (...args) => args.filter(Boolean).join(' ');

function dismissOnEscape(event, dismiss) {
  if (!event.defaultPrevented && event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    dismiss();
  }
}

function ActionTray({ actions, id, label, onDismiss, onPick, reduced }) {
  const panel = useRef(null);
  const isPresent = useIsPresent();

  useEffect(() => {
    panel.current?.querySelector('button:not(:disabled)')?.focus();
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      inert={!isPresent ? '' : undefined}
    >
      <motion.button
        animate={{ opacity: 1 }}
        aria-hidden="true"
        aria-label="Dismiss actions"
        className="pointer-events-auto absolute inset-0 cursor-default rounded-[inherit] bg-[var(--bg)]/70 backdrop-blur-md"
        exit={{ opacity: 0 }}
        initial={reduced ? false : { opacity: 0 }}
        onClick={onDismiss}
        tabIndex={-1}
        transition={reduced ? DURATION_INSTANT : veilTransition}
        type="button"
      />

      <section
        aria-label={label}
        className="absolute inset-x-3 top-16 bottom-3 grid auto-rows-min grid-cols-2 gap-2 overflow-auto overscroll-contain p-1 sm:inset-x-5 sm:grid-cols-4"
        data-action-lift-tray=""
        id={id}
        ref={panel}
      >
        {actions.map((action, index) => (
          <motion.button
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto flex aspect-[1.25] min-h-20 min-w-0 cursor-pointer flex-col items-start justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-start text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--surface)] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] active:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-50 sm:aspect-[0.86] sm:p-4"
            disabled={action.disabled}
            exit={{
              opacity: 0,
              transition: reduced ? DURATION_INSTANT : veilTransition,
              y: reduced ? 0 : 10,
            }}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            key={action.value}
            onClick={() => onPick(action.value)}
            onKeyDown={(event) => dismissOnEscape(event, onDismiss)}
            transition={
              reduced
                ? DURATION_INSTANT
                : { ...tileTransition, delay: Math.min(index, 6) * step }
            }
            type="button"
          >
            {action.icon == null ? null : (
              <span aria-hidden="true" className="mb-auto flex text-[var(--text-secondary)] [&_svg]:size-4">
                {action.icon}
              </span>
            )}
            <span className="mt-auto max-w-[12ch] break-words text-sm leading-tight font-semibold">
              {action.label}
            </span>
          </motion.button>
        ))}
      </section>
    </div>
  );
}

/**
 * SmoothActionLift — floating plus trigger that lifts a staggered action tray over content.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothActionLift({
  actions = [],
  children,
  className,
  label = 'Quick actions',
  onAction,
  ...props
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion() === true;
  const id = useId();
  const trigger = useRef(null);
  const available = actions.some((action) => !action.disabled);
  const expanded = open && available;

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      {...props}
      className={cx(
        'relative isolate min-h-72 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
    >
      <div inert={expanded ? '' : undefined}>{children}</div>
      <button
        aria-controls={expanded ? id : undefined}
        aria-expanded={expanded}
        aria-label={expanded ? `Close ${label.toLowerCase()}` : label}
        className={cx(
          'absolute top-3 left-1/2 z-20 grid size-11 -translate-x-1/2 cursor-pointer place-items-center rounded-full border border-[var(--border)] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-not-allowed disabled:opacity-50',
          expanded
            ? 'bg-[var(--text-primary)] text-[var(--text-inverse)]'
            : 'bg-[var(--elevated)] text-[var(--text-primary)] hover:bg-[var(--sunken)]',
        )}
        disabled={!available}
        onClick={() => {
          if (expanded) {
            close();
          } else {
            setOpen(true);
          }
        }}
        onKeyDown={(event) => {
          if (expanded) {
            dismissOnEscape(event, close);
          }
        }}
        ref={trigger}
        type="button"
      >
        <motion.span
          animate={{ rotate: expanded ? 45 : 0 }}
          className="flex"
          initial={false}
          transition={reduced ? DURATION_INSTANT : tileTransition}
        >
          <Plus aria-hidden="true" size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {expanded ? (
          <ActionTray
            actions={actions}
            id={id}
            key="tray"
            label={label}
            onDismiss={close}
            onPick={(value) => {
              close();
              onAction?.(value);
            }}
            reduced={reduced}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
