import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';

export default function FancyUnderlineComesInGoesOut({
  children,
  as: Component = 'span',
  direction = 'left',
  className = '',
  underlineHeightRatio = 0.08,
  underlinePaddingRatio = 0.04,
  transition = { duration: 0.35, ease: 'easeInOut' },
  ...props
}) {
  const controls = useAnimationControls();
  const [blocked, setBlocked] = useState(false);
  const textRef = useRef(null);
  const lineRef = useRef(null);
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

  const handleHover = async () => {
    if (blocked || prefersReducedMotion || !lineRef.current) return;
    setBlocked(true);
    lineRef.current.style.transformOrigin = direction === 'left' ? 'left' : 'right';
    await controls.start({ scaleX: 1, transition });
    lineRef.current.style.transformOrigin = direction === 'left' ? 'right' : 'left';
    await controls.start({ scaleX: 0, transition });
    setBlocked(false);
  };

  return (
    <motion.span
      ref={textRef}
      onHoverStart={handleHover}
      className={`relative inline-block cursor-pointer ${className}`}
      {...props}
    >
      <Component>{children}</Component>
      <motion.span
        ref={lineRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 w-full bg-current"
        style={{
          height: 'var(--underline-height, 2px)',
          bottom: 'calc(-1 * var(--underline-padding, 2px))',
          transformOrigin: direction === 'left' ? 'left' : 'right',
        }}
        initial={{ scaleX: 0 }}
        animate={controls}
      />
    </motion.span>
  );
}
