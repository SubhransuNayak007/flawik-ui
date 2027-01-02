import { ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const AUTO_COLLAPSE_DELAY_MS = 600;
const MS_PER_SECOND = 1000;
const SHIMMER_SECONDS = 1.8;

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothAiReasoning — collapsible reasoning trace that shimmers while streaming.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiReasoning({
  children,
  className,
  collapseWhenDone = true,
  defaultOpen,
  duration,
  isStreaming = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(defaultOpen ?? isStreaming);
  const [isUserControlled, setIsUserControlled] = useState(false);

  const startedAtRef = useRef(null);
  const [measuredSeconds, setMeasuredSeconds] = useState(null);

  useEffect(() => {
    if (isStreaming) {
      startedAtRef.current = Date.now();
      setMeasuredSeconds(null);
      if (!isUserControlled) {
        setIsOpen(true);
      }
      return;
    }
    if (startedAtRef.current !== null) {
      setMeasuredSeconds((Date.now() - startedAtRef.current) / MS_PER_SECOND);
      startedAtRef.current = null;
    }
  }, [isStreaming, isUserControlled]);

  useEffect(() => {
    if (isStreaming || !collapseWhenDone || isUserControlled) return;
    const timeout = setTimeout(() => setIsOpen(false), AUTO_COLLAPSE_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [collapseWhenDone, isStreaming, isUserControlled]);

  const seconds = duration ?? measuredSeconds;
  const summary = (() => {
    if (isStreaming) return 'Thinking';
    if (seconds !== null) return `Thought for ${seconds.toFixed(1)}s`;
    return 'Reasoning';
  })();

  return (
    <div className={cx('w-full', className)}>
      <button
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg py-1 text-left text-sm text-[var(--text-secondary)] outline-none transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        onClick={() => {
          setIsUserControlled(true);
          setIsOpen((current) => !current);
        }}
        type="button"
      >
        <motion.span
          animate={{ rotate: isOpen ? 90 : 0 }}
          className="flex size-4 items-center justify-center"
          transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
        >
          <ChevronRight aria-hidden="true" size={14} />
        </motion.span>

        {isStreaming && !shouldReduceMotion ? (
          <span
            className="bg-[length:200%_100%] bg-clip-text font-semibold text-transparent"
            style={{
              animation: `ai-reasoning-shimmer ${SHIMMER_SECONDS}s linear infinite`,
              backgroundImage:
                'linear-gradient(90deg, var(--text-secondary) 35%, var(--text-primary) 50%, var(--text-secondary) 65%)',
            }}
          >
            {summary}
          </span>
        ) : (
          <span className="font-semibold">{summary}</span>
        )}
      </button>

      <style>{`
        @keyframes ai-reasoning-shimmer {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }
      `}</style>

      <AnimatePresence initial={false}>
        {isOpen ? (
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
              <div className="mt-1 ml-[7px] border-l border-[var(--border)] pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {children}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
