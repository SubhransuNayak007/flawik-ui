import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, ZoomOut, Eye, RotateCcw } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive twin for saket/telephoto (Jetpack Compose):
 * pan/zoom media gestures with double-tap, zoom slider & transient peek overlay.
 */
export default function TelephotoZoomTwin({ platform = 'android', dark = false }) {
  const [zoom, setZoom] = useState(1);
  const [peek, setPeek] = useState(false);
  const isIos = platform === 'ios';

  const cycle = () => setZoom((z) => (z < 1.6 ? 2.0 : z < 2.4 ? 2.8 : 1));

  return (
    <PhoneFrame platform={platform} dark={dark} title="telephoto">
      <div className="relative flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <button
          type="button"
          onClick={cycle}
          aria-label="Double tap to zoom"
          className={`relative flex h-[230px] w-full cursor-pointer items-center justify-center overflow-hidden border border-[var(--m-border)] bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-[24px]' : 'rounded-[18px]'
          }`}
        >
          <motion.div
            animate={{ scale: zoom }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="grid h-full w-full grid-cols-4 grid-rows-4 gap-1 p-2"
          >
            {Array.from({ length: 16 }, (_, i) => (
              <span
                key={i}
                className="rounded-md"
                style={{
                  backgroundColor:
                    i === 5 || i === 10
                      ? 'var(--m-accent-fill)'
                      : dark
                        ? i % 2 === 0 ? 'var(--neutral-800)' : 'var(--neutral-900)'
                        : i % 2 === 0 ? 'var(--neutral-200)' : 'var(--neutral-300)',
                }}
              />
            ))}
          </motion.div>
          <span className="absolute right-2.5 top-2.5 rounded-full border border-[var(--m-border)] bg-[var(--m-bg)]/90 px-2 py-0.5 text-[10px] font-semibold tabular-nums">
            {zoom.toFixed(1)}x
          </span>
        </button>

        {/* Transient peek overlay */}
        <AnimatePresence>
          {peek && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-6 top-16 z-30 rounded-2xl border border-[var(--m-border)] bg-[var(--m-bg)]/95 px-3 py-2 text-center text-[11px] font-semibold shadow-[var(--shadow-lg)]"
            >
              Sub-sampled tile ready: 4096 x 4096
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            aria-label="Zoom out"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-surface)]"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            className="flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] px-2.5 text-[11px] font-semibold"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
            aria-label="Zoom in"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-surface)]"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPeek((v) => !v)}
            aria-label="Toggle transient peek overlay"
            className="flex h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold"
            style={{
              backgroundColor: peek ? 'var(--m-accent-fill)' : 'var(--m-surface)',
              color: peek ? 'var(--neutral-0)' : 'var(--m-text)',
            }}
          >
            <Eye className="h-3 w-3" aria-hidden="true" />
            Peek
          </button>
        </div>

        <p className="mt-auto text-center text-[10.5px] text-[var(--m-muted)]">
          Tap media to step zoom levels.
        </p>
      </div>
    </PhoneFrame>
  );
}
