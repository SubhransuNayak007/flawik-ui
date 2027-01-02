// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const DECK = [
  { id: 1, title: 'Miso', body: 'East windowsill in early morning sun.' },
  { id: 2, title: 'Biscuit', body: 'Top archive crate beside the manuals.' },
  { id: 3, title: 'Pepper', body: 'Watching rain cross the glass pane.' },
];
export function LwCardStack() {
  const [order, setOrder] = useState([0, 1, 2]);
  const cycle = () => setOrder(([a, ...rest]) => [...rest, a]);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[155px] w-[260px]">
        {order.map((idx, pos) => {
          const item = DECK[idx];
          return (
            <motion.button key={item.id} type="button" onClick={cycle}
              animate={{ y: pos * 10, scale: 1 - pos * 0.05, opacity: 1 - pos * 0.18 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              style={{ zIndex: DECK.length - pos }}
              className={`absolute inset-x-0 top-0 rounded-2xl border p-4 text-left shadow-md ${pos === 0 ? 'border-[var(--component-accent)] bg-[var(--surface)]' : 'border-[var(--border)] bg-[var(--sunken)]'}`}>
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">0{item.id}</span>
              <p className="mt-1 text-[15px] font-semibold text-[var(--text-primary)]">{item.title}</p>
              <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{item.body}</p>
            </motion.button>
          );
        })}
      </div>
      <span className="text-[11px] text-[var(--text-subtle)]">Click top card to cycle</span>
    </div>
  );
}
export default LwCardStack;
