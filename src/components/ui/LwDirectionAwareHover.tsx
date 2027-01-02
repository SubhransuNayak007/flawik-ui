// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwDirectionAwareHover() {
  const [dir, setDir] = useState({ x: 0, y: 0, on: false });
  const getDir = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    return Math.abs(x) > Math.abs(y) ? { x: x > 0 ? 40 : -40, y: 0 } : { x: 0, y: y > 0 ? 40 : -40 };
  };
  return (
    <div onMouseEnter={(e) => setDir({ ...getDir(e), on: true })} onMouseLeave={(e) => setDir({ ...getDir(e), on: false })}
      className="relative flex h-[170px] w-[260px] items-end overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white">
      <motion.div animate={{ x: dir.on ? 0 : dir.x, y: dir.on ? 0 : dir.y, opacity: dir.on ? 1 : 0 }}
        transition={{ duration: 0.24 }} className="absolute inset-0 bg-[#0071eb]/30" />
      <div className="relative z-10">
        <p className="text-[14px] font-semibold">Direction Aware</p>
        <p className="text-[11px] text-neutral-300">Enter from any edge.</p>
      </div>
    </div>
  );
}
export default LwDirectionAwareHover;
