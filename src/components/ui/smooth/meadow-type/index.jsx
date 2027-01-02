import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { mountMeadow } from "./renderer";
function MeadowType({
  text,
  density = 1,
  interactive = true,
  wind = 1,
  className,
  ...props
}) {
  const reduced = useReducedMotion();
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canvas.current) {
      return;
    }
    return mountMeadow({
      canvas: canvas.current,
      density: Number.isFinite(density) ? Math.min(1.4, Math.max(0.4, density)) : 1,
      interactive,
      ready: setReady,
      reduced: Boolean(reduced),
      text,
      wind: Number.isFinite(wind) ? Math.min(2, Math.max(0, wind)) : 1
    });
  }, [density, interactive, reduced, text, wind]);
  return <div
    {...props}
    className={cn(
      "relative isolate aspect-[2.24] w-full overflow-hidden rounded-2xl",
      className
    )}
  >
      <span
    className={cn(
      "sr-only",
      !ready && "not-sr-only absolute inset-x-0 top-[39%] text-center font-bold text-3xl text-success-foreground"
    )}
  >
        {text}
      </span>
      {!ready && <span
    aria-hidden="true"
    className="absolute inset-x-0 top-0 -z-10 h-[93%] rounded-b-2xl bg-linear-to-br from-success via-success/70 to-warning/75"
  />}
      {
    /* biome-ignore lint/a11y/noAriaHiddenOnFocusable: canvas has no focus target or keyboard actions; the text is exposed separately */
  }
      <canvas
    aria-hidden="true"
    className="absolute inset-0 size-full touch-pan-y"
    ref={canvas}
  />
    </div>;
}
export {
  MeadowType as default
};
