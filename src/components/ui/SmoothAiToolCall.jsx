import { ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const EASE_LINEAR = [0, 0, 1, 1];
const BADGE_VIEWBOX = 24;
const BADGE_CENTER = BADGE_VIEWBOX / 2;
const RING_RADIUS = 8;
const CHECK_PATH = 'M 8.5 12.2 L 11 14.8 L 15.8 9.6';
const CROSS_PATHS = ['M 9 9 L 15 15', 'M 15 9 L 9 15'];
const SPIN_SECONDS = 0.9;
const PENDING_PULSE_SECONDS = 1.6;

const STATUS_LABEL = {
  error: 'Failed',
  pending: 'Queued',
  running: 'Running',
  success: 'Done',
};

const cx = (...args) => args.filter(Boolean).join(' ');

const AIToolCallBadge = ({ status, shouldReduceMotion }) => {
  const isRunning = status === 'running';
  const isPending = status === 'pending';

  const ringColor = (() => {
    if (status === 'success') return 'var(--component-accent)';
    if (status === 'error') return 'var(--text-primary)';
    return 'currentColor';
  })();

  return (
    <span className="relative flex size-5 shrink-0 items-center justify-center text-[var(--text-secondary)]">
      <svg
        aria-hidden="true"
        className="size-5 overflow-visible"
        viewBox={`0 0 ${BADGE_VIEWBOX} ${BADGE_VIEWBOX}`}
      >
        <motion.g
          animate={
            shouldReduceMotion || !isRunning ? undefined : { rotate: 360 }
          }
          style={{ transformBox: 'view-box', transformOrigin: 'center' }}
          transition={{
            duration: SPIN_SECONDS,
            ease: EASE_LINEAR,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          <motion.circle
            animate={{
              stroke: ringColor,
              strokeDasharray: isRunning ? '0.68 0.32' : '1 0',
              strokeOpacity:
                isPending && !shouldReduceMotion ? [0.35, 1, 0.35] : 1,
            }}
            cx={BADGE_CENTER}
            cy={BADGE_CENTER}
            fill="none"
            pathLength={1}
            r={RING_RADIUS}
            strokeLinecap="round"
            strokeWidth={2}
            transition={{
              stroke: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.25, ease: EASE_OUT },
              strokeDasharray: shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.25, ease: EASE_OUT },
              strokeOpacity: shouldReduceMotion
                ? { duration: 0 }
                : {
                    duration: PENDING_PULSE_SECONDS,
                    repeat: Number.POSITIVE_INFINITY,
                  },
            }}
          />
        </motion.g>

        <AnimatePresence initial={false}>
          {status === 'success' && (
            <motion.path
              animate={{ opacity: 1, pathLength: 1 }}
              d={CHECK_PATH}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              fill="none"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, pathLength: 1 }
                  : { opacity: 1, pathLength: 0 }
              }
              key="check"
              stroke={ringColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.2}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: EASE_OUT }
              }
            />
          )}
          {status === 'error' &&
            CROSS_PATHS.map((path, index) => (
              <motion.path
                animate={{ opacity: 1, pathLength: 1 }}
                d={path}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                fill="none"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, pathLength: 1 }
                    : { opacity: 1, pathLength: 0 }
                }
                key={path}
                stroke={ringColor}
                strokeLinecap="round"
                strokeWidth={2.2}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { delay: index * 0.06, duration: 0.16, ease: EASE_OUT }
                }
              />
            ))}
        </AnimatePresence>
      </svg>
    </span>
  );
};

/**
 * SmoothAiToolCall — collapsible tool invocation row with animated status ring.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiToolCall({
  args,
  className,
  defaultOpen = false,
  name = 'lookup_cat_archive',
  result,
  status = 'pending',
  summary,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const hasDetail = Boolean(args || result);

  return (
    <div
      className={cx(
        'w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
    >
      <button
        aria-expanded={hasDetail ? isOpen : undefined}
        className="flex min-h-10 w-full items-center gap-2.5 px-3 py-2 text-left outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] enabled:cursor-pointer enabled:hover:bg-[var(--sunken)] disabled:cursor-default"
        disabled={!hasDetail}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <AIToolCallBadge
          shouldReduceMotion={Boolean(shouldReduceMotion)}
          status={status}
        />

        <span className="min-w-0 flex-1">
          <span className="block truncate font-mono text-xs font-semibold text-[var(--text-primary)]">
            {name}
          </span>
        </span>

        {summary ? (
          <span className="shrink-0 text-xs text-[var(--text-secondary)]">
            {summary}
          </span>
        ) : null}
        <span className="sr-only">{STATUS_LABEL[status]}</span>

        {hasDetail && (
          <motion.span
            animate={{ rotate: isOpen ? 90 : 0 }}
            className="flex size-4 shrink-0 items-center justify-center text-[var(--text-secondary)]"
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
          >
            <ChevronRight aria-hidden="true" size={14} />
          </motion.span>
        )}
      </button>

      <AnimatePresence initial={false}>
        {isOpen && hasDetail ? (
          <motion.div
            animate={{ gridTemplateRows: '1fr', opacity: 1 }}
            className="grid overflow-hidden"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { gridTemplateRows: '0fr', opacity: 0 }
            }
            initial={
              shouldReduceMotion
                ? { gridTemplateRows: '1fr', opacity: 1 }
                : { gridTemplateRows: '0fr', opacity: 0 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    gridTemplateRows: { duration: 0.25, ease: EASE_OUT },
                    opacity: { duration: 0.18, ease: EASE_OUT },
                  }
            }
          >
            <div className="min-h-0 overflow-hidden">
              <div className="space-y-2 border-t border-[var(--border)] bg-[var(--sunken)] px-3 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
                {args ? (
                  <div>
                    <div className="mb-0.5 text-[10px] font-semibold text-[var(--text-subtle)] uppercase">
                      Args
                    </div>
                    <div className="text-[var(--text-primary)]">{args}</div>
                  </div>
                ) : null}
                {result ? (
                  <div>
                    <div className="mb-0.5 text-[10px] font-semibold text-[var(--text-subtle)] uppercase">
                      Result
                    </div>
                    <div className="text-[var(--text-primary)]">{result}</div>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
