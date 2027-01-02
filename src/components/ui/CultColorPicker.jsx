import React, { useState } from 'react';
import { Check } from 'lucide-react';

const PALETTE_TOKENS = [
  { name: 'Neutral 1000', hex: '#000000' },
  { name: 'Neutral 900', hex: '#171717' },
  { name: 'Neutral 700', hex: '#404040' },
  { name: 'Neutral 500', hex: '#737373' },
  { name: 'Neutral 300', hex: '#D4D4D4' },
  { name: 'Neutral 100', hex: '#F5F5F5' },
  { name: 'Neutral 0', hex: '#FFFFFF' },
  { name: 'Accent Blue', hex: '#007AFF' },
  { name: 'Accent Fill', hex: '#0071EB' },
  { name: 'Accent Dark', hex: '#4DA3FF' },
];

/**
 * CultColorPicker — monochrome + single-blue token swatch picker with opacity slider.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultColorPicker({
  value = '#007AFF',
  onChange,
  className = '',
}) {
  const [selected, setSelected] = useState(value);
  const [alpha, setAlpha] = useState(100);

  const pick = (hex) => {
    setSelected(hex);
    if (onChange) onChange(hex);
  };

  const activeToken = PALETTE_TOKENS.find((t) => t.hex.toUpperCase() === selected.toUpperCase());

  return (
    <div
      className={`w-full max-w-[290px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-7 w-7 rounded-lg border border-[var(--border-strong)]"
            style={{ backgroundColor: selected, opacity: alpha / 100 }}
          />
          <div>
            <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">
              {activeToken ? activeToken.name : 'Custom Token'}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-secondary)]">
              {selected} · {alpha}%
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 py-2">
        {PALETTE_TOKENS.map((t) => {
          const isSelected = t.hex.toUpperCase() === selected.toUpperCase();
          const isDark = ['#000000', '#171717', '#404040', '#007AFF', '#0071EB'].includes(t.hex);
          return (
            <button
              key={t.hex}
              type="button"
              aria-label={`Select ${t.name} (${t.hex})`}
              aria-pressed={isSelected}
              onClick={() => pick(t.hex)}
              className={`flex h-9 w-full items-center justify-center rounded-xl border transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isSelected ? 'border-[var(--component-accent,#007AFF)] ring-2 ring-[var(--component-accent,#007AFF)]/30' : 'border-[var(--border)]'
              }`}
              style={{ backgroundColor: t.hex }}
            >
              {isSelected && (
                <Check size={14} aria-hidden="true" className={isDark ? 'text-white' : 'text-[#0A0A0A]'} />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-2 pt-2 border-t border-[var(--border)]">
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)] mb-1">
          <span>Opacity</span>
          <span className="font-mono tabular-nums">{alpha}%</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={alpha}
          aria-label="Token opacity"
          onChange={(e) => setAlpha(Number(e.target.value))}
          className="w-full accent-[var(--component-accent,#007AFF)]"
        />
      </div>
    </div>
  );
}
