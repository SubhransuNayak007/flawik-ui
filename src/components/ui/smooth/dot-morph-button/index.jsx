import React from "react";
"use client";
import SmoothButton from "../smooth-button";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { DURATION_INSTANT, SPRING_SNAPPY } from "../../smooth-lib/animation";
function DotMorphButton({
  label,
  className = "",
  onClick
}) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [isFocused, setIsFocused] = useState(false);
  return <SmoothButton
    className={cn("gap-2", className)}
    onClick={onClick}
    onBlur={() => setIsFocused(false)}
    onFocus={(event) => setIsFocused(event.currentTarget.matches(":focus-visible"))}
    onPointerEnter={(event) => {
      if (event.pointerType === "mouse" && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        setIsHovered(true);
      }
    }}
    onPointerLeave={() => setIsHovered(false)}
    shape="pill"
    variant="outline"
    type="button"
  >
      <motion.span
    animate={!shouldReduceMotion && (isHovered || isFocused) ? { scaleX: 0.75, scaleY: 1.75 } : { scaleX: 1, scaleY: 1 }}
    aria-hidden="true"
    className="inline-block size-4 shrink-0 rounded-full bg-brand"
    initial={false}
    transition={shouldReduceMotion ? DURATION_INSTANT : SPRING_SNAPPY}
  />
      <span className="select-none">{label}</span>
    </SmoothButton>;
}
var stdin_default = DotMorphButton;
export {
  DotMorphButton,
  stdin_default as default
};
