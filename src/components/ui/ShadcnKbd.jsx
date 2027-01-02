import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Kbd({ className, ...props }) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm border border-[var(--border,#E5E5E5)] bg-[var(--sunken,#F5F5F5)] px-1.5 font-sans text-xs font-semibold text-[var(--text-secondary,#525252)] select-none [&_svg:not([class*='size-'])]:size-3",
        className
      )}
      {...props}
    />
  );
}

export function KbdGroup({ className, ...props }) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export default Kbd;
