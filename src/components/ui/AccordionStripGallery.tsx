import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PANELS = [
  { id: '01', title: 'Mochi', note: 'Morning sunbeam check along the east window.' },
  { id: '02', title: 'Nori', note: 'Catalogs every button hover state by paw.' },
  { id: '03', title: 'Biscuit', note: 'Guards the mechanical keyboard warm spot.' },
  { id: '04', title: 'Yuzu', note: 'Tests dark mode contrast past midnight.' },
];

export default function AccordionStripGallery() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-52 w-full max-w-xl gap-2">
      {PANELS.map((panel, idx) => {
        const open = idx === active;
        return (
          <motion.button
            key={panel.id}
            type="button"
            onClick={() => setActive(idx)}
            onMouseEnter={() => setActive(idx)}
            animate={{ flexGrow: open ? 4 : 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className={`relative flex min-w-[48px] flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              open
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]'
            }`}
          >
            <span className="text-[11px] font-semibold opacity-70" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {panel.id}
            </span>
            <div>
              <p className={`font-semibold tracking-[-0.02em] ${open ? 'text-[20px]' : 'text-[13px]'}`}>
                {panel.title}
              </p>
              {open && (
                <p className="mt-1 text-[12px] leading-relaxed opacity-80">{panel.note}</p>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
