// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const CARDS = ['Glass Deck', 'Shader Deck', 'Motion Deck'];
export function Lw3dHolographicDeck() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[165px] w-[240px]" style={{ perspective: '800px' }}>
        {CARDS.map((title, i) => {
          const offset = (i - idx + CARDS.length) % CARDS.length;
          return (
            <motion.button key={title} type="button" onClick={() => setIdx((idx + 1) % CARDS.length)}
              animate={{ x: offset * 14, y: offset * -8, z: -offset * 60, rotateY: offset * -8, opacity: 1 - offset * 0.25 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              style={{ zIndex: CARDS.length - offset }}
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-950 p-4 text-left text-white shadow-xl">
              <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(125deg, rgba(77,163,255,0.22), transparent 45%, rgba(255,255,255,0.12) 70%, transparent)' }} />
              <span className="relative font-mono text-[10px] text-neutral-400">HOLO 0{i + 1}</span>
              <span className="relative text-[15px] font-semibold">{title}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
export default Lw3dHolographicDeck;
