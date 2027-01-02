"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { createPortal } from "react-dom";
import { CHART_CHROME, chartColorVar } from "./chart-colors";
import { useChart, withChartRole } from "./chart-context";
import { useChartReducedMotion } from "./chart-motion";
import { useChartId } from "./chart-patterns";
function rowValueText(value, formatValue) {
  if (value === null) {
    return "\u2013";
  }
  return typeof value === "number" ? formatValue(value) : value;
}
const PANEL_GAP = 12;
const DATE_PILL_GAP = 4;
const PANEL_WIDTH_ESTIMATE = 176;
const PANEL_HEADER_ESTIMATE = 34;
const PANEL_ROW_ESTIMATE = 18;
const CHART_TOOLTIP_AVOID_SELECTOR = '[data-slot="callout-label"], [data-mark="deadline-label"], [data-mark="projection-end-label"], [data-tooltip-avoid]';
const overlaps = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
function placePanel(options) {
  const {
    crosshair,
    height,
    innerHeight,
    innerWidth,
    marginLeft,
    obstacles,
    top,
    width
  } = options;
  const right = marginLeft + crosshair + PANEL_GAP;
  const left = marginLeft + crosshair - PANEL_GAP - width;
  const rightFits = crosshair + PANEL_GAP + width <= innerWidth;
  const preferred = Math.max(0, rightFits ? right : left);
  const sides = [preferred];
  const other = rightFits ? left : right;
  if (other >= 0 && other + width <= marginLeft + innerWidth + PANEL_GAP) {
    sides.push(other);
  }
  const clear = (box) => !obstacles.some((o) => overlaps(box, o));
  const boxAt = (x, y) => ({
    bottom: y + height,
    left: x,
    right: x + width,
    top: y
  });
  for (const x of sides) {
    if (clear(boxAt(x, top))) {
      return { left: x, top };
    }
  }
  const below = Math.max(...obstacles.map((o) => o.bottom), top) + PANEL_GAP;
  if (below + height <= top + innerHeight) {
    for (const x of sides) {
      if (clear(boxAt(x, below))) {
        return { left: x, top: below };
      }
    }
  }
  return { left: preferred, top };
}
function ChartTooltipImpl({
  showDatePill = true,
  dateLabels,
  showCrosshair: showCrosshairProp,
  showDots = true,
  indicatorColor,
  indicatorEndColor,
  indicatorEnd = "plot",
  indicatorDasharray,
  indicatorFadeEdges = "both",
  indicatorFadeLength = 10,
  dotVariant = "halo",
  dotSize = 4,
  matchCrosshair = false,
  damping = 20,
  topOffset = 0,
  content,
  rows: rowsProp,
  children,
  className
}) {
  const chart = useChart();
  const reduced = useChartReducedMotion();
  const {
    activeIndex,
    series,
    data,
    xValues,
    format,
    innerHeight,
    innerWidth,
    margin,
    overlay,
    orientation,
    motion: m
  } = chart;
  const showCrosshair = showCrosshairProp ?? chart.xKind !== "band";
  const id = useChartId("tooltip");
  const panelRef = React.useRef(null);
  const [obstacles, setObstacles] = React.useState([]);
  const active = activeIndex !== null;
  const [panelWidth, setPanelWidth] = React.useState(PANEL_WIDTH_ESTIMATE);
  React.useLayoutEffect(() => {
    const panel2 = panelRef.current;
    if (!(active && overlay && panel2)) {
      return;
    }
    const measure = () => setPanelWidth(panel2.offsetWidth);
    measure();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(panel2);
    return () => observer.disconnect();
  }, [active, overlay]);
  React.useLayoutEffect(() => {
    const host = overlay?.parentElement;
    if (!(active && overlay && host)) {
      return;
    }
    const origin = overlay.getBoundingClientRect();
    const next = [...host.querySelectorAll(CHART_TOOLTIP_AVOID_SELECTOR)].map(
      (el) => {
        const r = el.getBoundingClientRect();
        return {
          bottom: r.bottom - origin.top + 4,
          left: r.left - origin.left - 4,
          right: r.right - origin.left + 4,
          top: r.top - origin.top - 4
        };
      }
    );
    setObstacles(
      (prev) => prev.length === next.length && prev.every(
        (b, i) => b.left === next[i]?.left && b.top === next[i]?.top && b.right === next[i]?.right && b.bottom === next[i]?.bottom
      ) ? prev : next
    );
  }, [active, overlay, innerWidth, innerHeight, data]);
  const point = React.useMemo(() => {
    if (activeIndex === null || !data[activeIndex]) {
      return null;
    }
    const defaultRows = series.filter((s) => !s.hideFromTooltip).map((s) => {
      if (s.kind === "band") {
        const hi = chart.valueOf(s.extentKeys[0], activeIndex);
        const lo = chart.valueOf(s.extentKeys[1], activeIndex);
        const text = lo === null || hi === null ? null : `${format.value(lo)} \u2013 ${format.value(hi)}`;
        return text === null ? null : { color: s.color, key: s.key, label: s.name, value: text };
      }
      const value = chart.valueOf(s.key, activeIndex);
      if (value === null && s.kind === "scatter") {
        return null;
      }
      return {
        color: value !== null && s.colorAt ? s.colorAt(value) : s.color,
        key: s.key,
        label: s.name,
        value
      };
    }).filter((row) => row !== null);
    const base = {
      datum: data[activeIndex],
      index: activeIndex,
      label: dateLabels?.[activeIndex] ?? format.xLong(xValues[activeIndex]),
      rows: defaultRows
    };
    return rowsProp ? { ...base, rows: rowsProp(base) } : base;
  }, [activeIndex, data, series, chart, dateLabels, format, xValues, rowsProp]);
  if (!point) {
    return null;
  }
  const vertical = orientation === "vertical";
  const c = chart.categoryAt(point.index);
  const dots = series.filter(
    (s) => s.kind !== "bar" && s.kind !== "band" && s.kind !== "other" && !s.hideFromTooltip
  ).map((s) => {
    const edge = chart.stacked && s.stackable ? chart.stackOf(s.key, point.index) : null;
    const raw = chart.valueOf(s.key, point.index);
    const value = edge ? edge[1] : raw;
    if (value === null) {
      return null;
    }
    const p = chart.toPixel(point.index, value, s.yAxisId);
    const color = raw !== null && s.colorAt ? s.colorAt(raw) : s.color;
    return { color, index: s.index, key: s.key, x: p.x, y: p.y };
  }).filter(
    (d) => d !== null && Number.isFinite(d.x) && Number.isFinite(d.y)
  );
  const resolvedIndicator = typeof indicatorColor === "function" ? indicatorColor(point) : indicatorColor;
  const crossTop = indicatorEnd === "point" && dots.length ? Math.min(...dots.map((d) => vertical ? d.y : d.x)) : 0;
  const crossPaint = resolvedIndicator ? chartColorVar(resolvedIndicator) : CHART_CHROME.crosshair;
  const fade = indicatorFadeLength / 100;
  const fadeTop = indicatorFadeEdges === "both" || indicatorFadeEdges === "top";
  const fadeBottom = indicatorFadeEdges === "both" || indicatorFadeEdges === "bottom";
  const measured = panelRef.current;
  const placed = vertical ? placePanel({
    crosshair: c,
    height: measured?.offsetHeight || PANEL_HEADER_ESTIMATE + point.rows.length * PANEL_ROW_ESTIMATE,
    innerHeight,
    innerWidth,
    marginLeft: margin.left,
    obstacles,
    top: margin.top + topOffset,
    width: Math.max(PANEL_WIDTH_ESTIMATE, panelWidth)
  }) : null;
  const panelLeft = placed ? placed.left : margin.left + innerWidth / 2;
  const panelTop = placed ? placed.top : margin.top + c + PANEL_GAP;
  const transition = matchCrosshair || damping === 0 || reduced ? { duration: 0 } : { duration: m.tooltip.duration, ease: m.tooltip.ease };
  const panel = content ? content(point) : <>
      <p className="mb-1.5 font-medium text-muted-foreground text-xs tabular-nums">
        {point.label}
      </p>
      <ul className="flex flex-col gap-1.5">
        {point.rows.map((row, i) => <li key={row.key} className="flex items-center gap-2 text-xs">
            <span
    aria-hidden="true"
    className="h-2.5 w-1 shrink-0 rounded-full"
    style={{ backgroundColor: chartColorVar(row.color, i) }}
  />
            <span className="wrap-anywhere min-w-0 text-muted-foreground">
              {row.label}
            </span>
            <span className="wrap-anywhere ms-auto min-w-0 ps-4 text-end font-medium text-foreground tabular-nums">
              {rowValueText(row.value, format.value)}
            </span>
          </li>)}
      </ul>
      {children}
    </>;
  return <g data-slot="chart-tooltip" pointerEvents="none">
      <defs>
        {
    /* User-space units: a straight line has a zero-size bounding box, which would void a bounding-box gradient. */
  }
        <linearGradient
    gradientUnits="userSpaceOnUse"
    id={`${id}-cross`}
    x1={vertical ? 0 : crossTop}
    x2={vertical ? 0 : innerWidth}
    y1={vertical ? crossTop : 0}
    y2={vertical ? innerHeight : 0}
  >
          <stop
    offset="0"
    stopColor={crossPaint}
    stopOpacity={fadeTop ? 0 : 1}
  />
          <stop
    offset={fadeTop ? fade : 0}
    stopColor={crossPaint}
    stopOpacity={1}
  />
          <stop
    offset={fadeBottom ? 1 - fade : 1}
    stopColor={indicatorEndColor ? chartColorVar(indicatorEndColor) : crossPaint}
    stopOpacity={1}
  />
          <stop
    offset="1"
    stopColor={indicatorEndColor ? chartColorVar(indicatorEndColor) : crossPaint}
    stopOpacity={fadeBottom ? 0 : 1}
  />
        </linearGradient>
      </defs>
      {showCrosshair && Number.isFinite(c) && <motion.line
    data-slot="chart-crosshair"
    initial={false}
    animate={vertical ? { x1: c, x2: c } : { y1: c, y2: c }}
    transition={transition}
    {...vertical ? { y1: crossTop, y2: innerHeight } : { x1: 0, x2: innerWidth }}
    stroke={`url(#${id}-cross)`}
    strokeWidth={1}
    strokeDasharray={indicatorDasharray}
  />}
      {showDots ? dots.map((dot) => {
    const paint = chartColorVar(
      resolvedIndicator ?? dot.color,
      dot.index
    );
    return <g key={dot.key} data-slot="chart-tooltip-dot">
                {dotVariant === "halo" && <circle
      cx={dot.x}
      cy={dot.y}
      r={dotSize * 2.25}
      fill={paint}
      opacity={0.16}
    />}
                <circle
      cx={dot.x}
      cy={dot.y}
      r={dotSize}
      fill={dotVariant === "ring" ? CHART_CHROME.surface : paint}
      stroke={dotVariant === "ring" ? paint : CHART_CHROME.surface}
      strokeWidth={2}
    />
              </g>;
  }) : null}
      {overlay ? createPortal(
    <>
              <AnimatePresence>
                <motion.div
      key="panel"
      ref={panelRef}
      data-slot="chart-tooltip-panel"
      initial={{ opacity: 0, x: panelLeft, y: panelTop }}
      animate={{ opacity: 1, x: panelLeft, y: panelTop }}
      exit={{ opacity: 0 }}
      transition={transition}
      className={cn(
        "overlay-surface absolute top-0 left-0 z-10 min-w-[min(10rem,100%)] max-w-[min(20rem,100%)] rounded-md bg-popover px-3 py-2.5 text-popover-foreground",
        className
      )}
    >
                  {panel}
                </motion.div>
              </AnimatePresence>
              {showDatePill && vertical && Number.isFinite(c) && <motion.div
      data-slot="chart-date-pill"
      initial={false}
      animate={{ x: margin.left + c }}
      transition={transition}
      className="overlay-surface absolute left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-popover px-2 py-0.5 font-medium text-popover-foreground text-xs tabular-nums"
      style={{ top: margin.top + innerHeight + DATE_PILL_GAP }}
    >
                  {dateLabels?.[point.index] ?? format.x(xValues[point.index])}
                </motion.div>}
            </>,
    overlay
  ) : null}
    </g>;
}
const ChartTooltip = withChartRole(ChartTooltipImpl, {});
export {
  CHART_TOOLTIP_AVOID_SELECTOR,
  ChartTooltip
};
