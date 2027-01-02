import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.7;
const MS = 1e3;
const EASE = [0.16, 1, 0.3, 1];
function PerWordCrossfade({
  children,
  className = "",
  delay = 0,
  stagger = 70,
  triggerOnView = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const words = children.split(" ");
  return <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      {words.map((word, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: words have no stable id
    <span key={index} style={{ display: "inline-block" }}>
          <motion.span
      key={shouldReduceMotion ? "static" : "motion"}
      animate={play ? { opacity: 1, y: 0 } : void 0}
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      style={{ display: "inline-block", whiteSpace: "pre" }}
      transition={shouldReduceMotion ? { duration: 0 } : {
        delay: delay / MS + index * stagger / MS,
        duration: DURATION_S,
        ease: EASE
      }}
    >
            {word}
          </motion.span>
          {index < words.length - 1 && <span
      aria-hidden="true"
      style={{ display: "inline-block", whiteSpace: "pre" }}
    >
              {" "}
            </span>}
        </span>
  ))}
    </span>;
}
export {
  PerWordCrossfade as default
};
