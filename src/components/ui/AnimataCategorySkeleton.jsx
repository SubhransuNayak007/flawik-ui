import React from 'react';
import { CategoryGlyph } from './AnimataCategoryGlyphs';

const cn = (...c) => c.filter(Boolean).join(' ');

const CARD_W = 358;
const CARD_H = 201;
const GLYPH_SCALE = 2.35;

/**
 * AnimataCategorySkeleton — 16:9 monochrome skeleton card wrapping a centered CategoryGlyph.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCategorySkeleton({ variant = 'navigation', className = '' }) {
  return (
    <svg
      viewBox={`0 0 ${CARD_W} ${CARD_H}`}
      className={cn(
        'group/cg w-full overflow-visible rounded-2xl text-[var(--text-primary)] [--cg-ink:var(--text-primary)] [--cg-soft:var(--text-secondary)] [--cg-faint:var(--sunken)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out',
        className,
      )}
      aria-hidden="true"
    >
      <rect
        width={CARD_W}
        height={CARD_H}
        rx="16"
        fill="currentColor"
        fillOpacity="0.04"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
      <g
        transform={`translate(${CARD_W / 2} ${CARD_H / 2}) scale(${GLYPH_SCALE}) translate(-32 -32)`}
      >
        <CategoryGlyph variant={variant} />
      </g>
    </svg>
  );
}
