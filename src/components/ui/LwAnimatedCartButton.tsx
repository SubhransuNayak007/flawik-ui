// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';
export function LwAnimatedCartButton() {
  const [done, setDone] = useState(false);
  const trigger = () => {
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <motion.button type="button" onClick={trigger} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
        done ? 'border-[#007aff] bg-[#0071eb] text-white' : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]'
      }`}>
      {done ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
      <span>{done ? 'Added' : 'Animated Cart'}</span>
    </motion.button>
  );
}
export default LwAnimatedCartButton;