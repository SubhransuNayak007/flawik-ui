"use client";
import { motion, useInView } from "framer-motion";
import React from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const REVEAL_ANIMATION_DURATION_S = 0.25;
const MILLISECONDS_TO_SECONDS = 1e3;
const directionVariants = {
  down: { opacity: 0, y: -24 },
  left: { opacity: 0, x: 24 },
  right: { opacity: 0, x: -24 },
  up: { opacity: 0, y: 24 }
};
const RevealText = ({
  children,
  direction = "up",
  delay = 0,
  triggerOnView = false,
  className = ""
}) => {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const animate = (!triggerOnView || inView) && !shouldReduceMotion;
  return <span className={className} ref={ref} style={{ display: "inline-block" }}>
      <motion.span
    key={shouldReduceMotion ? "static" : "motion"}
    animate={shouldReduceMotion || !animate ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
    initial={shouldReduceMotion ? { opacity: 1 } : directionVariants[direction]}
    style={{ display: "inline-block" }}
    transition={shouldReduceMotion ? { duration: 0 } : {
      delay: delay / MILLISECONDS_TO_SECONDS,
      duration: REVEAL_ANIMATION_DURATION_S
    }}
  >
        {children}
      </motion.span>
    </span>;
};
var stdin_default = RevealText;
export {
  stdin_default as default
};
