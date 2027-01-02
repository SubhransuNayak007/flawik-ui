import React from "react";
"use client";
import {
  KeepsakeTransition,
  keepsakeEffects
} from "./keepsake-transition";
import {
  PhotoTransition,
  photoEffects
} from "./photo-transition";
import {
  StackTransition,
  stackEffects
} from "./stack-transition";
import {
  SymbolTransition,
  symbolEffects
} from "./symbol-transition";
import {
  TypeTransition,
  typeEffects
} from "./type-transition";
import { cn } from "../../smooth-lib/utils";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion
} from "framer-motion";
import { DURATION_INSTANT, SPRING_DEFAULT } from "../../smooth-lib/animation";
const switchPresets = {
  badge: { scale: 0.95, x: 10, y: -12 },
  banner: { y: "-100%" },
  card: { rotateY: -15, scale: 0.95, x: 18 },
  check: { rotate: 24, scale: 0.95, y: 5 },
  drum: { rotateX: -85, y: 16 },
  flip: { rotateY: 85 },
  fold: { originY: 1, rotateX: -70 },
  hinge: { originX: 0, rotateY: 65 },
  icon: { rotate: -50, scale: 0.95 },
  menu: { originY: 0, scale: 0.95, y: -10 },
  modal: { scale: 0.95, y: 8 },
  page: { x: "100%" },
  panel: { scale: 0.98, x: "32%" },
  pop: { scale: 0.95 },
  reasoning: { y: "55%" },
  sheet: { y: "100%" },
  skeleton: { opacity: 0 },
  stack: { originY: 1, rotate: -6, y: 12 },
  stamp: { rotate: 8, scale: 1.22 },
  status: { y: 10 },
  tab: { x: 16 },
  tilt: { originY: 0, rotateX: 28, y: -14 },
  toast: { scale: 0.97, y: 24 },
  zoom: { scale: 1.12 }
};
const pose = (preset, back) => {
  const p = switchPresets[preset];
  const sign = back ? -1 : 1;
  const travel = (value = 0) => typeof value === "string" ? `${Number.parseFloat(value) * sign}%` : value * sign;
  return {
    opacity: 0,
    originX: p.originX ?? 0.5,
    originY: p.originY ?? 0.5,
    rotate: sign * (p.rotate ?? 0),
    rotateX: sign * (p.rotateX ?? 0),
    rotateY: sign * (p.rotateY ?? 0),
    scale: p.scale ?? 1,
    x: travel(p.x),
    y: travel(p.y)
  };
};
function Layer({
  children,
  preset,
  reverse,
  reduced = false
}) {
  const present = useIsPresent();
  return <motion.div
    inert={!present}
    aria-hidden={!present}
    className="col-start-1 row-start-1 min-w-0"
    initial={reduced ? false : pose(preset, reverse)}
    animate={{
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      x: 0,
      y: 0
    }}
    exit="out"
    variants={{ out: (back) => pose(preset, !back) }}
    transition={reduced ? DURATION_INSTANT : SPRING_DEFAULT}
  >
      {children}
    </motion.div>;
}
function MotionSwitch({
  scene,
  preset = "status",
  reverse = false,
  children,
  className,
  ...props
}) {
  const reduced = useReducedMotion();
  return <div
    {...props}
    className={cn("perspective-dramatic isolate grid", className)}
  >
      {reduced ? <Layer key={scene} preset={preset} reverse={reverse} reduced>
          {children}
        </Layer> : <AnimatePresence initial={false} custom={reverse}>
          <Layer key={scene} preset={preset} reverse={reverse}>
            {children}
          </Layer>
        </AnimatePresence>}
    </div>;
}
export {
  KeepsakeTransition,
  PhotoTransition,
  StackTransition,
  SymbolTransition,
  TypeTransition,
  MotionSwitch as default,
  keepsakeEffects,
  photoEffects,
  stackEffects,
  switchPresets,
  symbolEffects,
  typeEffects
};
