import React, { useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';

/**
 * MagicPointer — spring-damped custom pointer badge following cursor
 * movement smoothly inside an interactive stage.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicPointer({ className = '' }) {
  const [inside, setInside] = useState(false);
  const [label, setLabel] = useState('Miso');
  const x = useSpring(150, { stiffness: 420, damping: 32 });
  const y = useSpring(90, { stiffness: 420, damping: 32 });

  return (
    <div
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      className={`relative flex h-48 w-full max-w-[340px] cursor-none flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}
    >
      <p className="text-[13px] font-semibold text-[var(--text-primary)]">Move inside this stage</p>
      <div className="flex gap-1.5">
        {['Miso', 'Biscuit', 'Pixel'].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setLabel(name)}
            aria-pressed={label === name}
            className={`cursor-none rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              label === name ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <motion.div
        aria-hidden="true"
        style={{ x, y, translateX: '-4px', translateY: '-4px' }}
        animate={{ opacity: inside ? 1 : 0, scale: inside ? 1 : 0.75 }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none absolute top-0 left-0 flex items-start gap-1"
      >
        <MousePointer2 className="h-4 w-4 fill-[var(--component-accent,#007aff)] text-[var(--component-accent,#007aff)]" />
        <span className="mt-3 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-2 py-0.5 text-[10.5px] font-semibold text-white shadow-sm">
          {label}
        </span>
      </motion.div>
    </div>
  );
}
