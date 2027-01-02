"use client";
import {
  isChartColor,
  nextIndexForKey,
  paletteColor,
  useRevealProgress
} from "../chart";
import {
  PolarFrame,
  polarPoint,
  usePolarFrame,
  withPolarMessages
} from "../polar-chart";
import * as React from "react";
import {
  RadarProvider
} from "./radar-context";
function RadarChartRoot({
  data,
  metrics,
  levels = 5,
  margin = 60,
  maxValue = 100,
  animate = true,
  enterDurationMs,
  revealSignature,
  hoverChangeDelayMs = 350,
  lockOnPointClick = true,
  onPointClick,
  size,
  height,
  aspectRatio,
  hoveredIndex,
  onHoverChange,
  interactive = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  locale,
  valueFormat,
  formatValue,
  children,
  ...props
}) {
  const frame = usePolarFrame("radar-chart", {
    aspectRatio,
    formatValue,
    height,
    locale,
    revealMs: enterDurationMs,
    size,
    valueFormat
  });
  const { messages, motion, format, width, height: plotHeight } = frame;
  const rows = React.useMemo(() => Array.isArray(data) ? data : [], [data]);
  const axes = React.useMemo(
    () => Array.isArray(metrics) ? metrics : [],
    [metrics]
  );
  const radius = Math.max(0, Math.min(width, plotHeight) / 2 - margin);
  const max = maxValue > 0 ? maxValue : 100;
  const revealProgress = useRevealProgress(
    motion.reveal,
    status === "ready" && animate,
    revealSignature
  );
  const [innerHovered, setInnerHovered] = React.useState(null);
  const current = hoveredIndex === void 0 ? innerHovered : hoveredIndex;
  const commit = React.useCallback(
    (index) => {
      if (hoveredIndex === void 0) {
        setInnerHovered(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndex, onHoverChange]
  );
  const [locked, setLocked] = React.useState(null);
  const timer = React.useRef(null);
  const clearTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = null;
  };
  React.useEffect(() => clearTimer, []);
  const requestHover = (index) => {
    if (locked !== null) {
      return;
    }
    clearTimer();
    if (index === current) {
      return;
    }
    if (current === null || index === null || hoverChangeDelayMs <= 0) {
      commit(index);
      return;
    }
    timer.current = setTimeout(() => commit(index), hoverChangeDelayMs);
  };
  const clickPoint = (seriesIndex, metricKey) => {
    onPointClick?.(seriesIndex, metricKey);
    if (!lockOnPointClick) {
      return;
    }
    clearTimer();
    setLocked(seriesIndex);
    commit(seriesIndex);
  };
  const [activeMetric, setActiveMetric] = React.useState(null);
  const angleFor = React.useCallback(
    (metricIndex) => axes.length ? 2 * Math.PI * metricIndex / axes.length : 0,
    [axes.length]
  );
  const getPointPosition = (seriesIndex, metricKey) => {
    const metricIndex = axes.findIndex((mtr) => mtr.key === metricKey);
    const raw = Number(rows[seriesIndex]?.values?.[metricKey]);
    const value = Number.isFinite(raw) ? Math.min(max, Math.max(0, raw)) : 0;
    return polarPoint(
      angleFor(Math.max(0, metricIndex)),
      value / max * radius * revealProgress
    );
  };
  const colorFor = (index) => {
    const c = rows[index]?.color;
    return isChartColor(c) ? c : paletteColor(index);
  };
  const context = {
    activeMetric,
    angleFor,
    chartId: frame.chartId,
    clickPoint,
    colorFor,
    data: rows,
    format,
    getPointPosition,
    hoveredIndex: current,
    interactive,
    levels: Math.max(1, Math.floor(levels)),
    maxValue: max,
    messages,
    metrics: axes,
    motion,
    radius,
    revealProgress,
    setActiveMetric,
    setHoveredIndex: requestHover,
    width
  };
  const valueText = (seriesIndex, key) => {
    const v = Number(rows[seriesIndex]?.values?.[key]);
    return Number.isFinite(v) ? format.value(v) : "\u2013";
  };
  let announcement = "";
  if (activeMetric !== null && axes[activeMetric]) {
    const metric = axes[activeMetric];
    const seriesList = current !== null && rows[current] ? [current] : rows.map((_, i) => i);
    announcement = messages.activePoint(
      metric.label,
      seriesList.map((i) => `${rows[i].label} ${valueText(i, metric.key)}`).join(", ")
    );
  } else if (current !== null && rows[current]) {
    announcement = messages.activePoint(
      rows[current].label,
      axes.map((mtr) => `${mtr.label} ${valueText(current, mtr.key)}`).join(", ")
    );
  }
  const onKeyDown = (event) => {
    const { key } = event;
    if (key === "ArrowUp" || key === "ArrowDown") {
      const next2 = nextIndexForKey(key, current, rows.length, "vertical");
      if (next2 === void 0) {
        return;
      }
      event.preventDefault();
      clearTimer();
      setLocked(null);
      commit(next2);
      return;
    }
    const next = nextIndexForKey(key, activeMetric, axes.length);
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    setActiveMetric(next);
    if (key === "Escape") {
      clearTimer();
      setLocked(null);
      commit(null);
    }
  };
  return <RadarProvider value={context}>
      <PolarFrame
    {...props}
    frame={frame}
    name="radar-chart"
    status={status}
    onRetry={onRetry}
    loadingLabel={loadingLabel}
    summary={summary}
    skeleton="disc"
    interactive={interactive}
    focusable={axes.length > 0}
    hint={messages.radarKeyboardHint}
    announcement={announcement}
    onKeyDown={onKeyDown}
    onPointerLeave={() => {
      clearTimer();
      setLocked(null);
      commit(null);
    }}
  >
        {children}
      </PolarFrame>
    </RadarProvider>;
}
import { RadarArea } from "./radar-area";
import { RadarAxis } from "./radar-axis";
import { useRadar } from "./radar-context";
import { RadarGrid } from "./radar-grid";
import { RadarLabels } from "./radar-labels";
const RadarChart = withPolarMessages(RadarChartRoot);
var stdin_default = RadarChart;
export {
  RadarArea,
  RadarAxis,
  RadarChart,
  RadarGrid,
  RadarLabels,
  stdin_default as default,
  useRadar
};
