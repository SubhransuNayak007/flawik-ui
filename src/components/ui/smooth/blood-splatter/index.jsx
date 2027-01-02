import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useBloodStage } from "../../smooth-lib/blood-stage";
function BloodSplatter({
  children,
  className,
  force = 1,
  linger = 0,
  paused,
  tint,
  ...props
}) {
  const { output, source } = useBloodStage({
    amount: Math.min(2, Math.max(0.3, force)),
    linger: Math.max(0, linger),
    mode: "splatter",
    paused,
    tint
  });
  return <div
    {...props}
    className={cn("relative isolate overflow-hidden", className)}
  >
      <div ref={source} className="relative h-full w-full">
        {children}
      </div>
      <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-10"
  >
        <canvas ref={output} className="absolute inset-0 size-full" />
      </div>
    </div>;
}
export {
  BloodSplatter as default
};
