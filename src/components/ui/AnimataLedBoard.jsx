import React, { useMemo, useState } from 'react';

const WORDS = {
  HI: [
    '1010111',
    '1010010',
    '1110010',
    '1010010',
    '1010111',
  ],
  UI: [
    '1010111',
    '1010010',
    '1010010',
    '1010010',
    '1110111',
  ],
  CAT: [
    '11100100111',
    '10001010010',
    '10001110010',
    '10001010010',
    '11101010010',
  ],
  PRO: [
    '11101110111',
    '10101010101',
    '11101100101',
    '10001010101',
    '10001010111',
  ],
};

const COLS = 17;
const ROWS = 7;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA3FF] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A0A0A]';

function buildGrid(word) {
  const bitmap = WORDS[word];
  const bw = bitmap[0].length;
  const offX = Math.floor((COLS - bw) / 2);
  const offY = 1;
  const set = new Set();
  bitmap.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch === '1') set.add(`${r + offY}:${c + offX}`);
    });
  });
  return set;
}

/**
 * AnimataLedBoard — interactive dot-matrix LED sign board with clickable pixel
 * cells, preset bitmap words, and Clear/Reset controls.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataLedBoard({ className = '' }) {
  const [word, setWord] = useState('CAT');
  const [overrides, setOverrides] = useState(() => new Set());

  const litSet = useMemo(() => {
    const base = buildGrid(word);
    overrides.forEach((k) => {
      if (base.has(k)) base.delete(k);
      else base.add(k);
    });
    return base;
  }, [word, overrides]);

  const toggleCell = (r, c) => {
    const k = `${r}:${c}`;
    setOverrides((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[#262626] bg-[#0A0A0A] p-4 text-white shadow-2xl ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold">LED Matrix Board</p>
          <p className="text-[11px] text-[#A3A3A3]">Click any pixel to toggle it on or off</p>
        </div>
        <div className="flex gap-1">
          {Object.keys(WORDS).map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={word === w}
              onClick={() => { setWord(w); setOverrides(new Set()); }}
              className={`rounded-lg px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                word === w ? 'bg-[#0071EB] text-white' : 'bg-[#171717] text-[#A3A3A3] hover:text-white'
              } ${FOCUS}`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid gap-1.5 rounded-2xl border border-[#262626] bg-[#171717] p-3"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }, (_, idx) => {
          const r = Math.floor(idx / COLS);
          const c = idx % COLS;
          const isOn = litSet.has(`${r}:${c}`);
          return (
            <button
              key={`${r}-${c}`}
              type="button"
              aria-label={`LED row ${r + 1} col ${c + 1} ${isOn ? 'on' : 'off'}`}
              onClick={() => toggleCell(r, c)}
              className={`aspect-square rounded-full transition-colors ${
                isOn ? 'bg-[#4DA3FF] shadow-[0_0_8px_rgba(77,163,255,0.65)]' : 'bg-[#262626]'
              } ${FOCUS}`}
            />
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[#A3A3A3]">
        <span className="font-mono tabular-nums">{litSet.size} active pixels</span>
        <button
          type="button"
          onClick={() => setOverrides(new Set())}
          className={`font-semibold text-[#4DA3FF] hover:underline ${FOCUS}`}
        >
          Reset glyph
        </button>
      </div>
    </div>
  );
}
