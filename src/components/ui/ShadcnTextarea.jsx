import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)] shadow-xs transition-colors outline-none placeholder:text-[var(--text-subtle,#737373)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export default Textarea;
