import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.7;
const MS = 1e3;
const EASE = [0.22, 1, 0.36, 1];
function DepthParallaxWords({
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
    <span key={index}>
          <motion.span
      key={shouldReduceMotion ? "static" : "motion"}
      animate={play ? { filter: "blur(0px)", opacity: 1, scale: 1, y: 0 } : void 0}
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(3px)", opacity: 0, scale: 0.92, y: 18 }}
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
  DepthParallaxWords as default
};
