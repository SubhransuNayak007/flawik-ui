import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive progressive blur & frosted backdrop twin.
 * Models `chrisbanes/haze` (Compose), `skydoves/Cloudy` (Compose),
 * `twostraws/Inferno` (SwiftUI Metal), and `sdegenaar/liquid_glass_widgets` (Flutter).
 */
export default function ProgressiveBlurTwin({ platform = 'ios', dark = false }) {
  const [blurPx, setBlurPx] = useState(14);
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Backdrop">
      <div className="relative flex h-full flex-col overflow-hidden px-3.5 pb-4 pt-1">
        {/* Scrollable geometric monochrome surface under glass */}
        <div className="grid grid-cols-2 gap-2.5">
          {['Index 01', 'Index 02', 'Index 03', 'Index 04', 'Index 05', 'Index 06'].map((label, i) => (
            <div
              key={label}
              className={`flex h-20 flex-col justify-between border border-[var(--m-border)] p-2.5 ${
                isIos ? 'rounded-2xl' : 'rounded-xl'
              }`}
              style={{
                backgroundColor:
                  i % 3 === 0
                    ? 'var(--m-accent-fill)'
                    : dark
                      ? '#1C1C1C'
                      : '#EAEAEA',
                color: i % 3 === 0 ? '#FFFFFF' : 'var(--m-text)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              <span className="text-[11px] font-semibold">{label}</span>
            </div>
          ))}
        </div>

        {/* Floating frosted glass lens card */}
        <motion.div
          className={`absolute inset-x-3.5 bottom-3.5 border p-3.5 ${
            isIos ? 'rounded-[26px]' : 'rounded-[20px]'
          }`}
          style={{
            backgroundColor: dark ? 'rgba(18,18,18,0.58)' : 'rgba(255,255,255,0.62)',
            borderColor: dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.10)',
            backdropFilter: `blur(${blurPx}px) saturate(1.4)`,
            WebkitBackdropFilter: `blur(${blurPx}px) saturate(1.4)`,
            boxShadow: dark ? '0 16px 36px rgba(0,0,0,0.6)' : '0 16px 36px rgba(0,0,0,0.16)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[12px] font-semibold">
              <Layers className="h-3.5 w-3.5" style={{ color: 'var(--m-accent)' }} aria-hidden="true" />
              Progressive blur
            </span>
            <span className="tabular-nums text-[11px] text-[var(--m-muted)]">{blurPx}px</span>
          </div>
          <input
            type="range"
            min={0}
            max={28}
            value={blurPx}
            onChange={(e) => setBlurPx(Number(e.target.value))}
            aria-label="Glass blur radius"
            className="mt-2.5 w-full cursor-pointer accent-[#007AFF]"
          />
          <p className="mt-1.5 text-[10.5px] leading-snug text-[var(--m-muted)]">
            Adjust radius to inspect frosted luminance contrast across light and dark tiles.
          </p>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
