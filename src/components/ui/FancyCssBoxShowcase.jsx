import React, { useRef } from 'react';
import FancyCssBox from './FancyCssBox';

function FaceCard({ title, subtitle, accent = false }) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between border p-3.5 ${
        accent
          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
          : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
      }`}
    >
      <span className="text-[11px] font-semibold opacity-75">{subtitle}</span>
      <span className="text-[15px] font-semibold tracking-[-0.02em]">{title}</span>
    </div>
  );
}

export default function FancyCssBoxShowcase() {
  const boxRef = useRef(null);

  const faces = {
    front: <FaceCard title="Flawik" subtitle="Front" accent />,
    back: <FaceCard title="SF Pro" subtitle="Back" />,
    left: <FaceCard title="Tokens" subtitle="Left" />,
    right: <FaceCard title="Motion" subtitle="Right" />,
    top: <FaceCard title="Cats" subtitle="Top" />,
    bottom: <FaceCard title="Archive" subtitle="Bottom" />,
  };

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <div className="flex h-[240px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyCssBox ref={boxRef} width={140} height={140} depth={140} faces={faces} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {[
          { label: 'Front', method: 'showFront' },
          { label: 'Right', method: 'showRight' },
          { label: 'Back', method: 'showBack' },
          { label: 'Left', method: 'showLeft' },
          { label: 'Top', method: 'showTop' },
          { label: 'Bottom', method: 'showBottom' },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => boxRef.current?.[btn.method]?.()}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
