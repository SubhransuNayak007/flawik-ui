import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
function ContentSkeleton({
  loading = true,
  children,
  className
}) {
  return <div aria-busy={loading} className={cn("relative rounded-md", className)}>
      {children === void 0 ? null : <div
    className={cn(
      "transition-opacity motion-reduce:transition-none",
      loading && "opacity-0"
    )}
    inert={loading}
  >
          {children}
        </div>}
      <div
    aria-hidden="true"
    className={cn(
      "pointer-events-none absolute inset-0 rounded-[inherit] bg-foreground/10 transition-opacity motion-reduce:transition-none",
      loading ? "motion-safe:animate-pulse" : "opacity-0"
    )}
  />
    </div>;
}
export {
  ContentSkeleton as default
};
