import React, { useState } from 'react';
import PhoneFrame from './PhoneFrame';

const RAMP = [
  { step: '100', hex: '#F5F5F5', fg: '#0A0A0A' },
  { step: '200', hex: '#E5E5E5', fg: '#0A0A0A' },
  { step: '400', hex: '#A3A3A3', fg: '#0A0A0A' },
  { step: '600', hex: '#525252', fg: '#FFFFFF' },
  { step: '800', hex: '#262626', fg: '#FFFFFF' },
  { step: '950', hex: '#0A0A0A', fg: '#FFFFFF' },
];

/**
 * Interactive color token ramp & contrast preview inside a phone viewport.
 * Models `material-foundation/material-color-utilities`, `jordond/materialkolor`,
 * `adobe/leonardo`, and `radix-ui/colors`.
 */
export default function ColorTokenEngineTwin({ platform = 'android', dark = false }) {
  const [selected, setSelected] = useState(RAMP[5]);
  const [accentMode, setAccentMode] = useState('primary');
  const isIos = platform === 'ios';

  const swatchHex = accentMode === 'primary' ? (dark ? '#4DA3FF' : '#007AFF') : selected.hex;
  const swatchFg = accentMode === 'primary' ? (dark ? '#0A0A0A' : '#FFFFFF') : selected.fg;

  return (
    <PhoneFrame platform={platform} dark={dark} title="Tonal Ramp">
      <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        <div
          className={`flex h-24 flex-col justify-between p-3.5 ${isIos ? 'rounded-2xl' : 'rounded-xl'}`}
          style={{ backgroundColor: swatchHex, color: swatchFg }}
        >
          <span className="text-[10.5px] font-semibold opacity-80">
            {accentMode === 'primary' ? 'Accent token' : `Neutral ${selected.step}`}
          </span>
          <span className="font-mono text-[15px] font-semibold">{swatchHex}</span>
        </div>

        <div className="flex gap-1 rounded-xl border border-[var(--m-border)] bg-[var(--m-surface)] p-1">
          {[
            { id: 'neutral', label: 'Neutral ramp' },
            { id: 'primary', label: 'Accent' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setAccentMode(m.id)}
              className={`flex-1 rounded-lg py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                accentMode === m.id ? 'bg-[var(--m-bg)] text-[var(--m-text)]' : 'text-[var(--m-muted)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {RAMP.map((item) => {
            const active = accentMode === 'neutral' && selected.step === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => { setAccentMode('neutral'); setSelected(item); }}
                className={`flex h-12 flex-col items-center justify-center border font-mono text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-xl' : 'rounded-lg'
                }`}
                style={{
                  backgroundColor: item.hex,
                  color: item.fg,
                  borderColor: active ? 'var(--m-accent)' : 'var(--m-border)',
                }}
              >
                {item.step}
              </button>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
