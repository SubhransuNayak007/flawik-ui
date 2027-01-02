import React from 'react';
import { Mic } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataIconRipple — icon surrounded by a pulsing concentric ring ripple.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataIconRipple({
  icon: Icon = Mic,
  iconSize = 24,
  iconColor = 'var(--text-primary)',
  borderColor = 'var(--component-accent)',
  inset = '10px',
  className,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn('group relative flex items-center justify-center', className)}>
      <Icon size={iconSize} color={iconColor} aria-hidden="true" />
      <div
        className={cn(
          'pointer-events-none absolute rounded-full border-2',
          !prefersReduced && 'animate-ping',
        )}
        style={{
          borderColor,
          top: `-${inset}`,
          bottom: `-${inset}`,
          left: `-${inset}`,
          right: `-${inset}`,
        }}
      />
    </div>
  );
}
