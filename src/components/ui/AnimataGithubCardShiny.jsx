import React, { useCallback, useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function useMousePosition(ref, callback) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const handleMouseMove = (event) => {
      const rect = el.getBoundingClientRect();
      callback({ x: event.clientX - rect.left, y: event.clientY - rect.top });
    };
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [ref, callback]);
}

const DEFAULT_STEPS = [
  { title: 'Index catalog', time: '1m 20s' },
  { title: 'Verify tokens', time: '2m 10s' },
  { title: 'Publish archive', time: '1m 30s' },
];

/**
 * AnimataGithubCardShiny — workflow status card with a pointer-tracking radial sheen.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGithubCardShiny({ className, steps = DEFAULT_STEPS }) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);

  const update = useCallback(({ x, y }) => {
    if (!overlayRef.current) return;
    const { width, height } = overlayRef.current.getBoundingClientRect();
    overlayRef.current.style.setProperty('--x', `${x - width / 2}px`);
    overlayRef.current.style.setProperty('--y', `${y - height / 2}px`);
  }, []);

  useMousePosition(containerRef, update);

  return (
    <div
      ref={containerRef}
      className={cn(
        'group/shiny relative w-96 max-w-full overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--text-primary)] p-6 text-[var(--text-inverse)] shadow-lg',
        className,
      )}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-0 h-56 w-56 rounded-full bg-white opacity-0 blur-3xl transition-opacity duration-300 group-hover/shiny:opacity-15"
        style={{ transform: 'translate(var(--x, 0px), var(--y, 0px))' }}
      />

      <div className="relative z-10 text-sm font-semibold">
        catalog-sync.yml
        <div className="text-xs font-normal opacity-65">on: push</div>
      </div>

      <div className="relative z-10 mt-8 flex w-full flex-col gap-2.5 rounded-lg border border-white/10 bg-white/10 p-4">
        {steps.map((step) => (
          <div className="flex w-full items-center gap-2.5" key={step.title}>
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
            <strong className="text-sm font-semibold">{step.title}</strong>
            <span className="ml-auto shrink-0 text-xs tabular-nums opacity-75">{step.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
