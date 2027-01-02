"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import {
  useChoropleth,
  withChoroplethLayer
} from "./choropleth-context";
import { useChoroplethMessages } from "./choropleth-messages";
const PANEL_GAP = 12;
const PANEL_WIDTH_ESTIMATE = 176;
const PANEL_HEIGHT_ESTIMATE = 64;
function sameActive(a, b) {
  if (a === b) {
    return true;
  }
  if (!(a && b) || a.kind !== b.kind) {
    return false;
  }
  return a.kind === "feature" ? a.index === b.index : a.key === b.key;
}
function ChoroplethTooltipImpl({
  content,
  formatValue,
  getFeatureName,
  getFeatureValue,
  valueLabel,
  hideDelay = 120,
  exit = true,
  className
}) {
  const chart = useChoropleth();
  const messages = useChoroplethMessages();
  const reducedMotion = useReducedMotion() === true;
  const {
    active,
    pointer,
    features,
    toScreen,
    margin,
    width,
    height,
    format,
    motion: m
  } = chart;
  const [held, setHeld] = React.useState(active);
  if (active ? !sameActive(held, active) : hideDelay <= 0 && held !== null) {
    setHeld(active);
  }
  React.useEffect(() => {
    if (active || hideDelay <= 0) {
      return;
    }
    const id = window.setTimeout(() => setHeld(null), hideDelay);
    return () => window.clearTimeout(id);
  }, [active, hideDelay]);
  let shown = hideDelay <= 0 ? null : held;
  if (active) {
    shown = sameActive(held, active) ? held : active;
  }
  const [lastPointer, setLastPointer] = React.useState(
    pointer
  );
  if (pointer && pointer !== lastPointer) {
    setLastPointer(pointer);
  }
  const anchorPointer = pointer ?? lastPointer;
  let body = null;
  let anchor = null;
  if (shown?.kind === "feature") {
    const entry = features[shown.index];
    if (entry) {
      const name = getFeatureName ? getFeatureName(entry.feature, entry.index) : entry.name;
      const raw = getFeatureValue ? getFeatureValue(entry.feature, entry.index) : entry.value;
      const value = typeof raw === "number" && Number.isFinite(raw) ? raw : null;
      const write = formatValue ?? format.value;
      anchor = shown.source === "pointer" && anchorPointer ? anchorPointer : (() => {
        const [x, y] = toScreen(entry.centroid);
        return [x + margin.left, y + margin.top];
      })();
      body = content ? content({ feature: entry.feature, index: entry.index, name, value }) : <>
          <p className="mb-1 font-medium text-xs">{name}</p>
          <p className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">
              {valueLabel ?? messages.value}
            </span>
            <span className="ms-auto ps-3 font-medium tabular-nums">
              {value === null ? messages.noData : write(value)}
            </span>
          </p>
        </>;
    }
  } else if (shown?.kind === "marker") {
    anchor = [shown.point[0] + margin.left, shown.point[1] + margin.top];
    body = content ? content({
      feature: null,
      index: -1,
      markerLabel: shown.label,
      name: shown.label,
      value: null
    }) : <p className="font-medium text-xs">{shown.label}</p>;
  }
  const fullWidth = width + margin.left + margin.right;
  const fullHeight = height + margin.top + margin.bottom;
  let left = 0;
  if (anchor) {
    left = anchor[0] + PANEL_GAP + PANEL_WIDTH_ESTIMATE > fullWidth ? anchor[0] - PANEL_GAP - PANEL_WIDTH_ESTIMATE : anchor[0] + PANEL_GAP;
  }
  const top = anchor ? Math.max(
    0,
    Math.min(
      fullHeight - PANEL_HEIGHT_ESTIMATE,
      anchor[1] - PANEL_HEIGHT_ESTIMATE / 2
    )
  ) : 0;
  const transition = reducedMotion ? { duration: 0 } : { duration: m.tooltip.duration, ease: m.tooltip.ease };
  return <AnimatePresence>
      {anchor && body ? <motion.div
    key="panel"
    data-slot="choropleth-tooltip"
    aria-hidden="true"
    initial={{ opacity: 0, x: left, y: top }}
    animate={{ opacity: 1, x: left, y: top }}
    exit={exit ? { opacity: 0 } : { opacity: 0, transition: { duration: 0 } }}
    transition={transition}
    className={cn(
      "overlay-surface absolute top-0 left-0 z-20 min-w-36 max-w-64 rounded-md bg-popover px-3 py-2 text-popover-foreground",
      className
    )}
  >
          {body}
        </motion.div> : null}
    </AnimatePresence>;
}
const ChoroplethTooltip = withChoroplethLayer(
  ChoroplethTooltipImpl,
  "html"
);
export {
  ChoroplethTooltip
};
