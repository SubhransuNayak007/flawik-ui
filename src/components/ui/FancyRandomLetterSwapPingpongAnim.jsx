import React, { useRef } from 'react';
import { motion, useAnimate, useReducedMotion } from 'framer-motion';

export default function FancyRandomLetterSwapPingpongAnim({
  label,
  reverse = true,
  transition = { type: 'spring', duration: 0.7 },
  staggerDuration = 0.025,
  className = '',
  onClick,
  ...props
}) {
  const [scope, animate] = useAnimate();
  const isHoveredRef = useRef(false);
  const orderRef = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  const hoverStart = () => {
    if (isHoveredRef.current || prefersReducedMotion) return;
    isHoveredRef.current = true;
    orderRef.current = Array.from({ length: label.length }, (_, i) => i).sort(
      () => Math.random() - 0.5
    );

    orderRef.current.forEach((randomIndex, i) => {
      const t = { ...transition, delay: i * staggerDuration };
      animate(`.letter-${randomIndex}`, { y: reverse ? '100%' : '-100%' }, t);
      animate(`.letter-secondary-${randomIndex}`, { y: '0%' }, t);
    });
  };

  const hoverEnd = () => {
    if (prefersReducedMotion) return;
    isHoveredRef.current = false;
    const order =
      orderRef.current.length === label.length
        ? orderRef.current
        : Array.from({ length: label.length }, (_, i) => i);

    order.forEach((randomIndex, i) => {
      const t = { ...transition, delay: i * staggerDuration };
      animate(`.letter-${randomIndex}`, { y: '0%' }, t);
      animate(`.letter-secondary-${randomIndex}`, { y: reverse ? '-100%' : '100%' }, t);
    });
  };

  return (
    <motion.span
      ref={scope}
      onHoverStart={hoverStart}
      onHoverEnd={hoverEnd}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}
      {...props}
    >
      <span className="sr-only">{label}</span>
      {label.split('').map((letter, i) => (
        <span key={i} className="relative flex whitespace-pre" aria-hidden="true">
          <motion.span className={`letter-${i} relative inline-block`} initial={{ y: '0%' }}>
            {letter}
          </motion.span>
          <motion.span
            className={`letter-secondary-${i} absolute top-0 left-0 inline-block`}
            initial={{ y: reverse ? '-100%' : '100%' }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
