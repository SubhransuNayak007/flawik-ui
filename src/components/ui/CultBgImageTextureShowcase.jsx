import React, { useState } from 'react';
import CultBgImageTexture from './CultBgImageTexture';

const VARIANTS = ['fabric-of-squares', 'grid-noise', 'inflicted', 'debut-light', 'groovepaper'];

export default function CultBgImageTextureShowcase() {
  const [variant, setVariant] = useState('fabric-of-squares');

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 p-4">
      <CultBgImageTexture variant={variant} className="h-[180px]">
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">{variant}</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Repeating monochrome surface grain
          </p>
        </div>
      </CultBgImageTexture>
      <div className="flex flex-wrap justify-center gap-1.5">
        {VARIANTS.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              variant === v
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
