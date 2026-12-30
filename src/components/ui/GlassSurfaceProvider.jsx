import React, { createContext, useContext, useState } from 'react';

const SurfaceCtx = createContext('liquid');

const STYLES = {
  liquid: {
    card: 'border-[var(--border-strong)] bg-[var(--surface)]/76 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_16px_38px_-18px_rgba(0,0,0,0.5)]',
    pill: 'border-[var(--border-strong)] bg-[var(--surface)]/74 backdrop-blur-md',
    note: 'Clear specular rim bending background stripes directly.',
  },
  frosted: {
    card: 'border-[var(--border)] bg-[var(--surface)]/94 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_14px_32px_-16px_rgba(0,0,0,0.38)]',
    pill: 'border-[var(--border)] bg-[var(--surface)]/96 backdrop-blur-2xl',
    note: 'Dense milky diffusion softening high-contrast copy underneath.',
  },
  hybrid: {
    card: 'border-[var(--border-strong)] bg-[var(--surface)]/86 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_16px_36px_-18px_rgba(0,0,0,0.44)]',
    pill: 'border-[var(--border-strong)] bg-[var(--surface)]/84 backdrop-blur-xl',
    note: 'Balanced sheen combining clear edges with frosted legibility.',
  },
};

function SampleCard() {
  const surface = useContext(SurfaceCtx);
  const s = STYLES[surface];
  return (
    <div className={`w-full rounded-3xl border p-5 transition-colors duration-200 ${s.card}`}>
      <p className="text-[11px] font-semibold capitalize text-[var(--text-primary)]">{surface} material</p>
      <p className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">Sunbeam reading card</p>
      <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-primary)]/80">{s.note}</p>
      <div className="mt-3.5 flex items-center gap-2">
        <span className={`inline-flex h-8 items-center rounded-full border px-3.5 text-[12px] font-semibold text-[var(--text-primary)] ${s.pill}`}>
          Clear
        </span>
        <span className="inline-flex h-8 items-center rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 text-[12px] font-semibold text-white">
          Save
        </span>
      </div>
    </div>
  );
}

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassSurfaceProvider — shared context switching nested glass components
 * between `liquid`, `frosted`, and `hybrid` materials over a specimen backdrop.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassSurfaceProvider({ className = '' }) {
  const [surface, setSurface] = useState('liquid');

  return (
    <SurfaceCtx.Provider value={surface}>
      <div className={`flex w-full max-w-[420px] flex-col items-center gap-3.5 ${className}`}>
        <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
          {Object.keys(STYLES).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={surface === key}
              onClick={() => setSurface(key)}
              className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold capitalize transition-colors ${
                surface === key ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {key}
            </button>
          ))}
        </div>

        <div
          className="relative w-full overflow-hidden rounded-3xl border border-[var(--border)] p-5"
          style={{
            background:
              'repeating-linear-gradient(125deg, #0A0A0A 0px, #0A0A0A 16px, #1F1F1F 16px, #1F1F1F 32px, #0071EB 32px, #0071EB 44px)',
          }}
        >
          <SampleCard />
        </div>
      </div>
    </SurfaceCtx.Provider>
  );
}
