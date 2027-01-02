// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function RollingText3D({
  text = 'Flawik Index',
  className = '',
}: {
  text?: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex cursor-pointer flex-wrap text-[28px] font-semibold tracking-tight text-[var(--text-primary)] ${className}`}
      style={{ perspective: '600px' }}
    >
      {text.split('').map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          animate={{ rotateX: hovered ? 360 : 0 }}
          transition={{ duration: 0.5, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
          style={{ transformStyle: 'preserve-3d', minWidth: ch === ' ' ? '0.32em' : undefined }}
        >
          {ch}
        </motion.span>
      ))}
    </div>
  );
}

export default RollingText3D;
