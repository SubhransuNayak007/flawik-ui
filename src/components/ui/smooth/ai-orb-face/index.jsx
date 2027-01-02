import React from "react";
"use client";
import { useReducedMotion } from "framer-motion";
import { Face } from "./face";
import LegacyOrbFace from "./legacy";
import { DEFAULT_SIZE, MAX_SIZE, MIN_SIZE, POSES } from "./data";
import { EXPRESSIONS } from "./legacy";
import { useTurn } from "./use-turn";
const STATE_POSE = {
  done: "done",
  error: "blocked",
  idle: "idle",
  listening: "listening",
  streaming: "speaking",
  thinking: "thinking"
};
function AIOrbFace({
  pose,
  state = "idle",
  ...props
}) {
  const reduce = Boolean(useReducedMotion());
  if (pose === void 0 && (props.expression || props.amplitude !== void 0 || props.colors)) {
    return <LegacyOrbFace {...props} state={state} />;
  }
  return <Face
    ariaLabel={props["aria-label"]}
    className={props.className}
    gaze={props.gaze}
    pose={pose ?? STATE_POSE[state]}
    reducedMotion={reduce}
    size={props.size ?? 168}
  />;
}
export {
  DEFAULT_SIZE,
  EXPRESSIONS,
  MAX_SIZE,
  MIN_SIZE,
  POSES,
  AIOrbFace as default,
  useTurn as useOrbFaceTurn
};
