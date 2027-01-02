import React from "react";
"use client";
import { ChartCenterStat } from "../chart";
import { withPolarLayer } from "../polar-chart";
import { cn } from "../../smooth-lib/utils";
import { ArrowUpLeft } from "lucide-react";
import { useSunburst } from "./sunburst-context";
const HUB_MAX_FONT_SIZE = 14;
function SunburstCenterImpl({
  className,
  fit = true,
  valueClassName,
  labelClassName
}) {
  const sun = useSunburst();
  const diameter = sun.ringWidth * 2;
  if (diameter <= 0 || !sun.focus) {
    return null;
  }
  const parent = sun.focus.parentId ? sun.focusById[sun.focus.parentId] : void 0;
  const content = <ChartCenterStat
    radius={sun.ringWidth}
    fit={fit}
    maxFontSize={HUB_MAX_FONT_SIZE}
    adornment={parent ? <ArrowUpLeft
      aria-hidden="true"
      className="size-3.5 text-muted-foreground"
    /> : void 0}
    label={sun.focus.name}
    labelPosition="above"
    value={sun.format.value(sun.focus.value)}
    compactValue={sun.format.tick(sun.focus.value)}
    valueClassName={valueClassName}
    labelClassName={labelClassName}
  />;
  const shared = cn(
    "flex flex-col items-center justify-center rounded-full text-center",
    className
  );
  return <div
    data-slot="chart-sunburst-center"
    className="absolute inset-0 flex items-center justify-center"
  >
      {parent && sun.interactive ? <button
    type="button"
    aria-label={sun.messages.sunburstZoomOut(parent.name)}
    onClick={() => sun.zoomTo(parent.id)}
    className={cn(
      shared,
      "pointer-events-auto bg-card transition-colors duration-(--motion-hover-duration) ease-(--motion-hover-easing) hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
    )}
    style={{ height: diameter, width: diameter }}
  >
          {content}
        </button> : <div className={shared} style={{ height: diameter, width: diameter }}>
          {content}
        </div>}
    </div>;
}
const SunburstCenter = withPolarLayer(SunburstCenterImpl, "overlay");
export {
  SunburstCenter
};
