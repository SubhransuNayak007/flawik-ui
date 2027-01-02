import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useBloodStage } from "../../smooth-lib/blood-stage";
function BloodFlow({
  children,
  className,
  amount = 1,
  paused,
  replay,
  tint,
  ...props
}) {
  const { output, source } = useBloodStage({
    amount: Math.min(2, Math.max(0.3, amount)),
    mode: "flow",
    paused,
    replay,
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
  BloodFlow as default
};
