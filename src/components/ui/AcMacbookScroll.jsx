import React from 'react';
import { Cat } from 'lucide-react';

/**
 * AcMacbookScroll — Interactive laptop frame whose screen lid unfolds via
 * CSS 3D rotateX linked to a normalized reveal progress [0..1].
 */
export default function AcMacbookScroll({
  progress = 0.75,
  title = 'Flawik Studio',
  children,
  className = '',
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  // Closed (-78deg) to open (0deg)
  const lidAngle = -78 * (1 - clamped);

  return (
    <div
      className={`flex w-full flex-col items-center justify-center py-6 ${className}`}
      style={{ perspective: '1200px' }}
    >
      {/* Screen Lid */}
      <div
        className="relative w-full max-w-[340px] origin-bottom rounded-t-2xl border-2 border-[var(--border-strong)] bg-[var(--sunken)] p-2.5 shadow-lg transition-transform duration-150 ease-out"
        style={{
          transform: `rotateX(${lidAngle}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-[var(--border-strong)]" />
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
          {children || (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  {title}
                </span>
                <Cat className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                Biscuit inspected 14 layout tokens and approved the monochrome shelf spacing.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {['SF Pro', '007AFF', '98 fps'].map((item) => (
                  <div
                    key={item}
                    className="rounded-md border border-[var(--border)] bg-[var(--elevated)] px-2 py-1.5 text-center text-[10px] font-semibold text-[var(--text-primary)]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Laptop Base */}
      <div className="relative h-4 w-full max-w-[376px] rounded-b-xl border border-t-0 border-[var(--border-strong)] bg-[var(--elevated)] shadow-md">
        <div className="mx-auto h-1 w-14 rounded-b-md bg-[var(--border-strong)]" />
      </div>
    </div>
  );
}
