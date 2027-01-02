"use client";
import {
  ChartPattern,
  chartColorAlpha,
  chartColorVar,
  chartPatternFill,
  isChartColor,
  paletteColor,
  useChartId
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import * as React from "react";
import {
  useOptionalGantt
} from "./gantt-context";
function ganttKinds(config, dataKinds = []) {
  const kinds = Object.keys(config).filter((k) => k !== "default");
  for (const kind of dataKinds) {
    if (kind && !kinds.includes(kind)) {
      kinds.push(kind);
    }
  }
  return kinds;
}
function defsBase(prefix, kinds, kind) {
  const index = kind ? kinds.indexOf(kind) : -1;
  const slot = index === -1 ? "default" : String(index);
  return { base: `${prefix}-kind-${slot}`, index };
}
function kindColor(entry, position) {
  if (isChartColor(entry.color)) {
    return entry.color;
  }
  if (entry.gradient) {
    return entry.gradient[1];
  }
  if (entry.pattern) {
    return entry.patternColor ?? "comparison";
  }
  return entry.stroke ?? paletteColor(position);
}
function resolveGanttPaint(config, kinds, kind, idPrefix) {
  const entry = (kind ? config[kind] : void 0) ?? config.default ?? {};
  const { index, base } = defsBase(idPrefix, kinds, kind);
  const position = Math.max(0, index);
  const hasAnyPaint = entry.color || entry.gradient || entry.pattern || entry.stroke;
  const color = kindColor(entry, position);
  let fill = "none";
  let fillOpacity = entry.opacity ?? 1;
  if (entry.gradient) {
    fill = `url(#${base}-g)`;
  } else if (entry.color && entry.pattern) {
    fill = chartColorVar(entry.color);
    fillOpacity = entry.opacity ?? 0.18;
  } else if (entry.color) {
    fill = chartColorVar(entry.color);
  } else if (entry.pattern) {
    fill = chartColorAlpha(entry.patternColor ?? "comparison", 0.08);
  } else if (!hasAnyPaint) {
    fill = chartColorVar(void 0, position);
  }
  return {
    className: entry.className,
    color,
    fill,
    fillOpacity,
    kind: kind ?? "default",
    label: entry.label ?? kind ?? "",
    patternFill: entry.pattern ? chartPatternFill(`${base}-p`) : void 0,
    stroke: entry.stroke ? chartColorVar(entry.stroke) : void 0,
    strokeDasharray: entry.stroke && entry.strokeStyle === "dashed" ? "3 2" : void 0
  };
}
function GanttFillDefs({
  config,
  kinds,
  idPrefix
}) {
  const entries = [
    ...kinds.map((k) => [
      k,
      defsBase(idPrefix, kinds, k).base
    ]),
    [void 0, `${idPrefix}-kind-default`]
  ];
  return <defs>
      {entries.map(([kind, base]) => {
    const entry = (kind ? config[kind] : config.default) ?? {};
    return <React.Fragment key={base}>
            {entry.gradient ? <linearGradient
      id={`${base}-g`}
      x1="0"
      x2="1"
      y1="0"
      y2="0"
      gradientTransform={entry.gradientAngle ? `rotate(${entry.gradientAngle} 0.5 0.5)` : void 0}
    >
                <stop offset="0" stopColor={chartColorVar(entry.gradient[0])} />
                <stop offset="1" stopColor={chartColorVar(entry.gradient[1])} />
              </linearGradient> : null}
            {entry.pattern ? <ChartPattern
      id={`${base}-p`}
      preset={entry.pattern}
      color={entry.patternColor ?? entry.color ?? "comparison"}
      scale={entry.patternScale ?? 1}
      strokeWidth={entry.patternStrokeWidth ?? 1.25}
    /> : null}
          </React.Fragment>;
  })}
    </defs>;
}
function ganttLegendItems(config) {
  const kinds = ganttKinds(config);
  return kinds.map((kind) => {
    const paint = resolveGanttPaint(config, kinds, kind, "legend");
    return { color: paint.color, kind, label: paint.label };
  });
}
function GanttSwatch({
  kind,
  config: configProp,
  size = 12,
  className,
  ...props
}) {
  const chart = useOptionalGantt();
  const config = configProp ?? chart?.config ?? {};
  const id = useChartId("gantt-swatch");
  const kinds = ganttKinds(config);
  const paint = resolveGanttPaint(config, kinds, kind, id);
  const inset = paint.stroke ? 0.5 : 0;
  return <svg
    {...props}
    aria-hidden="true"
    data-slot="gantt-swatch"
    width={size}
    height={size}
    className={cn("shrink-0", className)}
  >
      <GanttFillDefs config={config} kinds={kinds} idPrefix={id} />
      <rect
    x={inset}
    y={inset}
    width={size - inset * 2}
    height={size - inset * 2}
    rx={size / 4}
    fill={paint.fill}
    fillOpacity={paint.fillOpacity}
  />
      {paint.patternFill ? <rect
    x={inset}
    y={inset}
    width={size - inset * 2}
    height={size - inset * 2}
    rx={size / 4}
    fill={paint.patternFill}
  /> : null}
      {paint.stroke ? <rect
    x={inset}
    y={inset}
    width={size - inset * 2}
    height={size - inset * 2}
    rx={size / 4}
    fill="none"
    stroke={paint.stroke}
    strokeDasharray={paint.strokeDasharray}
  /> : null}
    </svg>;
}
const GanttLegendMarker = GanttSwatch;
export {
  GanttFillDefs,
  GanttLegendMarker,
  GanttSwatch,
  ganttKinds,
  ganttLegendItems,
  resolveGanttPaint
};
