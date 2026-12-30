import React, { useState } from 'react';

const OUTPUTS = [
  { id: 'osc', label: 'OSC', y: 42 },
  { id: 'lfo', label: 'LFO', y: 98 },
  { id: 'env', label: 'ENV', y: 154 },
];

const INPUTS = [
  { id: 'flt', label: 'FLT', y: 42 },
  { id: 'amp', label: 'AMP', y: 98 },
  { id: 'rev', label: 'REV', y: 154 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA3FF] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A0A0A]';

/**
 * KokonutPatchCable — interactive modular patch bay connecting outputs to
 * inputs with curved SVG bezier cords and live toggle routing.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPatchCable({ className = '' }) {
  const [selectedOut, setSelectedOut] = useState(null);
  const [cables, setCables] = useState([
    { from: 'osc', to: 'flt' },
    { from: 'lfo', to: 'amp' },
  ]);

  const clickInput = (inId) => {
    if (!selectedOut) return;
    setCables((prev) => {
      const exists = prev.some((c) => c.from === selectedOut && c.to === inId);
      if (exists) return prev.filter((c) => !(c.from === selectedOut && c.to === inId));
      return [...prev.filter((c) => c.to !== inId), { from: selectedOut, to: inId }];
    });
    setSelectedOut(null);
  };

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[#262626] bg-[#0A0A0A] p-4 text-white shadow-2xl ${className}`}>
      <div className="flex items-center justify-between pb-2.5">
        <div>
          <p className="text-[14px] font-semibold">Patch Bay</p>
          <p className="text-[11px] text-[#A3A3A3]">
            {selectedOut ? `Pick an input for ${selectedOut.toUpperCase()}` : 'Select an output jack, then an input'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setCables([]); setSelectedOut(null); }}
          className={`rounded-lg bg-[#171717] px-2.5 py-1 text-[11px] font-semibold text-[#A3A3A3] hover:text-white ${FOCUS}`}
        >
          Clear
        </button>
      </div>

      <div className="relative h-[196px] rounded-2xl border border-[#262626] bg-[#171717]">
        <svg viewBox="0 0 360 196" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {cables.map((c) => {
            const out = OUTPUTS.find((o) => o.id === c.from);
            const inp = INPUTS.find((i) => i.id === c.to);
            if (!out || !inp) return null;
            return (
              <path
                key={`${c.from}-${c.to}`}
                d={`M 68 ${out.y} C 165 ${out.y + 38}, 195 ${inp.y + 38}, 292 ${inp.y}`}
                fill="none"
                stroke="#4DA3FF"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.92"
              />
            );
          })}
        </svg>

        {OUTPUTS.map((o) => {
          const active = selectedOut === o.id;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedOut(active ? null : o.id)}
              style={{ top: `${o.y - 16}px` }}
              className={`absolute left-4 flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                active ? 'border-[#4DA3FF] bg-[#0071EB] text-white' : 'border-[#404040] bg-[#0A0A0A] text-[#E5E5E5]'
              } ${FOCUS}`}
            >
              {o.label}
              <span className="h-2.5 w-2.5 rounded-full bg-[#4DA3FF]" aria-hidden="true" />
            </button>
          );
        })}

        {INPUTS.map((inp) => {
          const patched = cables.some((c) => c.to === inp.id);
          return (
            <button
              key={inp.id}
              type="button"
              onClick={() => clickInput(inp.id)}
              style={{ top: `${inp.y - 16}px` }}
              className={`absolute right-4 flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                selectedOut
                  ? 'border-[#4DA3FF] bg-[#0A0A0A] text-white'
                  : patched
                  ? 'border-[#404040] bg-[#0A0A0A] text-[#4DA3FF]'
                  : 'border-[#262626] bg-[#0A0A0A] text-[#A3A3A3]'
              } ${FOCUS}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${patched ? 'bg-[#4DA3FF]' : 'bg-[#404040]'}`} aria-hidden="true" />
              {inp.label}
            </button>
          );
        })}
      </div>

      <p className="mt-2.5 font-mono text-[10px] tabular-nums text-[#A3A3A3]">
        {cables.length} active patch {cables.length === 1 ? 'cord' : 'cords'}
      </p>
    </div>
  );
}
