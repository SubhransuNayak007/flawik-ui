import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
} from 'react';
import { useReducedMotion } from 'framer-motion';

const AttractorContext = createContext(null);

function resolveCoord(val, containerSize, elSize) {
  if (typeof val === 'string' && val.endsWith('%')) {
    return (parseFloat(val) / 100) * containerSize;
  }
  if (typeof val === 'number') {
    return val > 0 && val <= 1 ? val * containerSize : val;
  }
  return Math.max(elSize / 2, containerSize / 2);
}

export function FancyCursorAttractorBody({
  children,
  className = '',
  x = '50%',
  y = '30%',
  angle = 0,
  isDraggable = true,
  restitution = 0.55,
  friction = 0.985,
  isStatic = false,
}) {
  const elementRef = useRef(null);
  const id = useId();
  const context = useContext(AttractorContext);

  useEffect(() => {
    if (!elementRef.current || !context) return undefined;
    context.registerElement(id, elementRef.current, {
      x,
      y,
      angle,
      isDraggable,
      restitution,
      friction,
      isStatic,
    });
    return () => context.unregisterElement(id);
  }, [context, id, x, y, angle, isDraggable, restitution, friction, isStatic]);

  return (
    <div
      ref={elementRef}
      className={`absolute top-0 left-0 select-none will-change-transform ${
        isDraggable ? 'cursor-grab active:cursor-grabbing' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

const FancyCursorAttractorAndGravity = forwardRef(function FancyCursorAttractorAndGravity(
  {
    children,
    attractorPoint = { x: 0.5, y: 0.5 },
    attractorStrength = 0.04,
    cursorStrength = 0.35,
    cursorFieldRadius = 110,
    autoStart = true,
    className = '',
  },
  ref
) {
  const containerRef = useRef(null);
  const bodiesRef = useRef(new Map());
  const rafRef = useRef(null);
  const stepRef = useRef(null);
  const isRunningRef = useRef(false);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const dragRef = useRef({ id: null, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0 });
  const prefersReducedMotion = useReducedMotion();

  const placeInitial = useCallback((body) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const w = body.el.offsetWidth || 60;
    const h = body.el.offsetHeight || 36;
    const cx = resolveCoord(body.opts.x, rect.width, w);
    const cy = resolveCoord(body.opts.y, rect.height, h);
    body.x = cx;
    body.y = cy;
    body.vx = 0;
    body.vy = 0;
    body.w = w;
    body.h = h;
    body.angle = body.opts.angle || 0;
    body.el.style.transform = `translate3d(${cx - w / 2}px, ${cy - h / 2}px, 0) rotate(${body.angle}deg)`;
  }, []);

  const registerElement = useCallback(
    (id, el, opts) => {
      const body = { el, opts, x: 0, y: 0, vx: 0, vy: 0, w: 60, h: 36, angle: opts.angle || 0 };
      bodiesRef.current.set(id, body);
      placeInitial(body);
    },
    [placeInitial]
  );

  const unregisterElement = useCallback((id) => {
    bodiesRef.current.delete(id);
  }, []);

  const step = useCallback(() => {
    if (!containerRef.current || !isRunningRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const attrX = resolveCoord(attractorPoint.x, rect.width, 0);
    const attrY = resolveCoord(attractorPoint.y, rect.height, 0);
    const list = Array.from(bodiesRef.current.values());

    for (let i = 0; i < list.length; i += 1) {
      const b = list[i];
      if (b.opts.isStatic || dragRef.current.id === b) continue;

      // Attract toward attractorPoint
      const dxA = attrX - b.x;
      const dyA = attrY - b.y;
      b.vx += dxA * attractorStrength * 0.15;
      b.vy += dyA * attractorStrength * 0.15;

      // Cursor repulsion field
      if (mouseRef.current.active) {
        const dxM = b.x - mouseRef.current.x;
        const dyM = b.y - mouseRef.current.y;
        const dist = Math.hypot(dxM, dyM);
        if (dist > 1 && dist < cursorFieldRadius) {
          const force = ((cursorFieldRadius - dist) / cursorFieldRadius) * cursorStrength * 6;
          b.vx += (dxM / dist) * force;
          b.vy += (dyM / dist) * force;
        }
      }

      b.vx *= b.opts.friction;
      b.vy *= b.opts.friction;
      b.x += b.vx;
      b.y += b.vy;

      const halfW = b.w / 2;
      const halfH = b.h / 2;
      if (b.x - halfW < 0) {
        b.x = halfW;
        b.vx = Math.abs(b.vx) * b.opts.restitution;
      } else if (b.x + halfW > rect.width) {
        b.x = rect.width - halfW;
        b.vx = -Math.abs(b.vx) * b.opts.restitution;
      }
      if (b.y - halfH < 0) {
        b.y = halfH;
        b.vy = Math.abs(b.vy) * b.opts.restitution;
      } else if (b.y + halfH > rect.height) {
        b.y = rect.height - halfH;
        b.vy = -Math.abs(b.vy) * b.opts.restitution;
      }
    }

    // Soft pairwise separation
    for (let i = 0; i < list.length; i += 1) {
      for (let j = i + 1; j < list.length; j += 1) {
        const a = list[i];
        const b = list[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const minDist = (Math.max(a.w, a.h) + Math.max(b.w, b.h)) * 0.44;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < minDist) {
          const overlap = (minDist - dist) * 0.35;
          const nx = dx / dist;
          const ny = dy / dist;
          if (!a.opts.isStatic && dragRef.current.id !== a) {
            a.x -= nx * overlap;
            a.y -= ny * overlap;
          }
          if (!b.opts.isStatic && dragRef.current.id !== b) {
            b.x += nx * overlap;
            b.y += ny * overlap;
          }
        }
      }
    }

    for (let i = 0; i < list.length; i += 1) {
      const b = list[i];
      b.el.style.transform = `translate3d(${b.x - b.w / 2}px, ${b.y - b.h / 2}px, 0) rotate(${b.angle}deg)`;
    }

    rafRef.current = window.requestAnimationFrame(() => stepRef.current?.());
  }, [attractorPoint.x, attractorPoint.y, attractorStrength, cursorFieldRadius, cursorStrength]);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  const start = useCallback(() => {
    if (isRunningRef.current || prefersReducedMotion) return;
    isRunningRef.current = true;
    rafRef.current = window.requestAnimationFrame(step);
  }, [step, prefersReducedMotion]);

  const stop = useCallback(() => {
    isRunningRef.current = false;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
  }, []);

  const reset = useCallback(() => {
    bodiesRef.current.forEach((b) => placeInitial(b));
  }, [placeInitial]);

  useImperativeHandle(ref, () => ({ start, stop, reset }), [start, stop, reset]);

  useEffect(() => {
    if (autoStart && !prefersReducedMotion) start();
    return () => stop();
  }, [autoStart, prefersReducedMotion, start, stop]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseRef.current = { x: px, y: py, active: true };

    if (dragRef.current.id) {
      const b = dragRef.current.id;
      b.vx = (px - dragRef.current.lastX) * 0.5;
      b.vy = (py - dragRef.current.lastY) * 0.5;
      b.x = px + dragRef.current.offsetX;
      b.y = py + dragRef.current.offsetY;
      dragRef.current.lastX = px;
      dragRef.current.lastY = py;
    }
  };

  const handlePointerDown = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    for (const b of bodiesRef.current.values()) {
      if (!b.opts.isDraggable) continue;
      if (Math.abs(px - b.x) <= b.w / 2 && Math.abs(py - b.y) <= b.h / 2) {
        dragRef.current = {
          id: b,
          offsetX: b.x - px,
          offsetY: b.y - py,
          lastX: px,
          lastY: py,
        };
        break;
      }
    }
  };

  const handlePointerUp = () => {
    dragRef.current.id = null;
  };

  return (
    <AttractorContext.Provider value={{ registerElement, unregisterElement }}>
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          mouseRef.current.active = false;
          dragRef.current.id = null;
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className={`relative h-full w-full overflow-hidden ${className}`}
      >
        {children}
      </div>
    </AttractorContext.Provider>
  );
});

export default FancyCursorAttractorAndGravity;
