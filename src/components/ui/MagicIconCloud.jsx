import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layers, Cpu, Globe, Shield, Zap } from 'lucide-react';

const NODES = [
  { Icon: Code2, x: '50%', y: '12%' },
  { Icon: Layers, x: '84%', y: '34%' },
  { Icon: Cpu, x: '78%', y: '74%' },
  { Icon: Globe, x: '22%', y: '74%' },
  { Icon: Shield, x: '16%', y: '34%' },
  { Icon: Zap, x: '50%', y: '50%' },
];

/**
 * MagicIconCloud — slowly orbiting cluster of crisp monochrome & blue icon badges.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicIconCloud() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
      className="relative h-44 w-44 rounded-full border border-dashed border-[var(--border-strong)]"
    >
      {NODES.map(({ Icon, x, y }, i) => (
        <motion.div
          key={i}
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
          style={{ left: x, top: y }}
          className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border shadow-xs ${
            i === 5
              ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </motion.div>
      ))}
    </motion.div>
  );
}
