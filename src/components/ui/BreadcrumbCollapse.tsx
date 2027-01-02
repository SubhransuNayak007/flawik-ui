import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, MoreHorizontal } from 'lucide-react';

export interface BreadcrumbCollapseProps {
  segments?: string[];
  onNavigate?: (segment: string, index: number) => void;
  className?: string;
}

const DEFAULT_SEGMENTS = ['Flawik', 'Components', 'Cards', 'Interactive', 'Depth', 'Tilted Depth Card'];

export default function BreadcrumbCollapse({
  segments = DEFAULT_SEGMENTS,
  onNavigate,
  className = '',
}: BreadcrumbCollapseProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(segments.length - 1);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const visible = segments.slice(0, current + 1);
  const shouldCollapse = visible.length > 3;
  const hidden = shouldCollapse ? visible.slice(1, visible.length - 2) : [];
  const tail = shouldCollapse ? visible.slice(visible.length - 2) : visible.slice(1);

  const jump = (idx: number) => {
    setCurrent(idx);
    setOpen(false);
    onNavigate?.(segments[idx], idx);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <nav
        aria-label="Breadcrumb"
        className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] ${className}`}
      >
        <button
          type="button"
          onClick={() => jump(0)}
          className="rounded px-1.5 py-0.5 text-[var(--text-secondary)] outline-none transition-colors hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {visible[0]}
        </button>

        {shouldCollapse && (
          <>
            <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
            <div ref={popRef} className="relative">
              <button
                type="button"
                aria-expanded={open}
                aria-label="Show collapsed folders"
                onClick={() => setOpen((v) => !v)}
                className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              </button>
              {open && (
                <div className="absolute left-0 top-full z-20 mt-2 min-w-[140px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
                  {hidden.map((seg, i) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => jump(i + 1)}
                      className="block w-full rounded-lg px-2.5 py-1.5 text-left text-[12px] font-semibold text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                    >
                      {seg}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {tail.map((seg, i) => {
          const realIdx = shouldCollapse ? visible.length - 2 + i : i + 1;
          const isLast = realIdx === visible.length - 1;
          return (
            <React.Fragment key={`${seg}-${realIdx}`}>
              <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
              <button
                type="button"
                aria-current={isLast ? 'page' : undefined}
                onClick={() => jump(realIdx)}
                className={`rounded px-1.5 py-0.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  isLast
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {seg}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {current < segments.length - 1 && (
        <button
          type="button"
          onClick={() => setCurrent(segments.length - 1)}
          className="text-[12px] font-semibold text-[var(--component-accent,#007aff)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Restore full path
        </button>
      )}
    </div>
  );
}
