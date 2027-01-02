import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useRef } from "react";
import {
  ganttPart,
  useGanttLayer,
  useGanttRow,
  useOptionalGantt
} from "./gantt-context";
import { useGanttMessages } from "./gantt-messages";
import {
  GANTT_SCALE_NAMES
} from "./gantt-scale";
const DEFAULT_LABELS_WIDTH = 232;
function GanttLabelsImpl({
  title,
  width = DEFAULT_LABELS_WIDTH,
  children
}) {
  const layer = useGanttLayer();
  const row = useGanttRow();
  if (layer === "axis-top") {
    if (!title) {
      return null;
    }
    return <div
      data-slot="gantt-labels-title"
      className="absolute top-0 right-full flex h-full items-center px-3 font-medium text-muted-foreground text-xs"
      style={{ width }}
    >
        {title}
      </div>;
  }
  if (layer !== "label" || !row) {
    return null;
  }
  const typed = row;
  const steps = 3 + (row.level - 1) * 4;
  const indent = row.level > 1 ? `calc(var(--spacing) * ${steps})` : void 0;
  return <div
    data-slot="gantt-label-cell"
    className="flex min-w-0 flex-1 flex-col justify-center px-3"
    style={{ paddingInlineStart: indent }}
  >
      {children ? children(typed) : <GanttLabel>{row.name}</GanttLabel>}
    </div>;
}
const GanttLabels = Object.assign(
  ganttPart(GanttLabelsImpl),
  {
    ganttLabelsWidth: (props) => typeof props.width === "number" ? props.width : DEFAULT_LABELS_WIDTH,
    ganttRegion: (props) => props.title ? { height: 28, region: "axis-top" } : null
  }
);
function GanttLabel({
  className,
  ...props
}) {
  return <span
    {...props}
    data-slot="gantt-label"
    className={cn("truncate text-foreground text-sm", className)}
  />;
}
function GanttLabelDescription({
  className,
  ...props
}) {
  return <span
    {...props}
    data-slot="gantt-label-description"
    className={cn("truncate text-muted-foreground text-xs", className)}
  />;
}
function GanttHeaderImpl({ className, ...props }) {
  const layer = useGanttLayer();
  if (layer !== "header" && layer !== null) {
    return null;
  }
  return <div
    {...props}
    data-slot="gantt-header"
    className={cn(
      "flex flex-wrap items-center justify-between gap-3",
      className
    )}
  />;
}
const GanttHeader = ganttPart(GanttHeaderImpl);
const NEXT_KEYS = /* @__PURE__ */ new Set(["ArrowRight", "ArrowDown"]);
const PREVIOUS_KEYS = /* @__PURE__ */ new Set(["ArrowLeft", "ArrowUp"]);
function GanttScaleToggleImpl({
  value,
  onValueChange,
  scales,
  formatLabel,
  className,
  ...props
}) {
  const layer = useGanttLayer();
  const chart = useOptionalGantt();
  const messages = useGanttMessages();
  const groupRef = useRef(null);
  if (layer !== null && layer !== "header") {
    return null;
  }
  const list = scales ?? chart?.scales ?? GANTT_SCALE_NAMES;
  const current = value ?? chart?.scale ?? list[0];
  const change = onValueChange ?? chart?.setScale;
  const pick = (index) => {
    const next = list[(index + list.length) % list.length];
    change?.(next);
    const buttons = groupRef.current?.querySelectorAll("[role=radio]");
    buttons?.[(index + list.length) % list.length]?.focus();
  };
  const onKeyDown = (event) => {
    const index = list.indexOf(current);
    if (NEXT_KEYS.has(event.key)) {
      event.preventDefault();
      pick(index + 1);
    } else if (PREVIOUS_KEYS.has(event.key)) {
      event.preventDefault();
      pick(index - 1);
    }
  };
  return <div
    aria-label={messages.ganttScale}
    role="radiogroup"
    {...props}
    className={cn(
      "inline-flex items-center gap-0.5 rounded-full bg-muted p-0.5",
      className
    )}
    data-slot="gantt-scale-toggle"
    onKeyDown={onKeyDown}
    ref={groupRef}
  >
      {list.map((scale) => {
    const checked = scale === current;
    return <button
      aria-checked={checked}
      className={cn(
        "focus-ring state-transition relative inline-flex h-7 items-center rounded-full px-3 font-medium text-xs outline-none after:absolute after:inset-x-0 after:-inset-y-1.5",
        checked ? "bg-background text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"
      )}
      key={scale}
      onClick={() => change?.(scale)}
      role="radio"
      tabIndex={checked ? 0 : -1}
      type="button"
    >
            {formatLabel ? formatLabel(scale) : messages.ganttScales[scale]}
          </button>;
  })}
    </div>;
}
const GanttScaleToggle = ganttPart(GanttScaleToggleImpl);
export {
  GanttHeader,
  GanttLabel,
  GanttLabelDescription,
  GanttLabels,
  GanttScaleToggle
};
