import React from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function AspectRatio({ ratio = 16 / 9, className, style, children, ...props }) {
  return (
    <div
      data-slot="aspect-ratio"
      className={cx("relative w-full overflow-hidden", className)}
      style={{ aspectRatio: String(ratio), ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

export default AspectRatio;
