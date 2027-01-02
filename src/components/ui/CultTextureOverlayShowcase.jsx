import React, { useState } from 'react';
import CultTextureOverlay from './CultTextureOverlay';

const TEXTURES = ['dots', 'grid', 'crosshatch', 'diagonal', 'halftone', 'horizontalLines'];

export default function CultTextureOverlayShowcase() {
  const [texture, setTexture] = useState('dots');

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 p-4">
      <div className="relative flex h-[180px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <CultTextureOverlay texture={texture} opacity={0.6} />
        <div className="relative z-10 rounded-xl border border-[var(--border)] bg-[var(--bg)]/90 px-4 py-2 text-center backdrop-blur-xs">
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">{texture}</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {TEXTURES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={texture === t}
            onClick={() => setTexture(t)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              texture === t
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
