// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const PAGES = [
  { num: '01', title: 'Field Notes', body: 'Miso claims the east sill from 08:15 until noon.' },
  { num: '02', title: 'Shelf Index', body: 'Biscuit rotates between paperbacks and linen boxes.' },
  { num: '03', title: 'Rain Study', body: 'Pepper watches droplets cross the studio glass.' },
  { num: '04', title: 'Evening Log', body: 'Nori sleeps beside the mechanical keyboard.' },
];
export function ThreeDImagePageflip() {
  const [page, setPage] = useState(0);
  const next = () => setPage(p => (p + 1) % PAGES.length);
  const prev = () => setPage(p => (p - 1 + PAGES.length) % PAGES.length);
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
      <div className="relative h-[180px] w-full rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-4" style={{ perspective: '900px' }}>
        <div className="relative flex h-full w-full overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
          <div className="flex w-1/2 flex-col justify-between border-r border-[var(--border)] p-4">
            <span className="font-mono text-[10px] text-[var(--text-subtle)]">Page {PAGES[page].num}</span>
            <p className="text-[15px] font-semibold text-[var(--text-primary)]">{PAGES[page].title}</p>
          </div>
          <motion.div key={page} initial={{ rotateY: -65, opacity: 0.4 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            className="flex w-1/2 flex-col justify-between bg-[var(--elevated)] p-4">
            <span className="font-mono text-[10px] text-[var(--component-accent)]">Leaf</span>
            <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">{PAGES[page].body}</p>
          </motion.div>
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={prev} className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--sunken)]">Prev</button>
        <button type="button" onClick={next} className="rounded-full bg-[var(--component-accent-fill)] px-3 py-1 text-[12px] font-medium text-white hover:opacity-90">Flip page</button>
      </div>
    </div>
  );
}
export default ThreeDImagePageflip;