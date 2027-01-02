import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Move, Play, X, MoreHorizontal } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive twin for aheze/Popovers (SwiftUI):
 * floating draggable picture-in-picture popover & expandable overlay window.
 */
export default function FloatingPopoverTwin({ platform = 'ios', dark = false }) {
  const boundsRef = useRef(null);
  const [pipOpen, setPipOpen] = useState(true);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Popovers">
      <div ref={boundsRef} className="relative flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setPopoverOpen((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-1.5 text-[11.5px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <MoreHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Toggle popover
          </button>
          <button
            type="button"
            onClick={() => setPipOpen(true)}
            className="cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
            style={{ backgroundColor: 'var(--m-accent-fill)', color: 'var(--neutral-0)' }}
          >
            {pipOpen ? 'PiP active' : 'Show PiP'}
          </button>
        </div>

        {/* Anchored menu popover */}
        <AnimatePresence>
          {popoverOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -4 }}
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              className={`z-20 w-[200px] border border-[var(--m-border)] p-3 shadow-[var(--shadow-lg)] ${
                isIos ? 'rounded-[20px]' : 'rounded-[14px]'
              }`}
              style={{
                backgroundColor: dark ? 'var(--neutral-900)' : 'var(--neutral-0)',
              }}
            >
              <p className="text-[12px] font-semibold">Anchored overlay</p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--m-muted)]">
                Tracks source frame with spring presentation and dismiss gestures.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-auto text-center text-[10.5px] text-[var(--m-muted)]">
          Drag the floating window anywhere inside the screen.
        </p>

        {/* Draggable PiP floating popover window */}
        <AnimatePresence>
          {pipOpen && (
            <motion.div
              drag
              dragConstraints={boundsRef}
              dragElastic={0.14}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className={`absolute bottom-12 right-3.5 z-30 flex w-[132px] cursor-grab flex-col gap-2 border border-[var(--m-border)] p-2.5 shadow-[var(--shadow-xl)] active:cursor-grabbing ${
                isIos ? 'rounded-[20px]' : 'rounded-[16px]'
              }`}
              style={{
                backgroundColor: dark ? 'var(--neutral-900)' : 'var(--neutral-0)',
              }}
            >
              <div className="flex items-center justify-between">
                <Move className="h-3 w-3 text-[var(--m-muted)]" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setPipOpen(false)}
                  aria-label="Close floating window"
                  className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-[var(--m-surface)]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
              <div
                className="flex h-14 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--m-accent-fill)', color: 'var(--neutral-0)' }}
              >
                <Play className="h-5 w-5" fill="currentColor" aria-hidden="true" />
              </div>
              <span className="truncate text-[10.5px] font-semibold">PiP Popover</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
