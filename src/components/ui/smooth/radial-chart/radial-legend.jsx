import React from "react";
"use client";
import { chartColorVar } from "../chart";
import { useRadialMessages } from "../polar-chart";
import { cn } from "../../smooth-lib/utils";
import { useRadialChart, withRadialPart } from "./radial-context";
function RadialLegendImpl({
  formatValue,
  showValues = true,
  className,
  ...props
}) {
  const chart = useRadialChart();
  const messages = useRadialMessages();
  const write = formatValue ?? chart.format.value;
  return <ul
    aria-label={messages.legend}
    {...props}
    data-slot="radial-legend"
    className={cn(
      "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs",
      className
    )}
    onPointerLeave={() => chart.setHoveredSeries(null)}
  >
      {chart.series.map((s) => <li
    key={s.dataKey}
    data-legend-item={s.dataKey}
    className="flex items-center gap-1.5"
    onPointerEnter={() => chart.setHoveredSeries(s.dataKey)}
  >
          <span
    aria-hidden="true"
    className="size-2 shrink-0 rounded-full"
    style={{ background: chartColorVar(s.color, s.index) }}
  />
          <span className="text-muted-foreground">{s.label}</span>
          {showValues ? <span
    className={cn(
      "font-medium tabular-nums",
      !s.emphasize && "text-foreground"
    )}
    style={{
      color: s.emphasize ? chartColorVar(s.color, s.index) : void 0
    }}
  >
              {write(chart.totals[s.dataKey] ?? 0)}
            </span> : null}
        </li>)}
    </ul>;
}
const RadialLegend = withRadialPart(RadialLegendImpl, "legend");
export {
  RadialLegend
};
