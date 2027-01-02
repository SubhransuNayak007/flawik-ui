import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export const Input = React.forwardRef(function Input(
  { className, type = "text", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-3 py-1 text-sm text-[var(--text-primary,#0A0A0A)] shadow-xs transition-colors outline-none placeholder:text-[var(--text-subtle,#737373)] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-[var(--text-primary,#0A0A0A)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        "aria-invalid:border-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
});

export default Input;
