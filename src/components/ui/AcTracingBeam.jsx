import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AcTracingBeam — Vertical editorial progress track with a glowing dot and
 * stroke tracing scroll depth beside content sections.
 */
export default function AcTracingBeam({
  children,
  scrollContainerRef,
  className = '',
}) {
  const [progress, setProgress] = useState(0);
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const target = scrollContainerRef?.current || window;

    const update = () => {
      const container = scrollContainerRef?.current;
      if (container) {
        const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
        setProgress(Math.max(0, Math.min(1, container.scrollTop / maxScroll)));
      } else {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        setProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
      }
    };

    update();
    target.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      target.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [scrollContainerRef]);

  return (
    <div className={`relative flex gap-4 ${className}`}>
      {/* Vertical beam rail */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className="relative flex w-5 shrink-0 flex-col items-center pt-1"
      >
        <div className="h-3 w-3 rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--surface)] p-0.5 shadow-sm">
          <div className="h-full w-full rounded-full bg-[var(--component-accent,#007aff)]" />
        </div>

        <div className="relative mt-1 w-0.5 flex-1 overflow-hidden rounded-full bg-[var(--border)]">
          <motion.div
            className="h-full w-full origin-top rounded-full"
            style={{
              background:
                'linear-gradient(to bottom, var(--component-accent,#007aff), var(--text-primary))',
            }}
            animate={{ scaleY: Math.max(0.08, progress) }}
            transition={reduceMotion ? { duration: 0.01 } : { duration: 0.12 }}
          />
        </div>
      </div>

      {/* Editorial content */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
