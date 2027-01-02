import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_SHAPES = [
  { id: 'tabby', label: 'Tabby', accent: false, rotate: -8, x: 18, y: 12 },
  { id: 'siamese', label: 'Siamese', accent: true, rotate: 6, x: 108, y: 20 },
  { id: 'calico', label: 'Calico', accent: false, rotate: -4, x: 204, y: 8 },
  { id: 'folio', label: 'Folio', accent: false, rotate: 9, x: 56, y: 66 },
  { id: 'index', label: 'Index', accent: false, rotate: -7, x: 148, y: 70 },
];

/**
 * KokonutShapeHero — hero section with interactive, draggable pill shapes that settle into a pile.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutShapeHero({
  eyebrow = 'Flawik Cat Library',
  title = 'Components that settle with weight',
  description = 'Drag or toss the pills below to rearrange the shelf.',
  shapes = DEFAULT_SHAPES,
  as: Heading = 'h2',
  className = '',
}) {
  const [dropKey, setDropKey] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
    >
      <div className="relative z-10 max-w-md">
        {eyebrow && (
          <div className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">{eyebrow}</div>
        )}
        <Heading className="mt-1 text-[22px] font-semibold leading-tight tracking-tight text-[var(--text-primary)]">
          {title}
        </Heading>
        {description && (
          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">{description}</p>
        )}
        <button
          type="button"
          onClick={() => setDropKey((k) => k + 1)}
          className="mt-3 inline-flex h-8 cursor-pointer items-center rounded-lg border border-[var(--border-strong)] bg-[var(--sunken)] px-3 text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Re-drop shapes
        </button>
      </div>

      <div className="relative mt-6 h-[126px] w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-2">
        {shapes.map((shape, idx) => (
          <motion.div
            key={`${dropKey}-${shape.id}`}
            drag={!reduceMotion}
            dragConstraints={{ top: -20, left: -12, right: 240, bottom: 20 }}
            dragElastic={0.2}
            initial={reduceMotion ? false : { y: -48, opacity: 0, rotate: shape.rotate * 2 }}
            animate={{ y: shape.y, x: shape.x, opacity: 1, rotate: shape.rotate }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
              delay: reduceMotion ? 0 : idx * 0.05,
            }}
            whileDrag={{ scale: 1.06, zIndex: 20 }}
            style={{ position: 'absolute', top: 0, left: 0 }}
            className={`inline-flex h-9 cursor-grab select-none items-center rounded-full border px-4 text-[12px] font-semibold shadow-sm active:cursor-grabbing ${
              shape.accent
                ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
            }`}
          >
            {shape.label}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
