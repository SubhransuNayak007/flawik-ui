import React, { useMemo, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export default function FancyScrollAndSwapText({
  children,
  as: Component = 'span',
  offset = ['0 1', '1 0'],
  className = '',
  containerRef,
  springConfig = { stiffness: 220, damping: 30 },
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const text = useMemo(() => (typeof children === 'string' ? children : String(children ?? '')), [children]);

  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: ref,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, springConfig);
  const topY = useTransform(smoothProgress, [0, 1], ['0%', '-100%']);
  const bottomY = useTransform(smoothProgress, [0, 1], ['100%', '0%']);

  return (
    <Component
      ref={ref}
      className={`relative inline-flex items-center justify-center overflow-hidden p-0 ${className}`}
      {...props}
    >
      <span className="relative text-transparent select-none" aria-hidden="true">
        {text}
      </span>
      <motion.span className="absolute" style={prefersReducedMotion ? undefined : { y: topY }}>
        {text}
      </motion.span>
      <motion.span
        className="absolute"
        style={prefersReducedMotion ? { y: '100%' } : { y: bottomY }}
        aria-hidden="true"
      >
        {text}
      </motion.span>
    </Component>
  );
}
