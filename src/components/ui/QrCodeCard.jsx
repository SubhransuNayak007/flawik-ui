import React, { useMemo } from 'react';

/**
 * QrCodeCard — deterministic crisp monochrome QR matrix card for quick links.
 * Adapted from shadcnblocks/kibo (MIT).
 */
function finder(r, c, size) {
  const inBox = (br, bc) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
  const edge = (br, bc) => {
    const lr = r - br;
    const lc = c - bc;
    return lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
  };
  if (inBox(0, 0)) return edge(0, 0);
  if (inBox(0, size - 7)) return edge(0, size - 7);
  if (inBox(size - 7, 0)) return edge(size - 7, 0);
  return null;
}

export default function QrCodeCard({ seed = 'flawik', label = 'flawik.ui', className = '' }) {
  const size = 21;
  const bits = useMemo(() => {
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const out = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const f = finder(r, c, size);
        if (f !== null) { out.push(f); continue; }
        h = (h * 1664525 + 1013904223) >>> 0;
        out.push(((h >>> 24) & 1) === 1);
      }
    }
    return out;
  }, [seed]);

  return (
    <div className={`inline-flex flex-col items-center gap-3 rounded-[26px] border border-[var(--border)] bg-white p-5 text-neutral-900 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)] ${className}`}>
      <div className="grid h-36 w-36" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }} aria-label={`QR code for ${label}`}>
        {bits.map((on, i) => (
          <span key={i} className={on ? 'bg-neutral-950' : 'bg-white'} />
        ))}
      </div>
      <span className="font-mono text-[12px] font-semibold text-neutral-700">{label}</span>
    </div>
  );
}
