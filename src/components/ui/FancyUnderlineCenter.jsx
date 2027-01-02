import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FancyUnderlineCenter({
  children,
  as: Component = 'span',
  className = '',
  transition = { duration: 0.25, ease: 'easeInOut' },
  underlineHeightRatio = 0.08,
  underlinePaddingRatio = 0.04,
  ...props
}) {
  const textRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      if (!textRef.current) return;
      const fontSize = parseFloat(getComputedStyle(textRef.current).fontSize) || 16;
      textRef.current.style.setProperty('--underline-height', `${fontSize * underlineHeightRatio}px`);
      textRef.current.style.setProperty('--underline-padding', `${fontSize * underlinePaddingRatio}px`);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [underlineHeightRatio, underlinePaddingRatio]);

  return (
    <motion.span
      ref={textRef}
      initial="hidden"
      whileHover="visible"
      className={`relative inline-block cursor-pointer ${className}`}
      {...props}
    >
      <Component>{children}</Component>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-full bg-current"
        style={{
          height: 'var(--underline-height, 2px)',
          bottom: 'calc(-1 * var(--underline-padding, 2px))',
          transformOrigin: 'center',
        }}
        variants={{
          hidden: { scaleX: 0 },
          visible: { scaleX: 1, transition: prefersReducedMotion ? { duration: 0 } : transition },
        }}
      />
    </motion.span>
  );
}
