import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

const STOPS = [
  { x: 25, y: 32, address: '14 Cedar Reading Walk' },
  { x: 58, y: 46, address: '82 Sunlit Conservatory' },
  { x: 76, y: 70, address: '310 Lantern Alley' },
];

/**
 * KokonutLocationPicker — interactive library map pin picker with coordinate-to-street snapping.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLocationPicker({ onConfirm, className = '' }) {
  const [pin, setPin] = useState({ x: 52, y: 48 });
  const [confirmed, setConfirmed] = useState(false);

  const nearest = STOPS.reduce((best, s) => {
    const d = Math.hypot(s.x - pin.x, s.y - pin.y);
    return d < best.d ? { d, address: s.address } : best;
  }, { d: Infinity, address: '42 Tabby Lane' });

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(88, Math.max(12, ((e.clientY - rect.top) / rect.height) * 100));
    setPin({ x, y });
    setConfirmed(false);
  };

  return (
    <div className={`w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div
        role="button"
        tabIndex={0}
        aria-label="Library map — click to place bookmobile stop pin"
        onClick={handleMapClick}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setPin((p) => ({ ...p, x: Math.min(90, p.x + 5) }));
          if (e.key === 'ArrowLeft') setPin((p) => ({ ...p, x: Math.max(10, p.x - 5) }));
          if (e.key === 'ArrowUp') setPin((p) => ({ ...p, y: Math.max(12, p.y - 5) }));
          if (e.key === 'ArrowDown') setPin((p) => ({ ...p, y: Math.min(88, p.y + 5) }));
        }}
        className="relative h-[160px] w-full cursor-crosshair bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <svg viewBox="0 0 100 60" className="h-full w-full text-[var(--border-strong)]" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 18 L100 22 M0 42 L100 36 M24 0 L28 60 M62 0 L58 60" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <rect x="32" y="23" width="22" height="12" rx="2" fill="var(--border)" />
        </svg>
        <div
          style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -100%)' }}
          className="pointer-events-none absolute flex flex-col items-center"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white shadow-md">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 p-3.5">
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{nearest.address}</div>
          <div className="text-[11px] text-[var(--text-subtle)]">Bookmobile stop</div>
        </div>
        <button
          type="button"
          onClick={() => {
            setConfirmed(true);
            onConfirm?.({ address: nearest.address, ...pin });
          }}
          className="h-8 shrink-0 cursor-pointer rounded-lg bg-[var(--accent)] px-3 text-[12px] font-semibold text-[var(--accent-contrast)]"
        >
          {confirmed ? 'Pinned' : 'Confirm'}
        </button>
      </div>
    </div>
  );
}
