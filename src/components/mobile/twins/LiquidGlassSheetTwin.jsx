import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Compass, Heart, Search, X, Cat } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const TABS = [
  { id: 'library', label: 'Library', Icon: BookOpen },
  { id: 'explore', label: 'Explore', Icon: Compass },
  { id: 'saved', label: 'Saved', Icon: Heart },
  { id: 'search', label: 'Search', Icon: Search },
];

const SHELFLIST = [
  { title: 'Field Guide to Napping', meta: '142 pages' },
  { title: 'Quiet Rooms & Sunlight', meta: '98 pages' },
  { title: 'Window Sill Index', meta: '216 pages' },
];

/**
 * Interactive Liquid Glass bottom sheet + floating tab bar twin.
 * Models detent snapping (Transmission / True Sheet / Wolt Modal Sheet)
 * and floating translucent tab chrome (iOS Liquid Glass / AndroidLiquidGlass).
 */
export default function LiquidGlassSheetTwin({ platform = 'ios', dark = false }) {
  const [activeTab, setActiveTab] = useState('library');
  const [detent, setDetent] = useState('medium'); // 'closed' | 'medium' | 'large'
  const isIos = platform === 'ios';

  const sheetHeight = detent === 'large' ? '82%' : detent === 'medium' ? '48%' : '0%';
  const glassBg = dark ? 'rgba(23,23,23,0.72)' : 'rgba(255,255,255,0.74)';
  const glassBorder = dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.09)';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Shelf Notes">
      <div className="relative flex h-full flex-col px-3.5 pb-16 pt-1">
        <p className="mb-3 text-[12px] text-[var(--m-muted)]">
          Tap a reading note to raise the sheet detent.
        </p>
        <div className="flex flex-col gap-2">
          {SHELFLIST.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setDetent((d) => (d === 'closed' ? 'medium' : d === 'medium' ? 'large' : 'medium'))}
              className={`flex w-full items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2.5 text-left transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                isIos ? 'rounded-2xl' : 'rounded-xl'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--m-border)] bg-[var(--m-bg)]">
                  <Cat className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-semibold">{item.title}</span>
                  <span className="block text-[11px] text-[var(--m-muted)]">{item.meta}</span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setDetent((d) => (d === 'closed' ? 'medium' : 'closed'))}
          className="mt-3 self-start rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-[#FFFFFF] transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)]"
          style={{ backgroundColor: 'var(--m-accent-fill)' }}
        >
          {detent === 'closed' ? 'Open sheet' : 'Dismiss sheet'}
        </button>

        {/* Bottom Sheet with detents */}
        <AnimatePresence>
          {detent !== 'closed' ? (
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0, height: sheetHeight }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.9 }}
              className={`absolute inset-x-0 bottom-0 z-20 flex flex-col border-t px-4 pb-16 pt-2.5 backdrop-blur-xl ${
                isIos ? 'rounded-t-[28px]' : 'rounded-t-[24px]'
              }`}
              style={{
                backgroundColor: glassBg,
                borderColor: glassBorder,
                boxShadow: dark ? '0 -12px 32px rgba(0,0,0,0.65)' : '0 -12px 32px rgba(0,0,0,0.12)',
              }}
            >
              <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-[var(--m-text)] opacity-25" />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-semibold">
                  {detent === 'large' ? 'Full detent' : 'Medium detent'}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDetent((d) => (d === 'medium' ? 'large' : 'medium'))}
                    className="rounded-full border border-[var(--m-border)] bg-[var(--m-bg)] px-2.5 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                  >
                    {detent === 'large' ? 'Medium' : 'Expand'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetent('closed')}
                    aria-label="Close sheet"
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-bg)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-[11.5px] leading-relaxed text-[var(--m-muted)]">
                Adaptive translucent sheet matching spring detent settling across iOS Transmission,
                Wolt Modal Sheet, and Compose modal layers.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Floating Liquid Glass tab bar */}
        <div
          className={`absolute inset-x-3 bottom-2 z-30 flex items-center justify-between border px-1.5 py-1 backdrop-blur-xl ${
            isIos ? 'rounded-full' : 'rounded-2xl'
          }`}
          style={{
            backgroundColor: glassBg,
            borderColor: glassBorder,
            boxShadow: dark ? '0 8px 24px rgba(0,0,0,0.55)' : '0 8px 24px rgba(0,0,0,0.10)',
          }}
        >
          {TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative flex flex-1 flex-col items-center gap-0.5 py-1.5 text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-full' : 'rounded-xl'
                }`}
                style={{
                  color: active ? 'var(--m-accent)' : 'var(--m-muted)',
                }}
              >
                {active ? (
                  <motion.span
                    layoutId={`glass-tab-${platform}`}
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                    className={`absolute inset-0 ${isIos ? 'rounded-full' : 'rounded-xl'}`}
                    style={{ backgroundColor: dark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.06)' }}
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4" strokeWidth={active ? 2.2 : 1.7} aria-hidden="true" />
                <span className={`relative z-10 leading-none ${active ? 'font-semibold' : 'font-normal'}`}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
