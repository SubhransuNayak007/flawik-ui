import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.62;
const MS = 1e3;
const EASE = [0.22, 1, 0.36, 1];
function StaggerFromEdges({
  children,
  className = "",
  delay = 0,
  stagger = 22,
  triggerOnView = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const characters = Array.from(children);
  const lastIndex = characters.length - 1;
  return <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      {characters.map((char, index) => {
    const distanceFromEdge = Math.min(index, lastIndex - index);
    return <motion.span
      animate={play ? { filter: "blur(0px)", opacity: 1, y: 0 } : void 0}
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(3px)", opacity: 0, y: 12 }}
      key={`${shouldReduceMotion ? "static" : "motion"}-${index}`}
      style={{ display: "inline-block", whiteSpace: "pre" }}
      transition={shouldReduceMotion ? { duration: 0 } : {
        delay: delay / MS + distanceFromEdge * stagger / MS,
        duration: DURATION_S,
        ease: EASE
      }}
    >
            {char === " " ? "\xA0" : String(char)}
          </motion.span>;
  })}
    </span>;
}
export {
  StaggerFromEdges as default
};
