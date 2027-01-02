import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbCurvedLoop({
  text = 'MISO * BISCUIT * NORI * FLAWIK * ',
  curveHeight = 38,
  duration = 14,
  className = '',
}) {
  const pathId = useId();
  const reduced = useReducedMotion();
  const repeated = `${text}${text}${text}`;

  return (
    <div className={`w-full overflow-hidden select-none ${className}`}>
      <svg viewBox="0 0 600 110" className="h-[110px] w-full overflow-visible" aria-label={text}>
        <defs>
          <path
            id={pathId}
            d={`M -120 68 Q 150 ${68 - curveHeight} 300 68 T 720 68`}
            fill="none"
          />
        </defs>
        <text className="fill-[var(--text-primary)] text-[18px] font-semibold tracking-[0.14em]">
          <textPath href={`#${pathId}`} startOffset="0%">
            {repeated}
            {!reduced && (
              <animate
                attributeName="startOffset"
                from="0%"
                to="-33.33%"
                dur={`${duration}s`}
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
        <motion.circle
          cx="300"
          cy="68"
          r="3"
          className="fill-[var(--component-accent,#007aff)]"
          animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </svg>
    </div>
  );
}
