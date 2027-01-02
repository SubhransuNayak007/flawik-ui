import React, { useState } from 'react';
import CultShaderLensBlur from './CultShaderLensBlur';

export default function CultShaderLensBlurShowcase() {
  const [variant, setVariant] = useState('light');

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 p-4">
      <div className="h-[220px] w-full">
        <CultShaderLensBlur variant={variant}>
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className={`text-[15px] font-semibold ${variant === 'dark' ? 'text-white' : 'text-[var(--text-primary)]'}`}>
              Shader Lens Blur
            </p>
            <p className={`mt-1 text-[12px] ${variant === 'dark' ? 'text-white/75' : 'text-[var(--text-secondary)]'}`}>
              Move pointer to steer the WebGL focus lens.
            </p>
          </div>
        </CultShaderLensBlur>
      </div>
      <div className="flex justify-center gap-1.5">
        {['light', 'dark'].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`rounded-lg border px-3 py-1 text-[11px] font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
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
