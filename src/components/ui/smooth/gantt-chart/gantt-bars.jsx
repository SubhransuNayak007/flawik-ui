import React from "react";
"use client";
import { CHART_CHROME } from "../chart";
import { cn } from "../../smooth-lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  ganttPart,
  useGantt,
  useGanttLayer,
  useGanttRow
} from "./gantt-context";
import {
  ganttDateAt,
  ganttDayOffset,
  ganttSegmentProgress,
  parseGanttDate
} from "./gantt-scale";
function withCustomFill(paint, fill) {
  return fill ? { ...paint, fill, fillOpacity: 1, patternFill: void 0 } : paint;
}
const LABEL_GAP = 6;
const PILL_WIDTH = 148;
function BarLabel({
  x,
  y,
  anchor,
  children
}) {
  if (typeof children === "string" || typeof children === "number") {
    return <text
      x={x}
      y={y}
      dy="0.35em"
      textAnchor={anchor}
      fill={CHART_CHROME.label}
      className="text-xs tabular-nums"
    >
        {children}
      </text>;
  }
  const width = 120;
  return <foreignObject
    x={anchor === "end" ? x - width : x}
    y={y - 10}
    width={width}
    height={20}
  >
      <div
    className={cn(
      "flex h-full items-center text-muted-foreground text-xs",
      anchor === "end" && "justify-end"
    )}
  >
        {children}
      </div>
    </foreignObject>;
}
function GanttBarsImpl({
  track = true,
  trackPadding = 4,
  radius = 5,
  gap = 3,
  dimOnHover = true,
  startLabel = true,
  endLabel,
  segmentLabel,
  notches,
  showProgress = true,
  progressRemainingOpacity = 0.35,
  fill
}) {
  const layer = useGanttLayer();
  const row = useGanttRow();
  const chart = useGantt();
  if (layer !== "row" || !row) {
    return null;
  }
  const typedRow = row;
  const {
    rowHeight,
    barHeight,
    plotWidth,
    view,
    hover,
    highlightedKind,
    selected,
    setSelected,
    selectable,
    paintFor,
    formatDate,
    today,
    active,
    segmentEdges,
    x
  } = chart;
  if (!row.segments.length) {
    return null;
  }
  const y = (rowHeight - barHeight) / 2;
  const centre = rowHeight / 2;
  const edges = row.segments.map((s) => segmentEdges(row, s, gap));
  const left = Math.min(...edges.map((e) => e.x0));
  const right = Math.max(...edges.map((e) => e.x1));
  const dimmed = dimOnHover && hover !== null && hover.row !== row.index;
  const lastFinite = [...row.segments].reverse().find((s) => Number.isFinite(s.endDay));
  const allBefore = row.segments.every(
    (s) => Number.isFinite(s.endDay) && s.endDay <= view.start
  );
  const allAfter = row.segments.every((s) => s.startDay >= view.end);
  const notchDays = notches ? notches(typedRow).map((d) => parseGanttDate(d)).filter((d) => d !== null).map((d) => ganttDayOffset(d, today)) : [];
  const rangeText = () => {
    const [first] = row.segments;
    const endText = lastFinite ? formatDate(ganttDateAt(lastFinite.endDay - 1, today)) : "\u2026";
    return `${formatDate(first.start)} \u2013 ${endText}`;
  };
  if (allBefore || allAfter) {
    return <g data-slot="gantt-offscreen" opacity={dimmed ? 0.45 : 1}>
        <foreignObject
      x={allBefore ? 4 : plotWidth - PILL_WIDTH - 4}
      y={centre - 10}
      width={PILL_WIDTH}
      height={20}
    >
          <div
      className={cn(
        "flex h-full items-center",
        allAfter && "justify-end"
      )}
    >
            <span className="inline-flex items-center gap-0.5 whitespace-nowrap rounded-full border border-border bg-card px-1.5 text-muted-foreground text-xs tabular-nums">
              {allBefore ? <ChevronLeft aria-hidden="true" className="size-3" /> : null}
              {rangeText()}
              {allAfter ? <ChevronRight aria-hidden="true" className="size-3" /> : null}
            </span>
          </div>
        </foreignObject>
      </g>;
  }
  let startContent = null;
  if (startLabel === true) {
    startContent = formatDate(row.segments[0].start);
  } else if (typeof startLabel === "function") {
    startContent = startLabel(typedRow);
  }
  let endContent = null;
  if (endLabel === true && lastFinite) {
    endContent = formatDate(ganttDateAt(lastFinite.endDay - 1, today));
  } else if (typeof endLabel === "function") {
    endContent = endLabel(typedRow);
  }
  return <g
    data-series="gantt-row"
    data-row-id={row.id}
    opacity={dimmed ? 0.45 : 1}
    className="transition-opacity duration-200 ease-out"
  >
      {track ? <rect
    data-slot="gantt-track"
    x={left - trackPadding}
    y={y - trackPadding}
    width={right - left + trackPadding * 2}
    height={barHeight + trackPadding * 2}
    rx={radius + trackPadding}
    fill={CHART_CHROME.track}
    fillOpacity={0.6}
  /> : null}
      {startContent !== null && startContent !== void 0 && startContent !== false ? <BarLabel
    x={left - (track ? trackPadding : 0) - LABEL_GAP}
    y={centre}
    anchor="end"
  >
          {startContent}
        </BarLabel> : null}
      {endContent !== null && endContent !== void 0 && endContent !== false ? <BarLabel
    x={right + (track ? trackPadding : 0) + LABEL_GAP}
    y={centre}
    anchor="start"
  >
          {endContent}
        </BarLabel> : null}
      {row.segments.map((segment, i) => {
    const { x0, x1 } = edges[i];
    const w = x1 - x0;
    const paint = withCustomFill(
      paintFor(segment.kind),
      typeof fill === "function" ? fill(segment, typedRow) : fill
    );
    const progress = showProgress ? ganttSegmentProgress(row, segment) : void 0;
    const isSelected = selected?.rowId === row.id && selected.segment === segment.index;
    const isActive = active?.row === row.index && active.segment === segment.index;
    const kindDimmed = highlightedKind !== null && (segment.kind ?? "default") !== highlightedKind;
    const remaining = progress === void 0 ? 1 : progressRemainingOpacity;
    const select = (event) => {
      if (!selectable) {
        return;
      }
      event.stopPropagation();
      setSelected({ rowId: row.id, segment: segment.index });
    };
    const label = segmentLabel?.(segment, typedRow);
    return <g
      key={segment.index}
      data-mark="gantt-bar"
      data-gantt-bar=""
      data-kind={segment.kind ?? "default"}
      data-selected={isSelected || void 0}
      opacity={kindDimmed ? 0.25 : 1}
      onClick={select}
      className={cn(
        selectable && "cursor-pointer",
        "transition-opacity duration-200 ease-out",
        paint.className
      )}
    >
            <rect
      data-slot="gantt-segment"
      x={x0}
      y={y}
      width={w}
      height={barHeight}
      rx={radius}
      fill={paint.fill}
      fillOpacity={paint.fillOpacity * remaining}
    />
            {paint.patternFill ? <rect
      x={x0}
      y={y}
      width={w}
      height={barHeight}
      rx={radius}
      fill={paint.patternFill}
      opacity={remaining}
    /> : null}
            {progress !== void 0 && progress > 0 ? <g data-mark="gantt-progress" data-progress={progress}>
                <rect
      x={x0}
      y={y}
      width={w * progress}
      height={barHeight}
      rx={radius}
      fill={paint.fill}
      fillOpacity={paint.fillOpacity}
    />
                {paint.patternFill ? <rect
      x={x0}
      y={y}
      width={w * progress}
      height={barHeight}
      rx={radius}
      fill={paint.patternFill}
    /> : null}
              </g> : null}
            {paint.stroke ? <rect
      x={x0 + 0.5}
      y={y + 0.5}
      width={Math.max(0, w - 1)}
      height={barHeight - 1}
      rx={radius}
      fill="none"
      stroke={paint.stroke}
      strokeDasharray={paint.strokeDasharray}
    /> : null}
            {notchDays.filter((d) => d > segment.startDay && d < segment.endDay).map((d) => <line
      key={d}
      data-slot="gantt-notch"
      x1={x(d)}
      x2={x(d)}
      y1={y + 3}
      y2={y + barHeight - 3}
      stroke={CHART_CHROME.surface}
      strokeWidth={1.5}
      strokeLinecap="round"
      opacity={0.8}
    />)}
            {label !== void 0 && label !== null && w > 16 ? <foreignObject x={x0} y={y} width={w} height={barHeight}>
                <div className="flex h-full items-center justify-center overflow-hidden whitespace-nowrap px-1.5 font-medium text-background text-xs">
                  {label}
                </div>
              </foreignObject> : null}
            {isSelected || isActive ? <rect
      data-slot={isSelected ? "gantt-selected" : "gantt-active"}
      x={x0 - 1.5}
      y={y - 1.5}
      width={w + 3}
      height={barHeight + 3}
      rx={radius + 1.5}
      fill="none"
      stroke={CHART_CHROME.foreground}
      strokeWidth={isSelected ? 1.5 : 1}
      strokeDasharray={isSelected ? void 0 : "3 2"}
    /> : null}
          </g>;
  })}
    </g>;
}
const GanttBars = ganttPart(GanttBarsImpl);
export {
  GanttBars
};
