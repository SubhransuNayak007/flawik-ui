import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

const INK = 'var(--cg-ink)';
const SOFT = 'var(--cg-soft)';
const FAINT = 'var(--cg-faint)';
const CAP = 'round';
const JOIN = 'round';

function Bar({ cx, y, w, h = 3.5, r, fill = INK, o, className }) {
  return (
    <rect
      x={cx - w / 2}
      y={y}
      width={w}
      height={h}
      rx={r ?? h / 2}
      fill={fill}
      opacity={o}
      className={className}
    />
  );
}

const GLYPHS = {
  inputs: (
    <>
      <rect x="10" y="14" width="44" height="16" rx="4" fill="none" stroke={INK} strokeWidth="2.2" />
      <Bar cx={23} y={20.25} w={12} h={3.5} fill={SOFT} />
      <path
        d="M33 18.5 V25.5"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap={CAP}
        className={cn('cg-motion', 'motion-safe:group-hover/cg:translate-x-[8px]')}
      />
      <rect x="10" y="36" width="24" height="14" rx="7" fill={FAINT} />
      <rect
        x="10"
        y="36"
        width="24"
        height="14"
        rx="7"
        fill={INK}
        className={cn('cg-motion', 'opacity-0 group-hover/cg:opacity-100')}
      />
      <circle
        cx="17"
        cy="43"
        r="4.5"
        fill={INK}
        className={cn(
          'cg-motion',
          'group-hover/cg:fill-[var(--cg-faint)] motion-safe:group-hover/cg:translate-x-[10px]',
        )}
      />
      <Bar cx={46} y={41.25} w={14} h={3.5} fill={SOFT} />
    </>
  ),
  text: (
    <>
      <path
        d="M15 44 L23 18 L31 44"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap={CAP}
        strokeLinejoin={JOIN}
      />
      <path d="M18 36 H28" stroke={INK} strokeWidth="2.2" strokeLinecap={CAP} />
      <path d="M37 22 H49" stroke={SOFT} strokeWidth="2.2" strokeLinecap={CAP} className="cg-motion cg-text-line cg-text-line-1" />
      <path d="M37 30 H46" stroke={SOFT} strokeWidth="2.2" strokeLinecap={CAP} className="cg-motion cg-text-line cg-text-line-2" />
      <path d="M37 38 H43" stroke={FAINT} strokeWidth="2.2" strokeLinecap={CAP} className="cg-motion cg-text-line cg-text-line-3" />
    </>
  ),
  navigation: (
    <>
      <rect x="10" y="14" width="44" height="12" rx="6" fill={FAINT} />
      <rect
        x="12"
        y="16"
        width="12"
        height="8"
        rx="4"
        fill={INK}
        className={cn('cg-motion', 'motion-safe:group-hover/cg:translate-x-3.5')}
      />
      <Bar cx={32} y={18.75} w={8} h={2.5} fill={SOFT} className="cg-motion motion-safe:group-hover/cg:opacity-0" />
      <Bar cx={46} y={18.75} w={8} h={2.5} fill={SOFT} />
      <rect x="10" y="31" width="44" height="19" rx="4" fill={FAINT} />
      <Bar cx={32} y={37} w={28} h={3} fill={SOFT} />
      <Bar cx={32} y={43} w={20} h={2.5} fill={SOFT} />
    </>
  ),
  graphs: (
    <>
      {[
        [15, 10, SOFT],
        [24, 16, SOFT],
        [33, 22, INK],
        [42, 28, INK],
      ].map(([x, h, shade], i) => (
        <rect
          key={x}
          x={x}
          y={47 - h}
          width="7"
          height={h}
          rx="2"
          fill={shade}
          className={cn('cg-motion', 'cg-graph-bar', `cg-graph-bar-${i + 1}`)}
        />
      ))}
      <rect x="12" y="47" width="40" height="2" rx="1" fill={FAINT} />
    </>
  ),
  widget: (
    <>
      <rect x="14" y="14" width="36" height="36" rx="8" fill="none" stroke={INK} strokeWidth="2.2" />
      <circle cx="32" cy="32" r="11" fill="none" stroke={SOFT} strokeWidth="2" />
      <path d="M32 32 V24" stroke={INK} strokeWidth="2.2" strokeLinecap={CAP} className="cg-motion cg-widget-hour" />
      <path d="M32 32 L37 35" stroke={SOFT} strokeWidth="2" strokeLinecap={CAP} className="cg-motion cg-widget-minute" />
      <circle cx="32" cy="32" r="1.4" fill={INK} />
    </>
  ),
  card: (
    <>
      <rect
        x="20"
        y="16"
        width="32"
        height="24"
        rx="4"
        fill={FAINT}
        className="cg-motion motion-safe:group-hover/cg:translate-x-[3px] motion-safe:group-hover/cg:-translate-y-[3px]"
      />
      <rect
        x="16"
        y="20"
        width="32"
        height="24"
        rx="4"
        fill={SOFT}
        className="cg-motion motion-safe:group-hover/cg:translate-x-[1.5px] motion-safe:group-hover/cg:-translate-y-[1.5px]"
      />
      <rect x="12" y="24" width="32" height="24" rx="4" fill="none" stroke={INK} strokeWidth="2.2" />
      <Bar cx={28} y={31} w={20} h={3} />
      <Bar cx={28} y={37} w={14} h={2.5} fill={SOFT} />
    </>
  ),
  button: (
    <>
      <g className="cg-motion motion-safe:group-hover/cg:scale-[1.06]">
        <rect x="12" y="18" width="40" height="16" rx="8" fill={INK} />
        <rect x="20" y="24.25" width="24" height="3.5" rx="1.75" fill={FAINT} />
      </g>
      <path
        d="M42 30 L42 46 L46.5 41.5 L49 48 L52 46.8 L49.5 40.5 L55 40 Z"
        fill={INK}
        stroke={FAINT}
        strokeWidth="1"
        strokeLinejoin={JOIN}
        className="cg-motion motion-safe:group-hover/cg:-translate-x-[3px] motion-safe:group-hover/cg:-translate-y-[3px] motion-safe:group-hover/cg:scale-[0.92]"
      />
    </>
  ),
  overlay: (
    <>
      <Bar cx={32} y={9} w={40} h={3.5} fill={SOFT} className="cg-motion motion-safe:group-hover/cg:opacity-45" />
      <Bar cx={32} y={26} w={48} h={3.5} fill={SOFT} className="cg-motion motion-safe:group-hover/cg:opacity-45" />
      <Bar cx={32} y={51.5} w={40} h={3.5} fill={SOFT} className="cg-motion motion-safe:group-hover/cg:opacity-45" />
      <g className="cg-motion motion-safe:group-hover/cg:scale-[1.05]">
        <rect x="17" y="19" width="30" height="26" rx="4" fill={FAINT} stroke={INK} strokeWidth="2.2" />
        <Bar cx={32} y={26} w={16} h={3} />
        <Bar cx={32} y={31.5} w={20} h={2.5} fill={SOFT} />
        <rect x="25" y="37" width="14" height="5" rx="2.5" fill={INK} />
      </g>
    </>
  ),
};

