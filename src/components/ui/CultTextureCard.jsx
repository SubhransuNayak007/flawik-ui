import React, { useState } from 'react';

const TEXTURES = {
  dots: {
    label: 'Dots',
    style: { backgroundImage: 'radial-gradient(var(--border-strong) 1px, transparent 1px)', backgroundSize: '12px 12px' },
  },
  grid: {
    label: 'Grid',
    style: { backgroundImage: 'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)', backgroundSize: '18px 18px' },
  },
  diagonal: {
    label: 'Lines',
    style: { backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 8px, var(--border) 8px, var(--border) 9px)' },
  },
};

/**
 * CultTextureCard — layered tactile card allowing instant switching
 * across dot, grid, and diagonal hairline background textures.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTextureCard({ className = '' }) {
  const [tex, setTex] = useState('dots');

  return (
    <div className={`w-full max-w-[330px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`} style={TEXTURES[tex].style}>
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 p-4 backdrop-blur-sm">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Texture Card</p>
        <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
          Subtle layered borders paired with pure neutral backdrop textures.
        </p>
        <div className="mt-3 flex gap-1.5">
          {Object.entries(TEXTURES).map(([k, v]) => (
            <button
              key={k}
              type="button"
              aria-pressed={tex === k}
              onClick={() => setTex(k)}
              className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                tex === k ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
