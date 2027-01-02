import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useId, useRef, useState } from "react";
import { useHoverCapable } from "../../smooth-hooks/use-hover-capable";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const EASE_MOVE = [0.645, 0.045, 0.355, 1];
const TRANSITION_DURATION = 0.3;
const DEFAULT_MORPH_DURATION = 4;
const DEFAULT_SCROLL_OFFSET = ["start 0.9", "end 0.6"];
const PRESET_PATHS = {
  arch: "M0,1 L0,0.4 C0,0.18 0.18,0 0.5,0 C0.82,0 1,0.18 1,0.4 L1,1 Z",
  blob: "M0.5,0.02 C0.75,0.02 0.98,0.25 0.98,0.5 C0.98,0.75 0.75,0.98 0.5,0.98 C0.25,0.98 0.02,0.75 0.02,0.5 C0.02,0.25 0.25,0.02 0.5,0.02 Z",
  diamond: "M0.5,0 L1,0.5 L0.5,1 L0,0.5 Z",
  wave: "M0,0.3 C0.25,0.05 0.75,0.55 1,0.3 L1,1 L0,1 Z"
};
function SvgClipMask({
  children,
  shape = "blob",
  path,
  animate = "none",
  morphPaths,
  duration = DEFAULT_MORPH_DURATION,
  container,
  className
}) {
  const clipId = useId();
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const ref = useRef(null);
  const isHoverCapable = useHoverCapable(animate === "hover");
  const [isHovered, setIsHovered] = useState(false);
  const [scrollIndex, setScrollIndex] = useState(0);
  const basePath = shape === "custom" ? path ?? PRESET_PATHS.blob : PRESET_PATHS[shape];
  const paths = morphPaths && morphPaths.length > 1 ? morphPaths : [basePath];
  const { scrollYProgress } = useScroll({
    container,
    offset: DEFAULT_SCROLL_OFFSET,
    target: ref
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (shouldReduceMotion || animate !== "scroll" || paths.length < 2) {
      return;
    }
    const index = Math.min(paths.length - 1, Math.floor(value * paths.length));
    setScrollIndex(index);
  });
  const isMorphing = animate === "morph" && !shouldReduceMotion && paths.length > 1;
  const activeD = (() => {
    if (shouldReduceMotion || animate === "none" || isMorphing) {
      return paths[0];
    }
    if (animate === "scroll") {
      return paths[scrollIndex] ?? paths[0];
    }
    if (animate === "hover") {
      return isHoverCapable && isHovered ? paths[1] ?? paths[0] : paths[0];
    }
    return paths[0];
  })();
  return <div
    className={cn("relative", className)}
    onPointerEnter={() => setIsHovered(true)}
    onPointerLeave={() => setIsHovered(false)}
    ref={ref}
  >
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath clipPathUnits="objectBoundingBox" id={clipId}>
            <motion.path
    animate={isMorphing ? { d: paths } : { d: activeD }}
    initial={false}
    transition={isMorphing ? {
      duration,
      ease: EASE_MOVE,
      repeat: Number.POSITIVE_INFINITY,
      repeatType: "loop"
    } : { duration: TRANSITION_DURATION, ease: EASE_MOVE }}
  />
          </clipPath>
        </defs>
      </svg>
      <div
    className="h-full w-full"
    style={{
      clipPath: `url(#${clipId})`,
      WebkitClipPath: `url(#${clipId})`
    }}
  >
        {children}
      </div>
    </div>;
}
export {
  SvgClipMask as default
};
