import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const KINDS = [
  { id: 'success', label: 'Success', text: 'Saved to collection', Icon: CheckCircle2 },
  { id: 'info', label: 'Info', text: 'Syncing 12 tokens', Icon: Info },
  { id: 'warning', label: 'Warning', text: 'Offline cache active', Icon: AlertTriangle },
];

/**
 * Interactive twin for gunnartorfis/sonner-native-toasts (React Native):
 * stackable, swipe-to-dismiss toast notifications powered by Reanimated springs.
 */
export default function SonnerNativeTwin({ platform = 'ios', dark = false }) {
  const [toasts, setToasts] = useState([
    { uid: 1, label: 'Success', text: 'Saved to collection', Icon: CheckCircle2 },
  ]);
  const isIos = platform === 'ios';

  const push = (kind) => {
    setToasts((prev) => [{ uid: Date.now() + Math.random(), ...kind }, ...prev].slice(0, 3));
  };

  const dismiss = (uid) => setToasts((prev) => prev.filter((t) => t.uid !== uid));

  return (
    <PhoneFrame platform={platform} dark={dark} title="Sonner">
      <div className="relative flex h-full flex-col gap-2 px-3.5 pb-4 pt-1">
        <p className="text-[11px] text-[var(--m-muted)]">Stack up to 3, swipe or tap to dismiss.</p>

        <div className="grid grid-cols-3 gap-1.5">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => push(k)}
              className={`cursor-pointer border border-[var(--m-border)] bg-[var(--m-surface)] py-2 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                isIos ? 'rounded-xl' : 'rounded-full'
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>

        {/* Stacked toast deck */}
        <div className="relative mt-auto flex h-[140px] flex-col-reverse items-center justify-start gap-2">
          <AnimatePresence>
            {toasts.map((t, idx) => {
              const Icon = t.Icon;
              const scale = 1 - idx * 0.05;
              const yOffset = -idx * 10;
              return (
                <motion.div
                  key={t.uid}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 55) dismiss(t.uid);
                  }}
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  animate={{ opacity: 1 - idx * 0.16, y: yOffset, scale }}
                  exit={{ opacity: 0, x: 120, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  style={{
                    zIndex: 10 - idx,
                    position: idx === 0 ? 'relative' : 'absolute',
                    bottom: 0,
                    backgroundColor: dark ? 'var(--neutral-900)' : 'var(--neutral-0)',
                  }}
                  className={`flex w-full cursor-grab items-center justify-between gap-2 border border-[var(--m-border)] px-3 py-2.5 shadow-[var(--shadow-lg)] active:cursor-grabbing ${
                    isIos ? 'rounded-2xl' : 'rounded-xl'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2 text-[12px] font-semibold">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--m-accent)' }} aria-hidden="true" />
                    <span className="truncate">{t.text}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => dismiss(t.uid)}
                    aria-label="Dismiss toast"
                    className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--m-muted)] hover:text-[var(--m-text)]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </PhoneFrame>
  );
}
