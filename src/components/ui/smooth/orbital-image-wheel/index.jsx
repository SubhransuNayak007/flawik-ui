import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
const DEFAULT_RADIUS = 160;
const DEFAULT_AUTO_ROTATE_SPEED = 12;
const ITEM_SIZE = 80;
const ROTATE_SENSITIVITY = 0.6;
const VELOCITY_SMOOTHING = 0.35;
const MOMENTUM_FRICTION = 0.94;
const MOMENTUM_EPSILON = 0.02;
const SNAP_DURATION = 250;
const STEP_DURATION = 250;
const DRAG_MOVE_THRESHOLD = 4;
const normalizeAngle = (angle) => {
  const wrapped = angle % 360;
  return wrapped < 0 ? wrapped + 360 : wrapped;
};
const shortestDelta = (from, to) => {
  const diff = normalizeAngle(to - from);
  return diff > 180 ? diff - 360 : diff;
};
const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
function OrbitalImageWheel({
  activeId,
  autoRotate = false,
  autoRotateSpeed = DEFAULT_AUTO_ROTATE_SPEED,
  className,
  faceOutward = false,
  items,
  onRotationChange,
  radius = DEFAULT_RADIUS,
  rotation,
  snap = false
}) {
  const shouldReduceMotion = useReducedMotion();
  const isControlled = rotation !== void 0;
  const [internalRotation, setInternalRotation] = useState(0);
  const currentRotation = isControlled ? rotation : internalRotation;
  const rotationRef = useRef(currentRotation);
  rotationRef.current = currentRotation;
  const velocityRef = useRef(0);
  const activeFrameRef = useRef(null);
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);
  const [isHoverDevice, setIsHoverDevice] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pauseReasonsRef = useRef({ focus: false, hidden: false, hover: false });
  const itemAngle = items.length > 0 ? 360 / items.length : 0;
  const commitRotation = useCallback(
    (next) => {
      const normalized = normalizeAngle(next);
      if (!isControlled) {
        setInternalRotation(normalized);
      }
      onRotationChange?.(normalized);
    },
    [isControlled, onRotationChange]
  );
  const cancelActiveFrame = useCallback(() => {
    if (activeFrameRef.current !== null) {
      cancelAnimationFrame(activeFrameRef.current);
      activeFrameRef.current = null;
    }
  }, []);
  const nearestItemAngleTo = useCallback(
    (value) => {
      if (itemAngle === 0) {
        return value;
      }
      return Math.round(value / itemAngle) * itemAngle;
    },
    [itemAngle]
  );
  const snapTo = useCallback(
    (target, duration = SNAP_DURATION) => {
      cancelActiveFrame();
      if (shouldReduceMotion) {
        rotationRef.current = normalizeAngle(target);
        commitRotation(rotationRef.current);
        return;
      }
      const from = rotationRef.current;
      const delta = shortestDelta(from, target);
      const start = performance.now();
      const tick = (time) => {
        const progress = duration <= 0 ? 1 : Math.min((time - start) / duration, 1);
        const eased = easeInOutCubic(progress);
        rotationRef.current = normalizeAngle(from + delta * eased);
        commitRotation(rotationRef.current);
        if (progress < 1) {
          activeFrameRef.current = requestAnimationFrame(tick);
        } else {
          activeFrameRef.current = null;
        }
      };
      activeFrameRef.current = requestAnimationFrame(tick);
    },
    [cancelActiveFrame, commitRotation, shouldReduceMotion]
  );
  const startMomentum = useCallback(() => {
    cancelActiveFrame();
    let velocity = velocityRef.current;
    let last = performance.now();
    const tick = (time) => {
      const dt = time - last;
      last = time;
      rotationRef.current = normalizeAngle(rotationRef.current + velocity * dt);
      velocity *= MOMENTUM_FRICTION ** (dt / 16);
      commitRotation(rotationRef.current);
      if (Math.abs(velocity) < MOMENTUM_EPSILON) {
        if (snap) {
          snapTo(nearestItemAngleTo(rotationRef.current));
        }
        activeFrameRef.current = null;
        return;
      }
      activeFrameRef.current = requestAnimationFrame(tick);
    };
    activeFrameRef.current = requestAnimationFrame(tick);
  }, [cancelActiveFrame, commitRotation, nearestItemAngleTo, snap, snapTo]);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsHoverDevice(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);
  const recomputePause = useCallback(() => {
    const { focus, hidden, hover } = pauseReasonsRef.current;
    setIsPaused(focus || hidden || hover);
  }, []);
  useEffect(() => {
    const handleVisibility = () => {
      pauseReasonsRef.current.hidden = document.hidden;
      recomputePause();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [recomputePause]);
  useEffect(() => {
    if (shouldReduceMotion || !autoRotate || isPaused || items.length === 0) {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (time) => {
      const dt = time - last;
      last = time;
      rotationRef.current = normalizeAngle(
        rotationRef.current + autoRotateSpeed * dt / 1e3
      );
      commitRotation(rotationRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [
    autoRotate,
    autoRotateSpeed,
    commitRotation,
    isPaused,
    items.length,
    shouldReduceMotion
  ]);
  useEffect(() => cancelActiveFrame, [cancelActiveFrame]);
  const handlePointerEnter = useCallback(() => {
    pauseReasonsRef.current.hover = true;
    recomputePause();
  }, [recomputePause]);
  const handlePointerLeave = useCallback(() => {
    pauseReasonsRef.current.hover = false;
    recomputePause();
  }, [recomputePause]);
  const handleFocus = useCallback(() => {
    pauseReasonsRef.current.focus = true;
    recomputePause();
  }, [recomputePause]);
  const handleBlur = useCallback(
    (event) => {
      if (event.currentTarget.contains(event.relatedTarget)) {
        return;
      }
      pauseReasonsRef.current.focus = false;
      recomputePause();
    },
    [recomputePause]
  );
  const handlePointerDown = useCallback(
    (event) => {
      if (!event.isPrimary || event.button !== 0 || dragRef.current) {
        return;
      }
      cancelActiveFrame();
      justDraggedRef.current = false;
      velocityRef.current = 0;
      dragRef.current = {
        lastTime: performance.now(),
        lastX: event.clientX,
        moved: false,
        pointerId: event.pointerId
      };
      const item = event.target instanceof Element ? event.target.closest("button") : null;
      (item ?? event.currentTarget).setPointerCapture(event.pointerId);
    },
    [cancelActiveFrame]
  );
  const handlePointerMove = useCallback(
    (event) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) {
        return;
      }
      const now = performance.now();
      const dx = event.clientX - drag.lastX;
      if (!drag.moved && Math.abs(dx) <= DRAG_MOVE_THRESHOLD) {
        return;
      }
      drag.moved = true;
      const dt = Math.max(now - drag.lastTime, 1);
      const delta = dx * ROTATE_SENSITIVITY;
      velocityRef.current = velocityRef.current * (1 - VELOCITY_SMOOTHING) + delta / dt * VELOCITY_SMOOTHING;
      rotationRef.current = normalizeAngle(rotationRef.current + delta);
      commitRotation(rotationRef.current);
      drag.lastX = event.clientX;
      drag.lastTime = now;
    },
    [commitRotation]
  );
  const handlePointerUp = useCallback(
    (event) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== event.pointerId) {
        return;
      }
      dragRef.current = null;
      justDraggedRef.current = drag.moved;
      if (!drag.moved) {
        return;
      }
      if (shouldReduceMotion) {
        velocityRef.current = 0;
        if (snap) {
          snapTo(nearestItemAngleTo(rotationRef.current));
        }
        return;
      }
      startMomentum();
    },
    [nearestItemAngleTo, shouldReduceMotion, snap, snapTo, startMomentum]
  );
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        snapTo(
          rotationRef.current - itemAngle,
          shouldReduceMotion ? 0 : STEP_DURATION
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        snapTo(
          rotationRef.current + itemAngle,
          shouldReduceMotion ? 0 : STEP_DURATION
        );
      }
    },
    [itemAngle, shouldReduceMotion, snapTo]
  );
  const handleItemActivate = useCallback(
    (position, detail) => {
      if (detail > 0 && justDraggedRef.current) {
        justDraggedRef.current = false;
        return;
      }
      snapTo(-(position * itemAngle));
    },
    [itemAngle, snapTo]
  );
  const nearestTopId = useMemo(() => {
    if (items.length === 0) {
      return;
    }
    let bestId = items[0].id;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const [position, item] of items.entries()) {
      const angle = normalizeAngle(position * itemAngle + currentRotation);
      const distance = Math.abs(shortestDelta(angle, 0));
      if (distance < bestDistance) {
        bestDistance = distance;
        bestId = item.id;
      }
    }
    return bestId;
  }, [items, itemAngle, currentRotation]);
  const highlightedId = activeId ?? nearestTopId;
  const highlightedItem = items.find((item) => item.id === highlightedId);
  const diameter = radius * 2 + ITEM_SIZE;
  return (
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: Interactive draggable widget requires event handlers
    <div
      aria-label="Orbital image wheel"
      className={cn(
        "relative isolate mx-auto aspect-square max-w-full touch-none select-none",
        className
      )}
      onBlur={handleBlur}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      onLostPointerCapture={(event) => {
        if (dragRef.current?.pointerId === event.pointerId) {
          dragRef.current = null;
          velocityRef.current = 0;
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerEnter={isHoverDevice ? handlePointerEnter : void 0}
      onPointerLeave={isHoverDevice ? handlePointerLeave : void 0}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      role="application"
      style={{ width: diameter }}
    >
      {items.map((item, position) => {
      const angle = normalizeAngle(position * itemAngle + currentRotation);
      const angleRad = angle * Math.PI / 180;
      const x = radius * Math.sin(angleRad);
      const y = -radius * Math.cos(angleRad);
      const isActive = highlightedId === item.id;
      return <button
        aria-current={isActive ? "true" : void 0}
        aria-label={item.label ?? item.alt}
        className={cn(
          "focus-ring state-transition absolute top-1/2 left-1/2 flex aspect-square cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-transparent shadow-md outline-none hover:border-ring",
          isActive && "border-brand shadow-lg"
        )}
        key={item.id}
        onClick={(event) => handleItemActivate(position, event.detail)}
        style={{
          transform: `translate(-50%, -50%) translate(${x / ITEM_SIZE * 100}%, ${y / ITEM_SIZE * 100}%) rotate(${faceOutward ? angle : 0}deg)`,
          width: `${ITEM_SIZE / diameter * 100}%`,
          zIndex: Math.round(y)
        }}
        type="button"
      >
            <img
        alt={item.alt}
        className="h-full w-full object-cover"
        draggable={false}
        src={item.image}
      />
          </button>;
    })}
      <span aria-live="polite" className="sr-only">
        {highlightedItem ? `${highlightedItem.label ?? highlightedItem.alt} selected` : null}
      </span>
    </div>
  );
}
export {
  OrbitalImageWheel as default
};