const DEFAULT_GLYPH = (
  <>
    {[16, 32, 48].map((cx) =>
      [16, 32, 48].map((cy) => (
        <rect key={`${cx}-${cy}`} x={cx - 5} y={cy - 5} width="10" height="10" rx="2" fill={SOFT} />
      )),
    )}
  </>
);

const GLYPH_CSS = `
.cg-motion { transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: no-preference) {
  .cg-motion {
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), fill 0.5s ease, opacity 0.5s ease;
  }
  .cg-text-line { transform-origin: left center; }
  .group\\/cg:hover .cg-text-line-1 { transform: scaleX(1.25); }
  .group\\/cg:hover .cg-text-line-2 { transform: scaleX(1.5); transition-delay: 60ms; }
  .group\\/cg:hover .cg-text-line-3 { transform: scaleX(1.8); transition-delay: 120ms; }
  .cg-graph-bar { transform-origin: center bottom; }
  .group\\/cg:hover .cg-graph-bar { transform: scaleY(1.18); }
  .group\\/cg:hover .cg-graph-bar-2 { transition-delay: 50ms; }
  .group\\/cg:hover .cg-graph-bar-3 { transition-delay: 100ms; }
  .group\\/cg:hover .cg-graph-bar-4 { transition-delay: 150ms; }
  .cg-widget-hour { transform-origin: center bottom; }
  .cg-widget-minute { transform-origin: 0% 0%; }
  .group\\/cg:hover .cg-widget-hour { transform: rotate(30deg); }
  .group\\/cg:hover .cg-widget-minute { transform: rotate(60deg); }
}
`;

/**
 * AnimataCategoryGlyphs — monochrome 64x64 stroke-first category pictograms with CSS hover micro-motion.
 * Adapted from codse/animata (MIT).
 */
export function CategoryGlyph({ variant = 'inputs' }) {
  return <g>{GLYPHS[variant] ?? DEFAULT_GLYPH}</g>;
}

export default function AnimataCategoryGlyphs({ variant = 'inputs', className = '' }) {
  return (
    <>
      <style>{GLYPH_CSS}</style>
      <svg
        viewBox="0 0 64 64"
        className={cn(
          'group/cg h-16 w-16 [--cg-ink:var(--text-primary)] [--cg-soft:var(--text-secondary)] [--cg-faint:var(--sunken)]',
          className,
        )}
        aria-hidden="true"
      >
        <CategoryGlyph variant={variant} />
      </svg>
    </>
  );
}
