import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * LightRays — soft overhead shafts of neutral/blue light gently breathing across a dark canvas.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function LightRays({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const rays = [
    { left: '12%', rotate: -18, delay: 0 },
    { left: '38%', rotate: -6, delay: 0.7 },
    { left: '62%', rotate: 8, delay: 1.4 },
    { left: '84%', rotate: 20, delay: 0.3 },
  ];

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden bg-neutral-950 ${className}`}>
      {rays.map((ray, i) => (
        <motion.div
          key={i}
          style={{
            left: ray.left,
            rotate: `${ray.rotate}deg`,
            background:
              i % 2 === 0
                ? 'linear-gradient(180deg, rgba(77,163,255,0.28) 0%, transparent 78%)'
                : 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 72%)',
          }}
          animate={reduceMotion ? undefined : { opacity: [0.35, 0.85, 0.35] }}
          transition={{ repeat: Infinity, duration: 4.2 + i * 0.6, delay: ray.delay, ease: 'easeInOut' }}
          className="absolute -top-12 h-[140%] w-24 -translate-x-1/2 blur-xl"
        />
      ))}
    </div>
  );
}
