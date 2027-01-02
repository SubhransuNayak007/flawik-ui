import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
const DEFAULT_PARALLAX_PX = 60;
const CIRCLE_MAX_RADIUS_PERCENT = 90;
const BLIND_BAND_SIZE_PX = 40;
const SCALE_START = 1.12;
const FULL_SCALE = 1;
const FULL_OPACITY = 1;
const REVEAL_SPEED_MULTIPLIER = 2.5;
const SPRING_CONFIG = { damping: 32, mass: 0.4, stiffness: 260 };
const DEFAULT_OFFSET = ["start 0.9", "end 0.6"];
const DEFAULT_ROUNDED = "rounded-2xl";
const NO_CLIP = "inset(0% 0% 0% 0%)";
const subscribeToHydration = () => () => void 0;
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const BLINDS_AXIS = {
  down: "to bottom",
  left: "to left",
  right: "to right",
  up: "to top"
};
const clampUnit = (value) => Math.min(1, Math.max(0, value));
const buildClipPath = (mask, direction, progress) => {
  const hiddenPercent = clampUnit(1 - progress) * 100;
  if (mask === "wipe") {
    return direction === "right" ? `inset(0% 0% 0% ${hiddenPercent}%)` : `inset(0% ${hiddenPercent}% 0% 0%)`;
  }
  if (mask === "curtain") {
    return direction === "down" ? `inset(${hiddenPercent}% 0% 0% 0%)` : `inset(0% 0% ${hiddenPercent}% 0%)`;
  }
  if (mask === "circle") {
    const radius = clampUnit(progress) * CIRCLE_MAX_RADIUS_PERCENT;
    return `circle(${radius}% at 50% 50%)`;
  }
  return NO_CLIP;
};
const buildBlindsMask = (direction, progress) => {
  const revealPx = clampUnit(progress) * BLIND_BAND_SIZE_PX;
  const axis = BLINDS_AXIS[direction];
  return `repeating-linear-gradient(${axis}, #000 0px, #000 ${revealPx}px, transparent ${revealPx}px, transparent ${BLIND_BAND_SIZE_PX}px)`;
};
function ScrollImageReveal({
  src,
  alt,
  mask = "wipe",
  direction = "left",
  parallax = DEFAULT_PARALLAX_PX,
  offset = DEFAULT_OFFSET,
  container,
  once = false,
  rounded = DEFAULT_ROUNDED,
  className
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot
  );
  const shouldReduceMotion = hydrated && reduced;
  const maxRevealRef = useRef(0);
  const { scrollYProgress } = useScroll({ container, offset, target: ref });
  const baseSpring = useSpring(scrollYProgress, SPRING_CONFIG);
  const revealProgress = useTransform(baseSpring, (latest) => {
    const scaled = clampUnit(latest * REVEAL_SPEED_MULTIPLIER);
    if (!once) {
      return scaled;
    }
    maxRevealRef.current = Math.max(maxRevealRef.current, scaled);
    return maxRevealRef.current;
  });
  const clipPath = useTransform(
    revealProgress,
    (latest) => shouldReduceMotion || mask === "blinds" || mask === "scale" ? NO_CLIP : buildClipPath(mask, direction, latest)
  );
  const maskImage = useTransform(
    revealProgress,
    (latest) => shouldReduceMotion || mask !== "blinds" ? "none" : buildBlindsMask(direction, latest)
  );
  const scale = useTransform(
    revealProgress,
    (latest) => shouldReduceMotion || mask !== "scale" ? FULL_SCALE : SCALE_START + (FULL_SCALE - SCALE_START) * clampUnit(latest)
  );
  const revealOpacity = useTransform(
    revealProgress,
    (latest) => shouldReduceMotion || mask !== "scale" ? FULL_OPACITY : clampUnit(latest)
  );
  const overscan = shouldReduceMotion ? 0 : Math.abs(parallax);
  const parallaxY = useTransform(
    baseSpring,
    (latest) => shouldReduceMotion ? 0 : (1 - 2 * clampUnit(latest)) * parallax
  );
  return <motion.div
    className={cn(
      "relative overflow-hidden motion-reduce:[clip-path:none]! motion-reduce:[mask-image:none]!",
      rounded,
      className
    )}
    ref={ref}
    style={{
      clipPath,
      maskImage,
      WebkitMaskImage: maskImage
    }}
  >
      <motion.img
    alt={alt}
    className="motion-reduce:transform-none! absolute inset-x-0 w-full object-cover motion-reduce:top-0! motion-reduce:h-full! motion-reduce:opacity-100!"
    decoding="async"
    src={src}
    style={{
      // Overscan on both edges so the counter-parallax never drags the
      // image off its own frame and leaves a strip of background behind.
      height: `calc(100% + ${overscan * 2}px)`,
      opacity: revealOpacity,
      scale,
      top: -overscan,
      y: parallaxY
    }}
  />
    </motion.div>;
}
export {
  ScrollImageReveal as default
};
