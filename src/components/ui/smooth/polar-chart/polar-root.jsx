"use client";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartMessagesProvider,
  ChartState,
  ChartSummary,
  chartPointerExit,
  flattenChartChildren,
  nextIndexForKey,
  parseAspectRatio,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMotion
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { MotionConfig, useReducedMotion } from "framer-motion";
import * as React from "react";
import { usePolarMessages } from "./polar-messages";
function withPolarMessages(Root) {
  function PolarMessagesRoot(props) {
    return <ChartMessagesProvider messages={props.messages}>
        <Root {...props} />
      </ChartMessagesProvider>;
  }
  return PolarMessagesRoot;
}
function withPolarLayer(component, layer) {
  const marked = component;
  marked.polarLayer = layer;
  return marked;
}
function layerOf(element) {
  const type = element.type;
  return (typeof type === "function" || typeof type === "object" ? type?.polarLayer : void 0) ?? "svg";
}
function hasPolarChild(children, type) {
  return flattenChartChildren(children).some((el) => el.type === type);
}
function usePolarFrame(name, options) {
  const {
    size,
    height,
    aspectRatio = "1 / 1",
    revealMs,
    locale,
    valueFormat,
    formatValue
  } = options;
  const containerRef = React.useRef(null);
  const fixedHeight = size ?? height;
  const ratio = parseAspectRatio(aspectRatio);
  const measured = useChartDimensions(containerRef, {
    aspectRatio: ratio,
    height: fixedHeight
  });
  const width = size ?? measured.width;
  const motion = useChartMotion({ revealMs });
  const format = useChartFormat({ formatValue, locale, valueFormat });
  const messages = usePolarMessages();
  const chartId = useChartId(name);
  let sizeStyle = { aspectRatio };
  if (size !== void 0) {
    sizeStyle = { height: size, width: size };
  } else if (height !== void 0) {
    sizeStyle = { height };
  }
  return {
    chartId,
    containerRef,
    format,
    height: measured.height,
    hintId: `${chartId}-hint`,
    messages,
    motion,
    sizeStyle,
    summaryId: `${chartId}-summary`,
    width
  };
}
function useActiveIndex(hoveredIndex, onHoverChange) {
  const [inner, setInner] = React.useState(null);
  const active = hoveredIndex === void 0 ? inner : hoveredIndex;
  const set = React.useCallback(
    (index) => {
      if (hoveredIndex === void 0) {
        setInner(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndex, onHoverChange]
  );
  return [active, set];
}
const POLAR_KEY_MAP = {
  ArrowDown: "ArrowRight",
  ArrowUp: "ArrowLeft"
};
function nextPolarIndex(key, current, count) {
  const mapped = POLAR_KEY_MAP[key] ?? key;
  return nextIndexForKey(mapped, current, count);
}
function PolarFrame({
  frame,
  name,
  status,
  onRetry,
  loadingLabel,
  summary,
  skeleton = "disc",
  interactive,
  focusable,
  hint,
  announcement,
  onKeyDown,
  onPointerLeave,
  className,
  style,
  children,
  messages: _messages,
  "aria-label": ariaLabel,
  ...props
}) {
  const {
    containerRef,
    width,
    height,
    sizeStyle,
    summaryId,
    hintId,
    messages
  } = frame;
  const elements = flattenChartChildren(children);
  const before = elements.filter((el) => layerOf(el) === "before");
  const after = elements.filter((el) => layerOf(el) === "after");
  const overlay = elements.filter((el) => layerOf(el) === "overlay");
  const svgChildren = elements.filter((el) => layerOf(el) === "svg");
  const label = ariaLabel ?? messages.chart;
  const reducedMotion = useReducedMotion() === true;
  return <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div
    {...props}
    data-slot="chart"
    data-chart={name}
    data-status={status}
    className={cn(
      "relative flex w-full flex-col items-center gap-3",
      className
    )}
    style={{ ...style }}
  >
        <ChartSummary id={summaryId}>{summary}</ChartSummary>
        {status === "ready" && before}
        <div
    ref={containerRef}
    className="relative w-full max-w-full"
    style={{ ...sizeStyle }}
  >
          {status === "ready" ? <div
    role={interactive ? "group" : "img"}
    aria-label={label}
    aria-describedby={[summary ? summaryId : null, interactive ? hintId : null].filter(Boolean).join(" ") || void 0}
    aria-roledescription={interactive ? messages.chart : void 0}
    tabIndex={interactive && focusable ? 0 : void 0}
    onKeyDown={interactive ? onKeyDown : void 0}
    onBlur={interactive ? onPointerLeave : void 0}
    {...chartPointerExit(interactive ? onPointerLeave : void 0)}
    className={cn(
      "absolute inset-0 rounded-md",
      interactive && CHART_FOCUS_RING
    )}
  >
              <svg
    width={width}
    height={height}
    className="block overflow-visible"
    aria-hidden="true"
  >
                <rect
    data-slot="chart-plane"
    width={width}
    height={height}
    fill="none"
    pointerEvents="none"
  />
                <g transform={`translate(${width / 2},${height / 2})`}>
                  {svgChildren}
                </g>
              </svg>
              {overlay.length > 0 && <div
    data-slot="chart-overlay"
    className="pointer-events-none absolute inset-0"
  >
                  {overlay}
                </div>}
              {interactive ? <>
                  <p id={hintId} className="sr-only">
                    {hint}
                  </p>
                  <ChartLiveRegion>{announcement}</ChartLiveRegion>
                </> : null}
            </div> : <ChartState
    status={status}
    onRetry={onRetry}
    shape={skeleton}
    aria-label={status === "loading" ? loadingLabel : void 0}
  />}
        </div>
        {status === "ready" && after}
      </div>
    </MotionConfig>;
}
function hoverTransition(motion, reduced = false) {
  return motion.reduced || reduced ? { duration: 0 } : { duration: motion.hover.duration, ease: motion.hover.ease };
}
function polarPoint(angle, radius) {
  return {
    x: roundCoordinate(Math.sin(angle) * radius),
    y: roundCoordinate(-Math.cos(angle) * radius)
  };
}
function polarTextAnchor(sin, threshold = 0.3) {
  if (sin > threshold) {
    return "start";
  }
  if (sin < -threshold) {
    return "end";
  }
  return "middle";
}
function roundCoordinate(value) {
  return Math.round(value * 1e3) / 1e3 || 0;
}
function formatShare(value, total, locale) {
  const pct = total > 0 ? value / total * 100 : 0;
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    style: "percent"
  }).format(pct / 100);
}
export {
  PolarFrame,
  formatShare,
  hasPolarChild,
  hoverTransition,
  nextPolarIndex,
  polarPoint,
  polarTextAnchor,
  useActiveIndex,
  usePolarFrame,
  withPolarLayer,
  withPolarMessages
};
