import React from 'react';
import { Cat } from 'lucide-react';
import RbOrbitImages from './RbOrbitImages';

const CAT_CARDS = [
  { label: 'Milo', note: 'Tabby' },
  { label: 'Luna', note: 'Tuxedo' },
  { label: 'Biscuit', note: 'Ginger' },
  { label: 'Clover', note: 'Calico' },
  { label: 'Soot', note: 'Black' },
  { label: 'Nori', note: 'Siamese' }
];

export default function RbOrbitImagesShowcase() {
  const items = CAT_CARDS.map((cat, idx) => ({
    alt: `${cat.label} — ${cat.note}`,
    node: (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
        <Cat
          className="h-5 w-5"
          style={{ color: idx === 0 ? 'var(--component-accent, #007AFF)' : 'var(--text-primary)' }}
          strokeWidth={1.75}
        />
        <span className="text-[11px] font-semibold leading-none text-[var(--text-primary)]">{cat.label}</span>
        <span className="text-[9px] leading-none text-[var(--text-subtle)]">{cat.note}</span>
      </div>
    )
  }));

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="w-full max-w-[440px]">
        <RbOrbitImages
          images={items}
          shape="ellipse"
          baseWidth={1000}
          radiusX={390}
          radiusY={130}
          itemSize={120}
          duration={24}
          showPath
          centerContent={
            <div className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
              Drag to orbit
            </div>
          }
        />
      </div>
    </div>
  );
}
