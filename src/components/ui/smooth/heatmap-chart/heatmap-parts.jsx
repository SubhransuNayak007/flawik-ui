"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  sequentialColor,
  useChartFormat,
  useChartId,
  withChartRole
} from "../chart";
import {
  useFlowChartMessages,
  useFlowTooltipClassName,
  useRetained
} from "../flow-chart";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import { createPortal } from "react-dom";
import { HEATMAP_SEPARATOR_MARK, rowOpacityAt } from "./heatmap-calendar";
import {
  useHeatmap,
  useOptionalHeatmap
} from "./heatmap-chart";
const FULL_OPACITY = 1;
const NO_SCALE = 1;
function HeatmapCellsImpl({
  cornerRadius = 2,
  inactiveOpacity = 0.3,
  inactiveScale = 1,
  activeScale = 1,
  rowOpacity = 1,
  interactive = true,
  className
}) {
  const chart = useHeatmap();
  const {
    cells,
    cellSize,
    active,
    hoveredLevel,
    revealProgress,
    enterStaggerScale,
    columns,
    motion: m
  } = chart;
  const dims = inactiveOpacity !== 1 || inactiveScale !== 1 || activeScale !== 1;
  const spread = Math.min(0.9, Math.max(0, 0.65 * enterStaggerScale));
  const lastColumn = Math.max(1, columns.length - 1);
  const pointer = interactive && chart.interactive;
  return <g data-slot="heatmap-cells" className={className}>
      {cells.map((cell) => {
    const start = cell.column / lastColumn * spread;
    const reveal = Math.min(
      1,
      Math.max(0, (revealProgress - start) / (1 - spread || 1))
    );
    const isActive = active?.key === cell.key;
    const emphasised = hoveredLevel === null ? active === null || isActive : cell.level === hoveredLevel;
    const engaged = hoveredLevel !== null || active !== null;
    const dimOpacity = dims && engaged && !emphasised ? inactiveOpacity : 1;
    let scale = 1;
    if (dims && engaged) {
      scale = isActive ? activeScale : 1;
      if (!emphasised) {
        scale = inactiveScale;
      }
    }
    const pattern = chart.patternForLevel(cell.level);
    const cx = cell.x + cellSize / 2;
    const cy = cell.y + cellSize / 2;
    return <g
      key={cell.key}
      opacity={reveal * rowOpacityAt(rowOpacity, cell.row) * dimOpacity}
      transform={scale === 1 ? void 0 : `translate(${cx},${cy}) scale(${scale}) translate(${-cx},${-cy})`}
      style={{ transition: `opacity ${m.hover.duration}s` }}
      onPointerEnter={pointer ? () => chart.setActive(cell) : void 0}
    >
            <rect
      data-mark="cell"
      data-level={cell.level}
      data-row={cell.row}
      data-column={cell.column}
      data-value={cell.value ?? ""}
      x={cell.x}
      y={cell.y}
      width={cellSize}
      height={cellSize}
      rx={cornerRadius}
      fill={chart.cellFillForLevel?.(cell.level) ?? chart.fillForLevel(cell.level)}
    />
            {pattern ? <rect
      x={cell.x}
      y={cell.y}
      width={cellSize}
      height={cellSize}
      rx={cornerRadius}
      fill={pattern}
    /> : null}
            {isActive ? <rect
      data-slot="heatmap-active-cell"
      x={cell.x - 1}
      y={cell.y - 1}
      width={cellSize + 2}
      height={cellSize + 2}
      rx={cornerRadius + 1}
      fill="none"
      stroke={CHART_CHROME.foreground}
      strokeWidth={1.5}
    /> : null}
          </g>;
  })}
    </g>;
}
const HeatmapCells = withChartRole(HeatmapCellsImpl, {});
function HeatmapXAxisImpl({
  monthFormat,
  every = 1,
  className
}) {
  const chart = useHeatmap();
  const { columns, columnX, cellSize, mode, format } = chart;
  const monthKey = JSON.stringify(monthFormat ?? null);
  const formatter = React.useMemo(
    () => new Intl.DateTimeFormat(
      format.locale,
      monthKey === "null" ? { month: "short" } : JSON.parse(monthKey)
    ),
    [format.locale, monthKey]
  );
  const labels = [];
  if (mode === "calendar") {
    let previousMonth = null;
    let nextLabelX = Number.NEGATIVE_INFINITY;
    columns.forEach((column, i) => {
      const dates = column.bins.map((b) => b.date).filter((d) => d instanceof Date);
      const [first] = dates.sort((a, b) => a.getTime() - b.getTime());
      if (!first) {
        return;
      }
      const month = first.getFullYear() * 12 + first.getMonth();
      if (month !== previousMonth && columnX(i) >= nextLabelX) {
        const text = formatter.format(first);
        labels.push({
          anchor: "start",
          text,
          x: columnX(i)
        });
        nextLabelX = columnX(i) + text.length * 7 + 8;
      }
      previousMonth = month;
    });
  } else {
    columns.forEach((column, i) => {
      if (i % Math.max(1, every) !== 0) {
        return;
      }
      labels.push({
        anchor: "middle",
        text: column.label ?? String(i + 1),
        x: columnX(i) + cellSize / 2
      });
    });
  }
  return <g
    data-slot="heatmap-x-axis"
    className={cn("text-xs tabular-nums", className)}
  >
      {labels.map((label) => <text
    key={`${label.x}-${label.text}`}
    x={label.x}
    y={-6}
    textAnchor={label.anchor}
    fill={CHART_CHROME.label}
  >
          {label.text}
        </text>)}
    </g>;
}
const HeatmapXAxis = withChartRole(HeatmapXAxisImpl, { axis: "x" });
function HeatmapYAxisImpl({
  tickFilter,
  labelFormat = "full",
  rowOpacity,
  className
}) {
  const chart = useHeatmap();
  const filter = tickFilter ?? (chart.mode === "calendar" ? "odd" : "all");
  return <g data-slot="heatmap-y-axis" className={cn("text-xs", className)}>
      {chart.rowLabels.map((label, row) => {
    if (filter === "odd" && row % 2 === 0) {
      return null;
    }
    if (filter === "even" && row % 2 === 1) {
      return null;
    }
    const text = labelFormat === "initial" ? label.charAt(0).toLocaleUpperCase(chart.format.locale) : label;
    return <text
      key={row}
      x={-8}
      y={chart.rowY(row) + chart.cellSize / 2}
      textAnchor="end"
      dominantBaseline="central"
      fill={CHART_CHROME.label}
      opacity={rowOpacityAt(rowOpacity, row)}
    >
            {text}
          </text>;
  })}
    </g>;
}
const HeatmapYAxis = withChartRole(HeatmapYAxisImpl, { axis: "y" });
function HeatmapSeparatorImpl({
  startOffset,
  labelOffset = 0,
  showLabels = false,
  labelClassName,
  stroke,
  strokeStyle = "solid",
  strokeDasharray = "4 4",
  strokeWidth = 1,
  strokeOpacity = 1,
  gradient
}) {
  const chart = useHeatmap();
  const id = useChartId("heatmap-separator");
  const {
    columnGroups,
    columns,
    columnX,
    gap,
    margin,
    rows,
    rowY,
    cellSize,
    messages
  } = chart;
  const paint = stroke ? chartColorVar(stroke) : CHART_CHROME.grid;
  const y1 = startOffset === void 0 ? 0 : startOffset - margin.top;
  const y2 = rowY(rows - 1) + cellSize;
  const starts = columnGroups.map((group, i) => i === 0 || group !== columnGroups[i - 1] ? i : -1).filter((i) => i >= 0);
  return <g data-slot="heatmap-separator" pointerEvents="none">
      {gradient ? <defs>
          <linearGradient
    id={id}
    gradientUnits="userSpaceOnUse"
    x1={0}
    x2={0}
    y1={y1}
    y2={y2}
  >
            <stop
    offset="0"
    stopColor={paint}
    stopOpacity={(gradient.fromOpacity ?? 0) * strokeOpacity}
  />
            <stop
    offset="0.5"
    stopColor={paint}
    stopOpacity={(gradient.viaOpacity ?? 1) * strokeOpacity}
  />
            <stop
    offset="1"
    stopColor={paint}
    stopOpacity={(gradient.toOpacity ?? 0) * strokeOpacity}
  />
          </linearGradient>
        </defs> : null}
      {starts.slice(1).map((i) => {
    const x = (columnX(i - 1) + cellSize + columnX(i)) / 2;
    return <line
      key={i}
      data-mark="separator"
      x1={x}
      x2={x}
      y1={y1}
      y2={y2}
      stroke={gradient ? `url(#${id})` : paint}
      strokeOpacity={gradient ? void 0 : strokeOpacity}
      strokeWidth={strokeWidth}
      strokeDasharray={strokeStyle === "dashed" ? strokeDasharray : void 0}
    />;
  })}
      {showLabels ? starts.map((i) => {
    const date = columns[i]?.bins.find((b) => b.date)?.date;
    if (!date) {
      return null;
    }
    return <text
      key={`q-${i}`}
      x={columnX(i) + (i === 0 ? 0 : gap)}
      y={y1 + labelOffset - 6}
      className={cn("text-xs", labelClassName)}
      fill={CHART_CHROME.label}
    >
                {messages.heatmapQuarter(Math.floor(date.getMonth() / 3) + 1)}
              </text>;
  }) : null}
    </g>;
}
const HeatmapSeparator = Object.assign(
  withChartRole(HeatmapSeparatorImpl, {}),
  {
    [HEATMAP_SEPARATOR_MARK]: true
  }
);
function HeatmapTooltipImpl({
  formatLabel,
  showDelay = 0,
  hideDelay = 120,
  instant = false,
  damping = 20,
  className
}) {
  const chart = useHeatmap();
  const panelClassName = useFlowTooltipClassName(className);
  const [ready, setReady] = React.useState(showDelay <= 0);
  const hasActive = chart.active !== null;
  if (showDelay > 0 && !hasActive && ready) {
    setReady(false);
  }
  React.useEffect(() => {
    if (showDelay <= 0 || !hasActive) {
      return;
    }
    const timer = setTimeout(() => setReady(true), showDelay);
    return () => clearTimeout(timer);
  }, [hasActive, showDelay]);
  const cell = useRetained(chart.active, hideDelay);
  const reducedMotion = useReducedMotion() === true;
  if (!chart.overlay) {
    return null;
  }
  const visible = cell !== null && (ready || showDelay <= 0);
  const still = instant || damping === 0 || chart.motion.reduced || reducedMotion;
  const transition = still ? { duration: 0 } : {
    duration: chart.motion.tooltip.duration,
    ease: chart.motion.tooltip.ease
  };
  const below = cell ? cell.y < 48 : false;
  const left = cell ? chart.margin.left + cell.x + chart.cellSize / 2 : 0;
  const top = cell ? chart.margin.top + (below ? cell.y + chart.cellSize + 8 : cell.y - 8) : 0;
  return createPortal(
    <AnimatePresence>
      {visible && cell ? <motion.div
      key="heatmap-tooltip"
      data-slot="heatmap-tooltip"
      aria-hidden="true"
      initial={{ opacity: still ? 1 : 0, x: left, y: top }}
      animate={{ opacity: 1, x: left, y: top }}
      exit={{
        opacity: 0,
        transition: still ? { duration: 0 } : transition
      }}
      transition={transition}
      className={cn(
        panelClassName,
        "-translate-x-1/2 whitespace-nowrap",
        !below && "-translate-y-full"
      )}
    >
          <p className="mb-1 font-medium text-muted-foreground">{cell.label}</p>
          <p className="flex items-center gap-2">
            <span
      aria-hidden="true"
      className="size-2 shrink-0 rounded-sm"
      style={{ backgroundColor: chart.fillForLevel(cell.level) }}
    />
            <span className="font-medium tabular-nums">
              {formatLabel ? formatLabel(cell.value, cell.date, cell) : chart.valueText(cell.value)}
            </span>
            <span className="ms-auto ps-3 text-muted-foreground">
              {chart.levelText(cell.level)}
            </span>
          </p>
        </motion.div> : null}
    </AnimatePresence>,
    chart.overlay
  );
}
const HeatmapTooltip = withChartRole(HeatmapTooltipImpl, {});
function HeatmapLegendImpl({
  lessLabel,
  moreLabel,
  cellSize = 11,
  gap = 2,
  cornerRadius = 2,
  variant = "swatches",
  gradientSpan = 5,
  labelClassName,
  align = "end",
  levelStyles: stylesProp,
  levels: levelsProp,
  color = "chart-1",
  inactiveOpacity = 0.3,
  inactiveScale = 1,
  activeScale = 1,
  interactive,
  className,
  ...props
}) {
  const chart = useOptionalHeatmap();
  const messages = useFlowChartMessages();
  const format = useChartFormat();
  const id = useChartId("heatmap-legend");
  const levels = chart?.levels ?? Math.max(1, Math.round(levelsProp ?? 4));
  const styles = stylesProp ?? void 0;
  const fillFor = (level) => {
    if (chart && !stylesProp) {
      return chart.fillForLevel(level);
    }
    const style = styles?.[level];
    if (style?.color) {
      return chartColorVar(style.color);
    }
    return level <= 0 ? CHART_CHROME.track : sequentialColor(level / levels, color);
  };
  const thresholds = chart?.thresholds ?? [];
  const valueText = chart?.format.value ?? format.value;
  const rangeText = (level) => {
    if (level === 0 || !thresholds.length) {
      return "";
    }
    const low = level === 1 ? null : thresholds[level - 2];
    const high = level - 1 < thresholds.length ? thresholds[level - 1] : null;
    if (low === null && high !== null) {
      return ` (< ${valueText(high)})`;
    }
    if (high === null && low !== null) {
      return ` (\u2265 ${valueText(low)})`;
    }
    if (low !== null && high !== null) {
      return ` (${valueText(low)}\u2013${valueText(high)})`;
    }
    return "";
  };
  const live = (interactive ?? true) && chart !== null;
  const hovered = chart?.hoveredLevel ?? (chart?.active ? chart.active.level : null);
  const all = Array.from({ length: levels + 1 }, (_, level) => level);
  const labelClass = cn("text-muted-foreground text-xs", labelClassName);
  return <div
    {...props}
    data-slot="heatmap-legend"
    className={cn(
      "flex items-center gap-2",
      align === "start" && "justify-start",
      align === "center" && "justify-center",
      align === "end" && "justify-end",
      className
    )}
  >
      <span className={labelClass} aria-hidden="true">
        {lessLabel ?? messages.heatmapLess}
      </span>
      {variant === "gradient" ? <span
    role="img"
    aria-label={`${messages.heatmapLegend}: ${lessLabel ?? messages.heatmapLess} \u2013 ${moreLabel ?? messages.heatmapMore}`}
    className="block rounded-sm"
    style={{
      backgroundImage: `linear-gradient(to right, ${all.map(fillFor).join(", ")})`,
      height: cellSize,
      width: cellSize * gradientSpan
    }}
  /> : <ul
    aria-label={messages.heatmapLegend}
    className="flex items-center"
    style={{ gap }}
  >
          {all.map((level) => {
    const style = (stylesProp ?? void 0)?.[level];
    const pattern = style?.fillMode === "pattern";
    const engaged = hovered !== null;
    const isActive = hovered === level;
    let scale = 1;
    if (engaged) {
      scale = isActive ? activeScale : inactiveScale;
    }
    const chartPattern = chart && !stylesProp ? chart.patternForLevel(level) : null;
    return <li
      key={level}
      data-mark="legend-level"
      data-level={level}
      aria-label={`${messages.heatmapLevel(level, levels)}${rangeText(level)}`}
      title={`${messages.heatmapLevel(level, levels)}${rangeText(level)}`}
      onPointerEnter={live ? () => chart?.setHoveredLevel(level) : void 0}
      onPointerLeave={live ? () => chart?.setHoveredLevel(null) : void 0}
      style={{
        opacity: engaged && !isActive ? inactiveOpacity : FULL_OPACITY,
        transform: scale === NO_SCALE ? void 0 : `scale(${scale})`,
        transition: chart ? `opacity ${chart.motion.hover.duration}s` : void 0
      }}
    >
                <svg
      width={cellSize}
      height={cellSize}
      aria-hidden="true"
      className="block"
    >
                  {pattern ? <defs>
                      <ChartPattern
      id={`${id}-${level}`}
      preset={style?.pattern ?? "diagonal-up"}
      color={style?.patternColor ?? "foreground"}
      opacity={0.35}
    />
                    </defs> : null}
                  <rect
      width={cellSize}
      height={cellSize}
      rx={cornerRadius}
      fill={fillFor(level)}
    />
                  {pattern || chartPattern ? <rect
      width={cellSize}
      height={cellSize}
      rx={cornerRadius}
      fill={pattern ? `url(#${id}-${level})` : chartPattern ?? void 0}
    /> : null}
                </svg>
              </li>;
  })}
        </ul>}
      <span className={labelClass} aria-hidden="true">
        {moreLabel ?? messages.heatmapMore}
      </span>
    </div>;
}
const HeatmapLegend = withChartRole(HeatmapLegendImpl, {
  layer: "html-after"
});
export {
  HeatmapCells,
  HeatmapLegend,
  HeatmapSeparator,
  HeatmapTooltip,
  HeatmapXAxis,
  HeatmapYAxis
};
