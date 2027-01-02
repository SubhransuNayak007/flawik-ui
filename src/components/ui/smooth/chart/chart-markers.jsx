"use client";
import { cn } from "../../smooth-lib/utils";
import { motion } from "framer-motion";
import * as React from "react";
import { createPortal } from "react-dom";
import { CHART_FOCUS_RING } from "./chart-a11y";
import {
  categoryPixelOf,
  useAnnotationMessages,
  useRevealed
} from "./chart-annotation-shared";
import {
  CHART_CHROME,
  chartColorAlpha,
  chartColorVar
} from "./chart-colors";
import {
  useChart,
  withChartRole
} from "./chart-context";
import { staggerDelay, useChartReducedMotion } from "./chart-motion";
const MARKER_STAGGER = 0.03;
const BADGE_GAP = 8;
const FAN_RADIUS = 1.6;
const MAX_TOOLTIP_ITEMS = 2;
function dayKey(date) {
  return date.toDateString();
}
function useActiveMarkers(items) {
  const { activeIndex, xValues } = useChart();
  if (activeIndex === null) {
    return [];
  }
  const x = xValues[activeIndex];
  if (!(x instanceof Date)) {
    return [];
  }
  const key = dayKey(x);
  return items.filter((m) => dayKey(m.date) === key);
}
function MarkerTooltipContent({
  markers,
  className
}) {
  const messages = useAnnotationMessages();
  if (markers.length === 0) {
    return null;
  }
  const shown = markers.slice(0, MAX_TOOLTIP_ITEMS);
  const rest = markers.length - shown.length;
  return <div
    data-slot="chart-marker-tooltip"
    className={cn(
      "mt-2 flex flex-col gap-1.5 border-border border-t pt-2",
      className
    )}
  >
      {shown.map((m) => <div key={m.title} className="flex items-start gap-2 text-xs">
          <span
    aria-hidden="true"
    className="mt-px flex size-4 shrink-0 items-center justify-center text-muted-foreground [&_svg]:size-3.5"
  >
            {m.icon}
          </span>
          {m.content ?? <span className="flex min-w-0 flex-col">
              <span className="font-medium text-popover-foreground">
                {m.title}
              </span>
              {m.description ? <span className="text-muted-foreground">{m.description}</span> : null}
            </span>}
        </div>)}
      {rest > 0 && <p className="text-muted-foreground text-xs">
          {messages.markerMore(rest)}
        </p>}
    </div>;
}
function groupMarkers(chart, items) {
  const map = /* @__PURE__ */ new Map();
  for (const m of items) {
    const key = dayKey(m.date);
    const existing = map.get(key);
    if (existing) {
      existing.markers.push(m);
    } else {
      const index = chart.xValues.findIndex(
        (value) => value instanceof Date && dayKey(value) === key
      );
      const x = index === -1 ? categoryPixelOf(chart, m.date) : chart.categoryAt(index);
      map.set(key, { key, markers: [m], x });
    }
  }
  return [...map.values()].filter(
    (g) => Number.isFinite(g.x) && g.x >= 0 && g.x <= chart.innerWidth
  );
}
function badgeStyle(marker, size) {
  const base = { height: size, width: size };
  if (!marker?.color) {
    return base;
  }
  return {
    ...base,
    backgroundColor: `color-mix(in oklab, ${chartColorAlpha(marker.color, 0.16)}, ${CHART_CHROME.surface})`,
    borderColor: chartColorVar(marker.color),
    color: chartColorVar(marker.color)
  };
}
const BADGE_CLASS = "state-transition relative flex shrink-0 pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:-translate-1/2 pointer-coarse:after:size-(--sui-control) items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs outline-none [&_svg]:size-3.5";
function MarkerBadge({
  marker,
  size,
  label,
  className,
  style,
  ...rest
}) {
  const common = {
    ...rest,
    "aria-label": label,
    className: cn(BADGE_CLASS, CHART_FOCUS_RING, className),
    "data-slot": "chart-marker",
    style: { ...badgeStyle(marker, size), ...style }
  };
  if (marker.href) {
    return <a
      {...common}
      href={marker.href}
      target={marker.target ?? "_self"}
      rel={marker.target === "_blank" ? "noopener noreferrer" : void 0}
      onClick={marker.onClick}
    >
        <span aria-hidden="true">{marker.icon}</span>
      </a>;
  }
  return <button type="button" {...common} onClick={marker.onClick}>
      <span aria-hidden="true">{marker.icon}</span>
    </button>;
}
function MarkerGroupView({
  group,
  size,
  chart,
  order,
  animate
}) {
  const messages = useAnnotationMessages();
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef(null);
  const reduced = useChartReducedMotion();
  const left = chart.margin.left + group.x;
  const top = chart.margin.top - BADGE_GAP - size / 2;
  const single = group.markers.length === 1;
  const [first] = group.markers;
  const label = single ? [first.title, first.description].filter(Boolean).join(". ") : messages.markerGroup(
    group.markers.length,
    group.markers.map((m) => m.title).join(", ")
  );
  const close = (event) => {
    if (!rootRef.current?.contains(event.relatedTarget)) {
      setOpen(false);
    }
  };
  const enter = animate && !reduced ? {
    animate: { opacity: 1, scale: 1 },
    initial: { opacity: 0, scale: 0.95 }
  } : {};
  const transition = {
    bounce: 0.1,
    delay: animate && !reduced ? staggerDelay(order, 0.05) : 0,
    duration: 0.3,
    type: "spring"
  };
  const fan = group.markers.map((m, i) => {
    const n = group.markers.length;
    const angle = n === 1 ? -90 : -150 + 120 * i / (n - 1);
    const r = size * FAN_RADIUS;
    return {
      dx: Math.cos(angle * Math.PI / 180) * r,
      dy: Math.sin(angle * Math.PI / 180) * r,
      marker: m
    };
  });
  return <motion.div
    ref={rootRef}
    data-slot="chart-marker-group"
    data-count={group.markers.length}
    className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
    style={{ left, top }}
    {...enter}
    transition={transition}
    onPointerEnter={() => setOpen(true)}
    onPointerLeave={() => setOpen(false)}
    onFocus={() => setOpen(true)}
    onBlur={close}
    onKeyDown={(event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }}
  >
      {single ? <MarkerBadge marker={first} size={size} label={label} /> : <button
    type="button"
    aria-label={label}
    aria-expanded={open}
    data-slot="chart-marker"
    className={cn(BADGE_CLASS, CHART_FOCUS_RING, "relative")}
    style={{ ...badgeStyle(first, size) }}
    onClick={() => setOpen((v) => !v)}
  >
          <span aria-hidden="true">{first.icon}</span>
          <span
    aria-hidden="true"
    className="absolute -top-1 -right-1 flex min-w-4 items-center justify-center rounded-full bg-brand px-1 font-semibold text-[10px] text-on-brand tabular-nums leading-4"
  >
            {group.markers.length}
          </span>
        </button>}
      {!single && open && fan.map(({ marker, dx, dy }, i) => <motion.div
    key={marker.title}
    className="absolute top-1/2 left-1/2"
    initial={reduced ? false : { opacity: 0, x: "-50%", y: "-50%" }}
    animate={{
      opacity: 1,
      x: `calc(-50% + ${dx}px)`,
      y: `calc(-50% + ${dy}px)`
    }}
    transition={reduced ? { duration: 0 } : {
      bounce: 0.15,
      delay: staggerDelay(i, MARKER_STAGGER),
      duration: 0.3,
      type: "spring"
    }}
  >
            <MarkerBadge
    marker={marker}
    size={size}
    label={[marker.title, marker.description].filter(Boolean).join(". ")}
  />
          </motion.div>)}
      {single && open ? <div
    role="presentation"
    className="overlay-surface absolute top-full left-1/2 z-10 mt-2 w-max max-w-56 -translate-x-1/2 rounded-md bg-popover px-3 py-2 text-popover-foreground"
  >
          <MarkerTooltipContent
    markers={group.markers}
    className="mt-0 border-t-0 pt-0"
  />
        </div> : null}
    </motion.div>;
}
function ChartMarkersImpl({
  items,
  size = 28,
  showLines = true,
  animate = true
}) {
  const chart = useChart();
  const revealed = useRevealed(chart);
  const groups = groupMarkers(chart, items);
  const active = chart.activeIndex === null ? null : chart.xValues[chart.activeIndex];
  const activeKey = active instanceof Date ? dayKey(active) : null;
  if (chart.orientation !== "vertical" || groups.length === 0) {
    return null;
  }
  return <g data-slot="chart-markers">
      {showLines ? groups.map((g) => <line
    key={g.key}
    data-mark="marker-line"
    x1={g.x}
    x2={g.x}
    y1={-BADGE_GAP}
    y2={chart.innerHeight}
    stroke={CHART_CHROME.label}
    strokeOpacity={activeKey === g.key ? 0.9 : 0.45}
    strokeDasharray="4 4"
    pointerEvents="none"
  />) : null}
      {chart.overlay && (revealed || !animate) && createPortal(
    <div
      data-slot="chart-markers-layer"
      className="pointer-events-none absolute inset-0"
    >
            {groups.map((g, i) => <MarkerGroupView
      key={g.key}
      group={g}
      size={size}
      chart={chart}
      order={i}
      animate={animate}
    />)}
          </div>,
    chart.overlay
  )}
    </g>;
}
const ChartMarkers = withChartRole(ChartMarkersImpl, {});
export {
  ChartMarkers,
  MarkerTooltipContent,
  useActiveMarkers
};
