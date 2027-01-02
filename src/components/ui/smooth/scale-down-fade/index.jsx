import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.52;
const MS = 1e3;
const EASE = [0.22, 1, 0.36, 1];
function ScaleDownFade({
  children,
  className = "",
  delay = 0,
  triggerOnView = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  return <span className={className} ref={ref} style={{ display: "inline-block" }}>
      <motion.span
    key={shouldReduceMotion ? "static" : "motion"}
    animate={play ? { opacity: 1, scale: 1, y: 0 } : void 0}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04, y: 8 }}
    style={{ display: "inline-block" }}
    transition={shouldReduceMotion ? { duration: 0 } : {
      delay: delay / MS,
      duration: DURATION_S,
      ease: EASE
    }}
  >
        {children}
      </motion.span>
    </span>;
}
export {
  ScaleDownFade as default
};
