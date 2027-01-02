import React, { createContext, useCallback, useContext, useEffect, useId, useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';

const FloatingContext = createContext(null);

function useMousePositionRef(containerRef) {
  const positionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = (x, y) => {
      if (containerRef?.current) {
        const rect = containerRef.current.getBoundingClientRect();
        positionRef.current = {
          x: x - rect.left - rect.width / 2,
          y: y - rect.top - rect.height / 2,
        };
      } else {
        positionRef.current = { x, y };
      }
    };

    const onMouseMove = (ev) => updatePosition(ev.clientX, ev.clientY);
    const onTouchMove = (ev) => {
      if (ev.touches[0]) updatePosition(ev.touches[0].clientX, ev.touches[0].clientY);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [containerRef]);

  return positionRef;
}

export function FancyParallaxFloatingElement({ children, className = '', depth = 1 }) {
  const elementRef = useRef(null);
  const id = useId();
  const context = useContext(FloatingContext);

  useEffect(() => {
    if (!elementRef.current || !context) return undefined;
    context.registerElement(id, elementRef.current, depth ?? 0.5);
    return () => context.unregisterElement(id);
  }, [context, depth, id]);

  return (
    <div ref={elementRef} className={`absolute will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export default function FancyParallaxFloating({
  children,
  className = '',
  sensitivity = 1,
  easingFactor = 0.06,
  ...props
}) {
  const containerRef = useRef(null);
  const elementsMap = useRef(new Map());
  const mousePositionRef = useMousePositionRef(containerRef);
  const prefersReducedMotion = useReducedMotion();

  const registerElement = useCallback((id, element, depth) => {
    elementsMap.current.set(id, {
      element,
      depth,
      currentPosition: { x: 0, y: 0 },
    });
  }, []);

  const unregisterElement = useCallback((id) => {
    elementsMap.current.delete(id);
  }, []);

  useAnimationFrame(() => {
    if (!containerRef.current || prefersReducedMotion) return;
    elementsMap.current.forEach((data) => {
      const strength = (data.depth * sensitivity) / 16;
      const targetX = mousePositionRef.current.x * strength;
      const targetY = mousePositionRef.current.y * strength;
      data.currentPosition.x += (targetX - data.currentPosition.x) * easingFactor;
      data.currentPosition.y += (targetY - data.currentPosition.y) * easingFactor;
      data.element.style.transform = `translate3d(${data.currentPosition.x}px, ${data.currentPosition.y}px, 0)`;
    });
  });

  return (
    <FloatingContext.Provider value={{ registerElement, unregisterElement }}>
      <div
        ref={containerRef}
        className={`relative h-full w-full overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </div>
    </FloatingContext.Provider>
  );
}
