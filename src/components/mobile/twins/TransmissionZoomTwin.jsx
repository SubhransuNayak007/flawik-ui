import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, ArrowUpRight, Layers } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const CARDS = [
  { id: 'quiet', title: 'Quiet Rooms', meta: '14 chapters', summary: 'Matched-geometry zoom expands the tapped card directly into a full-screen destination with spring velocity preservation.' },
  { id: 'window', title: 'Window Light', meta: '8 chapters', summary: 'Interactive dismissal shrinks back to the exact originating source frame with rounded-corner morphing.' },
  { id: 'shelf', title: 'Shelf Index', meta: '22 chapters', summary: 'Supports card, sheet, slide, and matched-geometry presentation links in SwiftUI.' },
];

/**
 * Interactive twin for nathantannar4/Transmission (SwiftUI):
 * matched-geometry app-opening zoom transitions & interactive presentation links.
 */
export default function TransmissionZoomTwin({ platform = 'ios', dark = false }) {
  const [openId, setOpenId] = useState(null);
  const active = CARDS.find((c) => c.id === openId) || null;
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Library">
      <div className="relative flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <p className="text-[11px] text-[var(--m-muted)]">Tap any card for zoom transition.</p>

        <div className="flex flex-col gap-2.5">
          {CARDS.map((card, i) => (
            <motion.button
              key={card.id}
              type="button"
              layoutId={`tx-card-${platform}-${card.id}`}
              onClick={() => setOpenId(card.id)}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`group flex w-full cursor-pointer items-center justify-between border border-[var(--m-border)] p-3.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                isIos ? 'rounded-[22px]' : 'rounded-[16px]'
              }`}
              style={{
                backgroundColor: i === 0 ? 'var(--m-accent-fill)' : 'var(--m-surface)',
                color: i === 0 ? 'var(--neutral-0)' : 'var(--m-text)',
              }}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-current/20 bg-current/10">
                  {i === 0 ? <BookOpen className="h-4 w-4" aria-hidden="true" /> : <Layers className="h-4 w-4" aria-hidden="true" />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-semibold">{card.title}</span>
                  <span className="block text-[10.5px] opacity-75">{card.meta}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {active && (
            <motion.div
              key={active.id}
              layoutId={`tx-card-${platform}-${active.id}`}
              initial={{ opacity: 0.92 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              className={`absolute inset-2 z-30 flex flex-col justify-between border border-[var(--m-border)] p-4 shadow-[var(--shadow-xl)] ${
                isIos ? 'rounded-[28px]' : 'rounded-[20px]'
              }`}
              style={{
                backgroundColor: active.id === 'quiet' ? 'var(--m-accent-fill)' : 'var(--m-surface)',
                color: active.id === 'quiet' ? 'var(--neutral-0)' : 'var(--m-text)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold opacity-80">{active.meta}</span>
                  <button
                    type="button"
                    onClick={() => setOpenId(null)}
                    aria-label="Dismiss transition"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-current/20 bg-current/10 focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <h5 className="mt-4 text-[22px] font-semibold tracking-tight">{active.title}</h5>
                <p className="mt-2.5 text-[12px] leading-relaxed opacity-85">{active.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenId(null)}
                className="w-full cursor-pointer rounded-full border border-current/25 bg-current/10 py-2 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
              >
                Collapse to source
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
