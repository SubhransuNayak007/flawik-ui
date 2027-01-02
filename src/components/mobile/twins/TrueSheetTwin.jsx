import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const DETENTS = [
  { id: 'closed', label: 'Closed', height: '0%' },
  { id: 'auto', label: 'Auto', height: '36%' },
  { id: 'half', label: '0.5', height: '56%' },
  { id: 'large', label: '0.88', height: '84%' },
];

/**
 * Interactive twin for lodev09/react-native-true-sheet (React Native):
 * pure native bottom sheets with synchronous detents & Liquid Glass surface.
 */
export default function TrueSheetTwin({ platform = 'ios', dark = false }) {
  const [detentId, setDetentId] = useState('half');
  const [glass, setGlass] = useState(true);
  const current = DETENTS.find((d) => d.id === detentId) || DETENTS[0];
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="True Sheet">
      <div className="relative flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        <p className="text-[11px] text-[var(--m-muted)]">Synchronous detent stops.</p>

        <div className="grid grid-cols-4 gap-1 rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] p-1">
          {DETENTS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDetentId(d.id)}
              className="cursor-pointer rounded-full py-1 text-[10.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
              style={{
                backgroundColor: detentId === d.id ? 'var(--m-accent-fill)' : 'transparent',
                color: detentId === d.id ? 'var(--neutral-0)' : 'var(--m-muted)',
              }}
            >
              {d.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setGlass((v) => !v)}
          className="self-start cursor-pointer rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-1 text-[11px] font-semibold"
        >
          Surface: {glass ? 'Liquid Glass' : 'Solid'}
        </button>

        <AnimatePresence>
          {detentId !== 'closed' && (
            <motion.div
              key="true-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0, height: current.height }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 460, damping: 36 }}
              className={`absolute inset-x-0 bottom-0 z-20 flex flex-col border-t border-[var(--m-border)] px-4 pb-4 pt-2.5 shadow-[var(--shadow-xl)] ${
                isIos ? 'rounded-t-[28px]' : 'rounded-t-[22px]'
              } ${glass ? 'backdrop-blur-xl' : ''}`}
              style={{
                backgroundColor: glass
                  ? dark ? 'rgba(20,20,20,0.78)' : 'rgba(255,255,255,0.82)'
                  : dark ? 'var(--neutral-900)' : 'var(--neutral-0)',
              }}
            >
              <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[var(--m-text)] opacity-25" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold">Detent {current.label}</span>
                <button
                  type="button"
                  onClick={() => setDetentId('closed')}
                  aria-label="Dismiss sheet"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-bg)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[var(--m-muted)]">
                Zero JS-bridge layout lag across iOS UIPresentationController and Android BottomSheetDialog.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
