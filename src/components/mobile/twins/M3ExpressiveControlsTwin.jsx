import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Bookmark, Share2, Sparkles } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive native controls twin comparing iOS HIG toggles/segmented bars
 * with Android Material 3 Expressive corner-morphing pills & FAB menu.
 */
export default function M3ExpressiveControlsTwin({ platform = 'android', dark = false }) {
  const [segment, setSegment] = useState('All');
  const [toggles, setToggles] = useState({ haptics: true, quiet: false, blur: true });
  const [level, setLevel] = useState(64);
  const [fabOpen, setFabOpen] = useState(false);
  const isIos = platform === 'ios';

  const segments = ['All', 'Books', 'Notes'];

  return (
    <PhoneFrame platform={platform} dark={dark} title="Controls">
      <div className="relative flex h-full flex-col gap-3.5 px-3.5 pb-6 pt-1">
        {/* Segmented control */}
        <div
          className={`relative grid grid-cols-3 border border-[var(--m-border)] bg-[var(--m-surface)] p-1 ${
            isIos ? 'rounded-xl' : 'rounded-full'
          }`}
        >
          {segments.map((s) => {
            const active = segment === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSegment(s)}
                className={`relative z-10 py-1.5 text-[11.5px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-lg' : 'rounded-full'
                } ${active ? 'font-semibold text-[var(--m-text)]' : 'text-[var(--m-muted)]'}`}
              >
                {active ? (
                  <motion.span
                    layoutId={`seg-pill-${platform}`}
                    transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                    className={`absolute inset-0 -z-10 border border-[var(--m-border)] bg-[var(--m-bg)] shadow-[0_1px_3px_rgba(0,0,0,0.08)] ${
                      isIos ? 'rounded-lg' : 'rounded-full'
                    }`}
                  />
                ) : null}
                {s}
              </button>
            );
          })}
        </div>

        {/* Toggle rows */}
        <div className={`divide-y divide-[var(--m-border)] border border-[var(--m-border)] bg-[var(--m-surface)] ${isIos ? 'rounded-2xl' : 'rounded-3xl'}`}>
          {[
            { key: 'haptics', label: 'Haptic feedback' },
            { key: 'blur', label: 'Backdrop blur' },
            { key: 'quiet', label: 'Quiet hours' },
          ].map(({ key, label }) => {
            const on = toggles[key];
            return (
              <div key={key} className="flex items-center justify-between px-3.5 py-2.5">
                <span className="text-[12.5px]">{label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => setToggles((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)]"
                  style={{
                    backgroundColor: on ? 'var(--m-accent-fill)' : dark ? '#404040' : '#D4D4D4',
                  }}
                >
                  <motion.span
                    animate={{ x: on ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 560, damping: 32 }}
                    className="absolute top-[2px] left-0 h-5 w-5 rounded-full bg-[#FFFFFF] shadow-[0_1px_3px_rgba(0,0,0,0.22)]"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Slider */}
        <div className={`border border-[var(--m-border)] bg-[var(--m-surface)] px-3.5 py-3 ${isIos ? 'rounded-2xl' : 'rounded-3xl'}`}>
          <div className="mb-2 flex items-center justify-between text-[11.5px]">
            <span className="font-semibold">Blur intensity</span>
            <span className="tabular-nums text-[var(--m-muted)]">{level}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            aria-label="Blur intensity"
            className="w-full cursor-pointer accent-[#007AFF]"
          />
        </div>

        {/* Expandable Expressive FAB menu */}
        <div className="absolute bottom-3 right-3.5 flex flex-col items-end gap-2">
          <AnimatePresence>
            {fabOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.94 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-end gap-1.5"
              >
                {[
                  { label: 'Save', Icon: Bookmark },
                  { label: 'Share', Icon: Share2 },
                  { label: 'Summarize', Icon: Sparkles },
                ].map(({ label, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setFabOpen(false)}
                    className="flex items-center gap-2 rounded-full border border-[var(--m-border)] bg-[var(--m-bg)] px-3 py-1.5 text-[11.5px] font-semibold shadow-[0_6px_18px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
          <motion.button
            type="button"
            onClick={() => setFabOpen((o) => !o)}
            aria-label="Toggle quick actions"
            animate={{ rotate: fabOpen ? 45 : 0, borderRadius: fabOpen ? 999 : isIos ? 999 : 16 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className="flex h-12 w-12 items-center justify-center text-[#FFFFFF] shadow-[0_10px_24px_rgba(0,113,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)]"
            style={{ backgroundColor: 'var(--m-accent-fill)' }}
          >
            <Plus className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </PhoneFrame>
  );
}
