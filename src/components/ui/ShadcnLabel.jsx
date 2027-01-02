import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export const Label = React.forwardRef(function Label({ className, ...props }, ref) {
  return (
    <label
      ref={ref}
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-semibold text-[var(--text-primary,#0A0A0A)] select-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});

export default Label;
