import { Check, Copy } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const TRAVEL_PX = 24;
const COPIED_RESET_MS = 1600;
const PANES = ['preview', 'code'];

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothAiArtifact — preview/code switcher frame for AI-generated output.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiArtifact({
  className,
  code,
  copyText,
  defaultPane = 'preview',
  preview,
  title = 'Artifact',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [pane, setPane] = useState(defaultPane);
  const [hasCopied, setHasCopied] = useState(false);
  const indicatorId = useId();

  const available = PANES.filter((candidate) =>
    candidate === 'preview' ? Boolean(preview) : Boolean(code),
  );

  useEffect(() => {
    if (!hasCopied) return;
    const timeout = setTimeout(() => setHasCopied(false), COPIED_RESET_MS);
    return () => clearTimeout(timeout);
  }, [hasCopied]);

  const copy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setHasCopied(true);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  const direction = pane === 'code' ? 1 : -1;

  return (
    <div
      className={cx(
        'w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-2.5 py-1.5">
        <span className="min-w-0 truncate px-1 text-xs font-semibold text-[var(--text-primary)]">
          {title}
        </span>

        {available.length > 1 && (
          <div
            aria-label="Artifact view"
            className="ml-auto flex items-center gap-0.5 rounded-lg bg-[var(--sunken)] p-0.5"
            role="tablist"
          >
            {available.map((candidate) => (
              <button
                aria-selected={pane === candidate}
                className={cx(
                  'relative min-h-7 cursor-pointer rounded-md px-2.5 text-xs font-semibold capitalize outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
                  pane === candidate
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
                key={candidate}
                onClick={() => setPane(candidate)}
                role="tab"
                type="button"
              >
                {pane === candidate && (
                  <motion.span
                    className="absolute inset-0 rounded-md bg-[var(--surface)] shadow-xs"
                    layoutId={`${indicatorId}-indicator`}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT
                    }
                  />
                )}
                <span className="relative">{candidate}</span>
              </button>
            ))}
          </div>
        )}

        {copyText ? (
          <button
            aria-label={hasCopied ? 'Copied' : 'Copy'}
            className={cx(
              'grid size-7 cursor-pointer place-items-center rounded-md outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
              available.length > 1 ? '' : 'ml-auto',
              hasCopied
                ? 'text-[var(--component-accent)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
            onClick={copy}
            type="button"
          >
            {hasCopied ? (
              <Check aria-hidden="true" size={13} />
            ) : (
              <Copy aria-hidden="true" size={13} />
            )}
          </button>
        ) : null}
      </div>

      <div className="relative overflow-hidden">
        <AnimatePresence custom={direction} initial={false} mode="wait">
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            custom={direction}
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, x: -direction * TRAVEL_PX }
            }
            initial={
              shouldReduceMotion
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: direction * TRAVEL_PX }
            }
            key={pane}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.2, ease: EASE_OUT }
            }
          >
            {pane === 'preview' ? (
              <div className="p-3">{preview}</div>
            ) : (
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                {code}
              </pre>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
