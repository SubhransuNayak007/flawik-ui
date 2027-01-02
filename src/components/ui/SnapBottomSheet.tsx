import React, { useState } from 'react';
import { motion } from 'framer-motion';

export type SheetDetent = 'peek' | 'half' | 'full';

export interface SnapBottomSheetProps {
  className?: string;
}

const DETENT_Y: Record<SheetDetent, number> = {
  peek: 196,
  half: 112,
  full: 24,
};

export default function SnapBottomSheet({ className = '' }: SnapBottomSheetProps) {
  const [detent, setDetent] = useState<SheetDetent>('half');

  const onDragEnd = (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
    const projected = DETENT_Y[detent] + info.offset.y + info.velocity.y * 0.14;
    const entries = Object.entries(DETENT_Y) as [SheetDetent, number][];
    entries.sort((a, b) => Math.abs(a[1] - projected) - Math.abs(b[1] - projected));
    setDetent(entries[0][0]);
  };

  return (
    <div className={`relative h-72 w-full max-w-sm overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}>
      <div className="flex items-center justify-between p-4">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">Cat shelf map</span>
        <div className="flex gap-1">
          {(['peek', 'half', 'full'] as SheetDetent[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDetent(d)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                detent === d
                  ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        drag="y"
        dragConstraints={{ top: DETENT_Y.full, bottom: DETENT_Y.peek }}
        dragElastic={0.12}
        onDragEnd={onDragEnd}
        animate={{ y: DETENT_Y[detent] }}
        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
        className="absolute inset-x-0 top-0 h-72 rounded-t-3xl border-t border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-2xl touch-none"
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[var(--border-strong)]" />
        <div className="flex items-center justify-between">
          <h4 className="text-[16px] font-semibold text-[var(--text-primary)]">Sunbeam Notes</h4>
          <span className="text-[11px] font-semibold capitalize text-[var(--component-accent,#007aff)]">
            {detent}
          </span>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {['West window sill warms at 09:30', 'Bookshelf tier 2 cleared for Mochi', 'Keyboard cover installed'].map(
            (line) => (
              <div
                key={line}
                className="rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-2 text-[12px] text-[var(--text-primary)]"
              >
                {line}
              </div>
            )
          )}
        </div>
      </motion.div>
    </div>
  );
}
