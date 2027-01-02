import React, { forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const FancyTextHighlighter = forwardRef(function FancyTextHighlighter(
  {
    children,
    as = 'span',
    triggerType = 'hover',
    transition = { type: 'spring', duration: 0.8, bounce: 0 },
    useInViewOptions = { once: true, amount: 0.2 },
    className = '',
    highlightColor = 'rgba(0, 122, 255, 0.2)',
    direction = 'ltr',
    ...props
  },
  ref
) {
  const componentRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [overrideDirection, setOverrideDirection] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const currentDirection = overrideDirection || direction;
  const inViewResult = useInView(componentRef, useInViewOptions);
  const isInView = triggerType === 'inView' ? inViewResult : false;

  useImperativeHandle(ref, () => ({
    animate: (dir) => {
      if (dir) setOverrideDirection(dir);
      setIsAnimating(true);
    },
    reset: () => setIsAnimating(false),
  }));

  const shouldAnimate =
    triggerType === 'hover'
      ? isHovered
      : triggerType === 'inView'
        ? isInView
        : triggerType === 'ref'
          ? isAnimating
          : triggerType === 'auto';

  const getBackgroundSize = (active) => {
    if (currentDirection === 'ttb' || currentDirection === 'btt') {
      return active ? '100% 100%' : '100% 0%';
    }
    return active ? '100% 100%' : '0% 100%';
  };

  const backgroundPosition = useMemo(() => {
    if (currentDirection === 'rtl') return '100% 0%';
    if (currentDirection === 'btt') return '0% 100%';
    return '0% 0%';
  }, [currentDirection]);

  const Component = as;

  return (
    <Component
      ref={componentRef}
      onMouseEnter={() => triggerType === 'hover' && setIsHovered(true)}
      onMouseLeave={() => triggerType === 'hover' && setIsHovered(false)}
      className={`inline ${className}`}
      {...props}
    >
      <motion.span
        className="inline rounded-[4px] px-1"
        style={{
          backgroundImage: `linear-gradient(${highlightColor}, ${highlightColor})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition,
          boxDecorationBreak: 'clone',
          WebkitBoxDecorationBreak: 'clone',
        }}
        initial={{ backgroundSize: getBackgroundSize(false) }}
        animate={{ backgroundSize: getBackgroundSize(shouldAnimate) }}
        transition={prefersReducedMotion ? { duration: 0 } : transition}
      >
        {children}
      </motion.span>
    </Component>
  );
});

export default FancyTextHighlighter;
