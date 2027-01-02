import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Skeleton({ className, ...props }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-[var(--sunken,#F5F5F5)] motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  );
}

export default Skeleton;
