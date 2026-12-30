import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS = [
  { id: '01', name: 'Miso', desc: 'East windowsill' },
  { id: '02', name: 'Clover', desc: 'Cardboard tray' },
  { id: '03', name: 'Juniper', desc: 'Quiet bookshelf' },
  { id: '04', name: 'Nori', desc: 'Hallway runner' },
  { id: '05', name: 'Biscuit', desc: 'Folded blanket' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultThreeDCarousel — perspective 3D orbiting ring carousel rotated via
 * smooth GPU transforms and interactive prev/next buttons.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultThreeDCarousel({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const anglePer = 360 / ITEMS.length;

  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center gap-4 ${className}`}>
      <div className="relative flex h-[190px] w-full items-center justify-center" style={{ perspective: '860px' }}>
        <motion.div
          animate={{ rotateY: reduceMotion ? 0 : -step * anglePer }}
          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[132px] w-[144px]"
        >
          {ITEMS.map((item, i) => {
            const active = ((step % ITEMS.length) + ITEMS.length) % ITEMS.length === i;
            return (
              <div
                key={item.id}
                style={{
                  transform: `rotateY(${i * anglePer}deg) translateZ(165px)`,
                  backfaceVisibility: 'hidden',
                }}
                className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-3.5 shadow-xl ${
                  active
                    ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                <span className={`font-mono text-[10px] font-semibold ${active ? 'text-white/80' : 'text-[var(--text-subtle)]'}`}>
                  {item.id}
                </span>
                <div>
                  <p className="text-[15px] font-semibold">{item.name}</p>
                  <p className={`text-[11px] ${active ? 'text-white/85' : 'text-[var(--text-secondary)]'}`}>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          aria-label="Previous slide"
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] ${FOCUS}`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="w-16 text-center font-mono text-[12px] font-semibold tabular-nums text-[var(--text-secondary)]">
          {((step % ITEMS.length) + ITEMS.length) % ITEMS.length + 1} / {ITEMS.length}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => s + 1)}
          aria-label="Next slide"
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] ${FOCUS}`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
