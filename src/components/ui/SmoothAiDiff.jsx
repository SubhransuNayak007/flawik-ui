import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const LINE_STAGGER = 0.02;
const WIPE_DURATION = 0.28;
const FLASH_DURATION = 0.35;

const PREFIX = {
  added: '+',
  context: ' ',
  removed: '-',
};

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothAiDiff — proposed code edit with wipe-in added lines and accept/reject controls.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiDiff({
  className,
  lines = [],
  onAccept,
  onReject,
  title,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [decision, setDecision] = useState(null);

  const accept = () => {
    setDecision('accepted');
    onAccept?.();
  };

  const reject = () => {
    setDecision('rejected');
    onReject?.();
  };

  const added = lines.filter((line) => line.kind === 'added').length;
  const removed = lines.filter((line) => line.kind === 'removed').length;

  return (
    <motion.div
      className={cx(
        'relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
      layout={!shouldReduceMotion}
      transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
    >
      {decision && !shouldReduceMotion ? (
        <motion.div
          animate={{ opacity: 0 }}
          aria-hidden="true"
          className={cx(
            'pointer-events-none absolute inset-0',
            decision === 'accepted'
              ? 'bg-[var(--component-accent)]/12'
              : 'bg-[var(--sunken)]',
          )}
          initial={{ opacity: 1 }}
          key={decision}
          transition={{ duration: FLASH_DURATION, ease: EASE_OUT }}
        />
      ) : null}

      <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2">
        {title ? (
          <span className="min-w-0 truncate font-mono text-xs text-[var(--text-primary)]">
            {title}
          </span>
        ) : null}
        <span className="ml-auto flex shrink-0 items-center gap-1.5 text-xs font-semibold tabular-nums">
          <span className="text-[var(--component-accent)]">+{added}</span>
          <span className="text-[var(--text-subtle)]">-{removed}</span>
        </span>
      </div>

      <AnimatePresence initial={false}>
        {decision !== 'rejected' && (
          <motion.div
            className="overflow-hidden"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }
            }
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
          >
            <pre className="overflow-x-auto py-1 font-mono text-xs leading-relaxed">
              {lines.map((line, index) => (
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { clipPath: 'inset(0 0% 0 0)' }
                  }
                  className={cx(
                    'flex gap-3 px-3',
                    line.kind === 'added' && 'bg-[var(--component-accent)]/10',
                    line.kind === 'removed' && 'bg-[var(--sunken)] opacity-70',
                  )}
                  initial={
                    line.kind === 'added' && !shouldReduceMotion
                      ? { clipPath: 'inset(0 100% 0 0)' }
                      : false
                  }
                  key={index}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          delay: index * LINE_STAGGER,
                          duration: WIPE_DURATION,
                          ease: EASE_OUT,
                        }
                  }
                >
                  {line.number !== undefined && (
                    <span className="w-6 shrink-0 select-none text-right text-[var(--text-subtle)] tabular-nums">
                      {line.number}
                    </span>
                  )}
                  <span
                    className={cx(
                      'w-2 shrink-0 select-none font-semibold',
                      line.kind === 'added' && 'text-[var(--component-accent)]',
                      line.kind === 'removed' && 'text-[var(--text-subtle)]',
                      line.kind === 'context' && 'text-[var(--text-subtle)]',
                    )}
                  >
                    {PREFIX[line.kind]}
                  </span>
                  <span
                    className={cx(
                      'whitespace-pre text-[var(--text-primary)]',
                      line.kind === 'removed' && 'line-through',
                    )}
                  >
                    {line.content}
                  </span>
                </motion.div>
              ))}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>

      {(onAccept || onReject) && !decision && (
        <div className="flex items-center justify-end gap-2 border-t border-[var(--border)] px-3 py-2">
          {onReject ? (
            <button
              className="cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              onClick={reject}
              type="button"
            >
              Reject
            </button>
          ) : null}
          {onAccept ? (
            <button
              className="cursor-pointer rounded-md bg-[var(--text-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-inverse)] outline-none transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              onClick={accept}
              type="button"
            >
              Accept
            </button>
          ) : null}
        </div>
      )}

      {decision ? (
        <motion.p
          animate={{ opacity: 1 }}
          className="border-t border-[var(--border)] px-3 py-2 text-xs text-[var(--text-secondary)] capitalize"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.2, ease: EASE_OUT }
          }
        >
          {decision}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
