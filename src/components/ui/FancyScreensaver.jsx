import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';

function useElementDimensions(ref) {
  const [dims, setDims] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => {
      if (ref?.current) {
        const rect = ref.current.getBoundingClientRect();
        setDims({ width: rect.width, height: rect.height });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [ref]);
  return dims;
}

export default function FancyScreensaver({
  children,
  speed = 2.5,
  startPosition = { x: 15, y: 20 },
  startAngle = 38,
  containerRef,
  className = '',
}) {
  const elementRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const angle = useRef((startAngle * Math.PI) / 180);
  const prefersReducedMotion = useReducedMotion();

  const containerDimensions = useElementDimensions(containerRef);
  const elementDimensions = useElementDimensions(elementRef);

  useEffect(() => {
    if (containerDimensions.width && containerDimensions.height) {
      const initialX =
        (startPosition.x / 100) * Math.max(0, containerDimensions.width - elementDimensions.width);
      const initialY =
        (startPosition.y / 100) * Math.max(0, containerDimensions.height - elementDimensions.height);
      x.set(initialX);
      y.set(initialY);
    }
  }, [containerDimensions, elementDimensions, startPosition.x, startPosition.y, x, y]);

  useAnimationFrame(() => {
    if (prefersReducedMotion || !containerDimensions.width || !elementDimensions.width) return;
    let newX = x.get() + Math.cos(angle.current) * speed;
    let newY = y.get() + Math.sin(angle.current) * speed;

    if (newX <= 0 || newX + elementDimensions.width >= containerDimensions.width) {
      angle.current = Math.PI - angle.current;
      newX = Math.max(0, Math.min(newX, containerDimensions.width - elementDimensions.width));
    }
    if (newY <= 0 || newY + elementDimensions.height >= containerDimensions.height) {
      angle.current = -angle.current;
      newY = Math.max(0, Math.min(newY, containerDimensions.height - elementDimensions.height));
    }

    x.set(newX);
    y.set(newY);
  });

  return (
    <motion.div
      ref={elementRef}
      style={{ position: 'absolute', top: 0, left: 0, x, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
