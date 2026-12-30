import React, { useState } from 'react';

const PRESETS = [
  { id: 'mi', label: 'Miso', mono: 'MI', tone: 'bg-[#0A0A0A] text-white' },
  { id: 'cl', label: 'Clover', mono: 'CL', tone: 'bg-[#0071EB] text-white' },
  { id: 'ju', label: 'Juniper', mono: 'JU', tone: 'bg-[#404040] text-white' },
  { id: 'no', label: 'Nori', mono: 'NO', tone: 'bg-[#E5E5E5] text-[#0A0A0A]' },
];

const SHAPES = [
  { id: 'circle', label: 'Circle', cls: 'rounded-full' },
  { id: 'squircle', label: 'Squircle', cls: 'rounded-2xl' },
  { id: 'square', label: 'Square', cls: 'rounded-md' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutAvatarPicker — interactive monogram avatar selector with shape modes
 * and optional focus ring preview.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAvatarPicker({ className = '' }) {
  const [active, setActive] = useState(PRESETS[1]);
  const [shape, setShape] = useState(SHAPES[0]);
  const [ring, setRing] = useState(true);

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex flex-col items-center gap-3 pb-4">
        <div
          className={`flex h-20 w-20 items-center justify-center text-[24px] font-semibold tracking-[-0.02em] transition-transform ${active.tone} ${shape.cls} ${
            ring ? 'ring-4 ring-[var(--component-accent)]/30 ring-offset-2 ring-offset-[var(--surface)]' : ''
          }`}
        >
          {active.mono}
        </div>
        <div className="text-center">
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">{active.label}</p>
          <p className="text-[11px] text-[var(--text-secondary)]">{shape.label} profile badge</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Select ${p.label}`}
            aria-pressed={active.id === p.id}
            onClick={() => setActive(p)}
            className={`flex aspect-square items-center justify-center text-[13px] font-semibold transition-transform active:scale-95 ${p.tone} ${shape.cls} ${
              active.id === p.id ? 'ring-2 ring-[var(--component-accent)] ring-offset-2 ring-offset-[var(--surface)]' : 'opacity-80 hover:opacity-100'
            } ${FOCUS}`}
          >
            {p.mono}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex gap-1 rounded-xl bg-[var(--sunken)] p-0.5">
          {SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={shape.id === s.id}
              onClick={() => setShape(s)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                shape.id === s.id ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={ring}
          onClick={() => setRing((r) => !r)}
          className={`rounded-xl border px-2.5 py-1 text-[11px] font-semibold ${
            ring ? 'border-[var(--component-accent)] text-[var(--component-accent)]' : 'border-[var(--border)] text-[var(--text-secondary)]'
          } ${FOCUS}`}
        >
          Ring
        </button>
      </div>
    </div>
  );
}
