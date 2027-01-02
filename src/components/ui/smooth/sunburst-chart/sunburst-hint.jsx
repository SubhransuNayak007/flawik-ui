import React from "react";
"use client";
import { withPolarLayer } from "../polar-chart";
import { cn } from "../../smooth-lib/utils";
import { useSunburst } from "./sunburst-context";
function SunburstHintImpl({ children, className }) {
  const sun = useSunburst();
  const hovered = sun.hoveredIndex === null ? void 0 : sun.arcs[sun.hoveredIndex];
  const isRoot = !sun.focus?.parentId;
  let hintText = isRoot ? sun.messages.sunburstHint : sun.messages.sunburstHintZoomed;
  if (hovered) {
    const path = [...hovered.ancestorIds, hovered.id].map((id) => sun.focusById[id]).filter((n) => n && n.depth > 0).map((n) => n.name).join(" / ");
    hintText = `${path} \xB7 ${sun.format.value(hovered.value)}`;
  }
  return <p
    data-slot="chart-sunburst-hint"
    aria-hidden="true"
    className={cn(
      "min-h-5 text-center text-muted-foreground text-sm",
      className
    )}
  >
      {typeof children === "function" ? children({ focus: sun.focus, hintText, hoveredArc: hovered }) : children ?? hintText}
    </p>;
}
const SunburstHint = withPolarLayer(SunburstHintImpl, "after");
export {
  SunburstHint
};
