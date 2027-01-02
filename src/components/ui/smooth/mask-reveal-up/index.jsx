import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.76;
const MS = 1e3;
const EASE = [0.22, 1, 0.36, 1];
function MaskRevealUp({
  children,
  lines: linesProp,
  className = "",
  delay = 0,
  stagger = 90,
  triggerOnView = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const lines = linesProp ?? (children ? children.split("\n") : []);
  const label = lines.join(" ");
  return <span className={className} ref={ref} style={{ display: "block" }}>
      <span className="sr-only">{label}</span>
      {lines.map((line, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: lines have no stable id
    <span key={index} style={{ display: "block", overflow: "hidden" }}>
          <motion.span
      key={shouldReduceMotion ? "static" : "motion"}
      animate={play ? { filter: "blur(0px)", opacity: 1, y: 0 } : void 0}
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(6px)", opacity: 0, y: 30 }}
      style={{ display: "block" }}
      transition={shouldReduceMotion ? { duration: 0 } : {
        delay: delay / MS + index * stagger / MS,
        duration: DURATION_S,
        ease: EASE
      }}
    >
            {line}
          </motion.span>
        </span>
  ))}
    </span>;
}
export {
  MaskRevealUp as default
};
