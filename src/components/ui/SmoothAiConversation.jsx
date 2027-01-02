import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const BOTTOM_THRESHOLD_PX = 48;

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothAiConversation — auto-pinned chat scroll container that yields when the user scrolls up.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiConversation({
  children,
  className,
  contentKey,
}) {
  const shouldReduceMotion = useReducedMotion();
  const viewportRef = useRef(null);
  const [isPinned, setIsPinned] = useState(true);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const distance =
      viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;
    setIsPinned(distance <= BOTTOM_THRESHOLD_PX);
  }, []);

  const scrollToBottom = useCallback((behavior) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    if (typeof viewport.scrollTo === 'function') {
      viewport.scrollTo({ behavior, top: viewport.scrollHeight });
    } else {
      viewport.scrollTop = viewport.scrollHeight;
    }
    setIsPinned(true);
  }, []);

  useLayoutEffect(() => {
    if (isPinned) {
      scrollToBottom(shouldReduceMotion ? 'auto' : 'smooth');
    }
  }, [contentKey, isPinned, scrollToBottom, shouldReduceMotion]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(measure);
    for (const child of Array.from(viewport.children)) {
      observer.observe(child);
    }
    return () => observer.disconnect();
  }, [measure]);

  return (
    <div className={cx('relative min-h-0 w-full', className)}>
      <div
        className="h-full overflow-y-auto overscroll-contain"
        onScroll={measure}
        ref={viewportRef}
      >
        {children}
      </div>

      <AnimatePresence initial={false}>
        {!isPinned && (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute inset-x-0 bottom-3 mx-auto w-fit"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            initial={
              shouldReduceMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
          >
            <button
              aria-label="Jump to latest"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 py-1.5 pr-3 pl-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-sm backdrop-blur outline-none focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              onClick={() =>
                scrollToBottom(shouldReduceMotion ? 'auto' : 'smooth')
              }
              type="button"
            >
              <ArrowDown aria-hidden="true" size={13} />
              Jump to latest
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
