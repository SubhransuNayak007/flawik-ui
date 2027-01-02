import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
function Kbd({ children, className, ...props }) {
  return <kbd
    className={cn(
      "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center rounded-md border border-foreground/20 bg-foreground/5 px-1.5 font-medium font-sans text-[10px] text-foreground/80 tracking-wide",
      className
    )}
    data-slot="kbd"
    {...props}
  >
      {children}
    </kbd>;
}
export {
  Kbd as default
};
