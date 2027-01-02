import React, { forwardRef, useEffect, useMemo, useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';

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

const FancyVariableFontCursorProximity = forwardRef(function FancyVariableFontCursorProximity(
  {
    children,
    as: Component = 'span',
    fromFontVariationSettings = "'wght' 300",
    toFontVariationSettings = "'wght' 900",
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

  const parsedSettings = useMemo(() => {
    const parse = (str) =>
      new Map(
        str
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => {
            const [name, value] = s.split(' ');
            return [name.replace(/['"]/g, ''), parseFloat(value)];
          })
      );
    const fromMap = parse(fromFontVariationSettings);
    const toMap = parse(toFontVariationSettings);
    return Array.from(fromMap.entries()).map(([axis, fromValue]) => ({
      axis,
      fromValue,
      toValue: toMap.get(axis) ?? fromValue,
    }));
  }, [fromFontVariationSettings, toFontVariationSettings]);

  useAnimationFrame(() => {
    if (prefersReducedMotion || !containerRef?.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();

    letterRefs.current.forEach((letterEl) => {
      if (!letterEl) return;
      const rect = letterEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - containerRect.left;
      const cy = rect.top + rect.height / 2 - containerRect.top;
      const distance = Math.hypot(mousePositionRef.current.x - cx, mousePositionRef.current.y - cy);
      if (distance >= radius) {
        letterEl.style.fontVariationSettings = fromFontVariationSettings;
        return;
      }
      const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
      const proximity =
        falloff === 'exponential'
          ? norm * norm
          : falloff === 'gaussian'
            ? Math.exp(-Math.pow(distance / (radius / 2), 2) / 2)
            : norm;

      letterEl.style.fontVariationSettings = parsedSettings
        .map(({ axis, fromValue, toValue }) => `'${axis}' ${(fromValue + (toValue - fromValue) * proximity).toFixed(1)}`)
        .join(', ');
    });
  });

  const text = String(children ?? '');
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
              <span
                key={currentIdx}
                ref={(el) => {
                  letterRefs.current[currentIdx] = el;
                }}
                style={{ fontVariationSettings: fromFontVariationSettings }}
                className="inline-block"
              >
                {letter}
              </span>
            );
          })}
          {wordIndex < words.length - 1 && <span className="whitespace-pre"> </span>}
        </span>
      ))}
    </Component>
  );
});

export default FancyVariableFontCursorProximity;
