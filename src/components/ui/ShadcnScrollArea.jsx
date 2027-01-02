import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function ScrollArea({ className, children, style, ...props }) {
  return (
    <div
      data-slot="scroll-area"
      className={cn("relative overflow-hidden", className)}
      style={style}
      {...props}
    >
      <div
        data-slot="scroll-area-viewport"
        tabIndex={0}
        className="size-full overflow-auto rounded-[inherit] [scrollbar-color:var(--border-strong,#D4D4D4)_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        {children}
      </div>
    </div>
  );
}

export function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}) {
  return (
    <div
      aria-hidden="true"
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      className={cn(
        "pointer-events-none flex touch-none p-px select-none",
        orientation === "vertical" && "h-full w-2 border-l border-l-transparent",
        orientation === "horizontal" && "h-2 flex-col border-t border-t-transparent",
        className
      )}
      {...props}
    >
      <div
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-[var(--border-strong,#D4D4D4)]"
      />
    </div>
  );
}

export default ScrollArea;
