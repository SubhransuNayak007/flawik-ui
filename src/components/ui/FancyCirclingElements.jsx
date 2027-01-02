import React, { Children, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

function CirclingItem({
  child,
  index,
  total,
  radius,
  duration,
  direction,
  paused,
  reducedMotion,
}) {
  const angleOffset = (index * 360) / Math.max(1, total);
  const rotation = useMotionValue(angleOffset);

  useAnimationFrame((_, delta) => {
    if (paused || reducedMotion) return;
    const degPerSec = 360 / Math.max(0.5, duration);
    const dir = direction === 'reverse' ? -1 : 1;
    rotation.set((rotation.get() + dir * degPerSec * (delta / 1000)) % 360);
  });

  const x = useTransform(rotation, (deg) => Math.cos((deg * Math.PI) / 180) * radius);
  const y = useTransform(rotation, (deg) => Math.sin((deg * Math.PI) / 180) * radius);

  return (
    <motion.div
      style={{ x, y }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      {child}
    </motion.div>
  );
}

export default function FancyCirclingElements({
  children,
  radius = 84,
  duration = 10,
  direction = 'normal',
  className = '',
  pauseOnHover = true,
}) {
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const childArray = Children.toArray(children);

  return (
    <div
      className={`relative z-0 ${className}`}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      {childArray.map((child, index) => (
        <CirclingItem
          key={index}
          child={child}
          index={index}
          total={childArray.length}
          radius={radius}
          duration={duration}
          direction={direction}
          paused={paused}
          reducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  );
}
