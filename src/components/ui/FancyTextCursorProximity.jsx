import React, { forwardRef, useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';

function useMousePosRef(containerRef) {
  const posRef = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    const update = (x, y) => {
      if (containerRef?.current) {
        const rect = containerRef.current.getBoundingClientRect();
        posRef.current = { x: x - rect.left, y: y - rect.top };
      } else {
        posRef.current = { x, y };
      }
    };
    const onMove = (e) => update(e.clientX, e.clientY);
    const onTouch = (e) => {
      if (e.touches[0]) update(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [containerRef]);
  return posRef;
}

const FancyTextCursorProximity = forwardRef(function FancyTextCursorProximity(
  {
    children,
    as = 'span',
    styles = {
      transform: { from: 'scale(1)', to: 'scale(1.35)' },
    },
    containerRef,
    radius = 80,
    falloff = 'gaussian',
    className = '',
    ...props
  },
  ref
) {
  const letterRefs = useRef([]);
  const mousePositionRef = useMousePosRef(containerRef);
  const prefersReducedMotion = useReducedMotion();
  const text = React.Children.toArray(children).join('');

  useAnimationFrame(() => {
    if (prefersReducedMotion || !containerRef?.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();

    letterRefs.current.forEach((letterEl) => {
      if (!letterEl) return;
      const rect = letterEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - containerRect.left;
      const cy = rect.top + rect.height / 2 - containerRect.top;
      const distance = Math.hypot(mousePositionRef.current.x - cx, mousePositionRef.current.y - cy);
      const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
      const proximity =
        falloff === 'exponential'
          ? norm * norm
          : falloff === 'gaussian'
            ? Math.exp(-Math.pow(distance / (radius / 2), 2) / 2)
            : norm;

      if (styles.scale) {
        const s = styles.scale.from + (styles.scale.to - styles.scale.from) * proximity;
        letterEl.style.transform = `scale(${s.toFixed(3)})`;
      } else if (styles.y) {
        const y = styles.y.from + (styles.y.to - styles.y.from) * proximity;
        letterEl.style.transform = `translateY(${y.toFixed(2)}px)`;
      }
      if (styles.opacity) {
        const op = styles.opacity.from + (styles.opacity.to - styles.opacity.from) * proximity;
        letterEl.style.opacity = String(op.toFixed(3));
      }
    });
  });

  const Component = as;
  const words = text.split(' ');
  let idx = 0;

  return (
    <Component ref={ref} className={`inline-block ${className}`} {...props}>
      <span className="sr-only">{text}</span>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block" aria-hidden="true">
          {word.split('').map((letter) => {
            const currentIdx = idx++;
            return (
              <motion.span
                key={currentIdx}
                ref={(el) => {
                  letterRefs.current[currentIdx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {letter}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 && <span className="whitespace-pre"> </span>}
        </span>
      ))}
    </Component>
  );
});

export default FancyTextCursorProximity;
