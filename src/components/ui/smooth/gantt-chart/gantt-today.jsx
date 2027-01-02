import React from "react";
"use client";
import { CHART_CHROME } from "../chart";
import { cn } from "../../smooth-lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ganttPart, useGantt, useGanttLayer } from "./gantt-context";
import { ganttRevealPeriod } from "./gantt-scale";
function GanttTodayImpl({ label, showDate = true }) {
  const layer = useGanttLayer();
  const chart = useGantt();
  if (layer !== "background" && layer !== "axis-top") {
    return null;
  }
  const {
    x,
    plotWidth,
    rowsHeight,
    revealed,
    setRevealed,
    viewMoved,
    resetView,
    today,
    scale,
    messages,
    formatDate
  } = chart;
  const px = x(0);
  if (layer === "background") {
    if (px < 0 || px > plotWidth) {
      return null;
    }
    return <line
      data-slot="gantt-today-line"
      x1={px}
      x2={px}
      y1={0}
      y2={rowsHeight}
      stroke={CHART_CHROME.foreground}
      strokeOpacity={revealed ? 0.6 : 0.3}
      strokeDasharray={revealed ? void 0 : "2 3"}
    />;
  }
  const text = `${label ?? messages.ganttToday}${showDate ? ` \xB7 ${formatDate(today)}` : ""}`;
  const period = ganttRevealPeriod(scale, today);
  let periodLabel = messages.ganttQuarter(
    Math.floor(period.date.getMonth() / 3) + 1,
    period.date.getFullYear()
  );
  if (period.unit === "week") {
    periodLabel = messages.ganttPreviousWeek;
  } else if (period.unit === "month") {
    periodLabel = formatDate(period.date, { month: "long" });
  }
  let action = revealed ? "hide" : "show";
  if (viewMoved) {
    action = "return";
  }
  let pinned = null;
  if (px < 0) {
    pinned = "left";
  } else if (px > plotWidth) {
    pinned = "right";
  }
  const left = Math.min(Math.max(px, 0), plotWidth);
  return <button
    type="button"
    data-slot="gantt-today"
    data-gantt-control=""
    aria-label={`${text}, ${messages.ganttTodayAction(action, periodLabel)}`}
    aria-pressed={viewMoved ? void 0 : revealed}
    onClick={() => viewMoved ? resetView() : setRevealed(!revealed)}
    className={cn(
      "focus-ring state-transition absolute top-1/2 z-10 inline-flex h-5 -translate-y-1/2 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-full border px-2 font-medium text-xs tabular-nums outline-none pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-(--sui-control) pointer-coarse:after:-translate-y-1/2",
      revealed && !viewMoved ? "border-foreground bg-foreground text-background" : "border-border bg-card text-foreground hover:bg-muted",
      pinned === "right" && "-translate-x-full",
      pinned === null && "-translate-x-1/2"
    )}
    style={{ left }}
  >
      {pinned === "left" ? <ChevronLeft aria-hidden="true" className="size-3" /> : null}
      {text}
      {pinned === "right" ? <ChevronRight aria-hidden="true" className="size-3" /> : null}
    </button>;
}
const GanttToday = Object.assign(ganttPart(GanttTodayImpl), {
  ganttRegion: () => ({ height: 28, region: "axis-top" })
});
export {
  GanttToday
};
