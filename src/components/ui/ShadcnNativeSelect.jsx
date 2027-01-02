import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function NativeSelect({ className, size = "default", ...props }) {
  return (
    <div
      data-slot="native-select-wrapper"
      className="group/native-select relative w-fit has-[select:disabled]:opacity-50"
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={cn(
          "h-9 w-full min-w-[10rem] appearance-none rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-3 py-2 pr-9 text-sm text-[var(--text-primary,#0A0A0A)] shadow-xs transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed data-[size=sm]:h-8 data-[size=sm]:py-1",
          "focus-visible:border-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
          className
        )}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden="true"
        data-slot="native-select-icon"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--text-subtle,#737373)] select-none"
      />
    </div>
  );
}

export function NativeSelectOption({ className, ...props }) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export function NativeSelectOptGroup({ className, ...props }) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)]", className)}
      {...props}
    />
  );
}

export default NativeSelect;
