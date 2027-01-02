import React from 'react';
import AnimataCategoryGlyphs from './AnimataCategoryGlyphs';

const VARIANTS = ['inputs', 'text', 'navigation', 'graphs', 'widget', 'card', 'button', 'overlay'];

export default function AnimataCategoryGlyphsShowcase() {
  return (
    <div className="grid grid-cols-4 gap-3 p-4">
      {VARIANTS.map((v) => (
        <div
          key={v}
          className="group/cg flex flex-col items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
        >
          <AnimataCategoryGlyphs variant={v} className="h-12 w-12" />
          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">{v}</span>
        </div>
      ))}
    </div>
  );
}
