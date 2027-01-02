import * as React from "react";
import { Loader2Icon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Spinner({ className, ...props }) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn(
        "size-4 animate-spin text-[var(--text-primary,#0A0A0A)] motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  );
}

export default Spinner;
