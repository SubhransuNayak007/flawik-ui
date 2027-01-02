import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.85;
const MS = 1e3;
const EASE = [0.22, 1, 0.36, 1];
const ShimmerSweep = ({
  children,
  className = "",
  delay = 0,
  triggerOnView = false
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  return <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      <motion.span
    key={shouldReduceMotion ? "static" : "motion"}
    animate={play ? { filter: "blur(0px)", opacity: 1, x: 0 } : void 0}
    aria-hidden="true"
    initial={shouldReduceMotion ? { filter: "blur(0px)", opacity: 1, x: 0 } : { filter: "blur(8px)", opacity: 0, x: -22 }}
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
};
var stdin_default = ShimmerSweep;
export {
  stdin_default as default
};
