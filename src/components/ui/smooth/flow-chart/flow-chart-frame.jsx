"use client";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartState,
  ChartSummary,
  chartRoleOf,
  flattenChartChildren,
  useChartId,
  useChartMessages
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import * as React from "react";
function splitFlowChildren(children) {
  const elements = flattenChartChildren(children);
  return {
    after: elements.filter((el) => chartRoleOf(el)?.layer === "html-after"),
    before: elements.filter((el) => chartRoleOf(el)?.layer === "html-before"),
    elements,
    svg: elements.filter((el) => {
      const layer = chartRoleOf(el)?.layer;
      return layer === void 0 || layer === "svg";
    })
  };
}
function FlowChartFrame({
  name,
  status,
  onRetry,
  loadingLabel,
  skeleton,
  summary,
  interactive,
  hasItems,
  keyboardHint,
  announcement,
  onPlotKeyDown,
  onPlotBlur,
  containerRef,
  onOverlay,
  sizeStyle,
  width,
  height,
  before,
  after,
  svg,
  html,
  className,
  style,
  "aria-label": ariaLabel,
  ...props
}) {
  const messages = useChartMessages();
  const summaryId = useChartId("chart-summary");
  const hintId = useChartId("chart-hint");
  const label = ariaLabel ?? messages.chart;
  return <div
    {...props}
    className={cn("relative flex w-full flex-col gap-3", className)}
    data-chart={name}
    data-slot="chart"
    data-status={status}
    style={{ ...style }}
  >
      <ChartSummary id={summaryId}>{summary}</ChartSummary>
      {before}
      <div
    className="relative w-full"
    ref={containerRef}
    style={{ ...sizeStyle }}
  >
        {status === "ready" ? <div
    aria-describedby={[summary ? summaryId : null, interactive ? hintId : null].filter(Boolean).join(" ") || void 0}
    aria-label={label}
    aria-roledescription={interactive ? messages.chart : void 0}
    className={cn(
      "absolute inset-0 rounded-md",
      interactive && CHART_FOCUS_RING
    )}
    onBlur={interactive ? onPlotBlur : void 0}
    onKeyDown={interactive ? onPlotKeyDown : void 0}
    role={interactive ? "group" : "img"}
    tabIndex={interactive && hasItems ? 0 : void 0}
  >
            <svg
    aria-hidden="true"
    className="block overflow-visible"
    height={height}
    width={width}
  >
              <rect
    data-slot="chart-plane"
    fill="none"
    height={height}
    pointerEvents="none"
    width={width}
  />
              {svg}
            </svg>
            {html}
            <div
    className="pointer-events-none absolute inset-0"
    data-slot="chart-overlay"
    ref={onOverlay}
  />
            {interactive ? <>
                <p className="sr-only" id={hintId}>
                  {keyboardHint}
                </p>
                <ChartLiveRegion>{announcement}</ChartLiveRegion>
              </> : null}
          </div> : <ChartState
    aria-label={status === "loading" ? loadingLabel : void 0}
    onRetry={onRetry}
    shape={skeleton}
    status={status}
  />}
      </div>
      {after}
    </div>;
}
function useFlowTooltipClassName(className) {
  return cn(
    "overlay-surface absolute top-0 left-0 z-10 min-w-36 max-w-64 rounded-md bg-popover px-3 py-2 text-popover-foreground text-xs",
    className
  );
}
function useRetained(value, delay) {
  const [retained, setRetained] = React.useState(value);
  if (value === null ? delay <= 0 && retained !== null : value !== retained) {
    setRetained(value);
  }
  React.useEffect(() => {
    if (value !== null || delay <= 0) {
      return;
    }
    const timer = setTimeout(() => setRetained(null), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return value ?? (delay <= 0 ? null : retained);
}
function estimateLabelWidth(text) {
  return Math.ceil(text.length * 6.6);
}
export {
  FlowChartFrame,
  estimateLabelWidth,
  splitFlowChildren,
  useFlowTooltipClassName,
  useRetained
};
