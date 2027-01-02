"use client";
import {
  CHART_CHROME,
  ChartMessagesProvider,
  ChartPattern,
  chartColorVar,
  chartPointerExit,
  chartRoleOf,
  parseAspectRatio,
  sequentialColor,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMotion,
  useRevealProgress
} from "../chart";
import {
  estimateLabelWidth,
  FlowChartFrame,
  splitFlowChildren,
  useFlowChartMessages
} from "../flow-chart";
import * as React from "react";
import {
  evenHeatmapThresholds,
  getHeatmapLevel,
  HEATMAP_SEPARATOR_MARK,
  heatmapCalendarRow
} from "./heatmap-calendar";
import {
  buildHeatmapCalendar,
  buildHeatmapRowOpacity,
  evenHeatmapThresholds as evenHeatmapThresholds2,
  getHeatmapLevel as getHeatmapLevel2,
  HEATMAP_SEPARATOR_MARK as HEATMAP_SEPARATOR_MARK2,
  heatmapCalendarRow as heatmapCalendarRow2
} from "./heatmap-calendar";
const HeatmapContext = React.createContext(null);
function useHeatmap() {
  const value = React.useContext(HeatmapContext);
  if (!value) {
    throw new Error("useHeatmap must be used inside HeatmapChart.");
  }
  return value;
}
function useOptionalHeatmap() {
  return React.useContext(HeatmapContext);
}
const REFERENCE_SUNDAY = new Date(2026, 0, 4);
function columnDate(column) {
  return column.bins.find((b) => b.date instanceof Date)?.date;
}
function HeatmapChart({ messages, ...props }) {
  return <ChartMessagesProvider messages={messages}>
      <HeatmapChartPlot {...props} />
    </ChartMessagesProvider>;
}
function HeatmapChartPlot({
  data,
  mode: modeProp,
  rowLabels: rowLabelsProp,
  xDomain,
  sizingColumnCount,
  layout = "fluid",
  margin: marginProp,
  binSize = 0,
  gap = 2,
  color = "chart-1",
  bins,
  levels: levelsProp,
  levelStyles,
  height,
  aspectRatio = "3 / 1",
  animationDuration,
  enterStaggerScale = 1,
  animate = true,
  columnSeparators,
  weekStartDay = 0,
  hoveredCell,
  onHoverChange,
  interactive = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  valueFormat,
  formatValue,
  xFormat,
  formatX,
  locale,
  children,
  ...props
}) {
  const chartId = useChartId("heatmap");
  const containerRef = React.useRef(null);
  const [overlay, setOverlay] = React.useState(null);
  const messages = useFlowChartMessages();
  const format = useChartFormat({
    formatValue,
    formatX,
    locale,
    valueFormat,
    xFormat
  });
  const motion = useChartMotion({ revealMs: animationDuration });
  const ratio = parseAspectRatio(aspectRatio);
  const dims = useChartDimensions(
    containerRef,
    layout === "fluid" ? { height: 1 } : { aspectRatio: ratio, height }
  );
  const { width } = dims;
  const mode = modeProp ?? (data.some((c) => c.bins.some((b) => b.date instanceof Date)) ? "calendar" : "grid");
  const { before, after, svg, elements } = splitFlowChildren(children);
  const hasX = elements.some((el) => chartRoleOf(el)?.axis === "x");
  const hasY = elements.some((el) => chartRoleOf(el)?.axis === "y");
  const separatorElement = elements.find(
    (el) => el.type?.[HEATMAP_SEPARATOR_MARK] === true
  );
  const separator = separatorElement ? separatorElement.props : columnSeparators;
  const columns = React.useMemo(() => {
    if (!xDomain || mode !== "calendar") {
      return data;
    }
    const [from, to] = xDomain.map((d) => d.getTime());
    return data.filter(
      (c) => c.bins.some(
        (b) => b.date && b.date.getTime() >= from && b.date.getTime() <= to
      )
    );
  }, [data, xDomain, mode]);
  const rows = mode === "calendar" ? 7 : Math.max(
    rowLabelsProp?.length ?? 0,
    ...columns.flatMap((c) => c.bins.map((b) => b.bin + 1)),
    1
  );
  const rowLabels = React.useMemo(() => {
    if (mode === "grid") {
      return Array.from(
        { length: rows },
        (_, r) => rowLabelsProp?.[r] ?? String(r + 1)
      );
    }
    const weekday = new Intl.DateTimeFormat(format.locale, {
      weekday: "short"
    });
    return Array.from({ length: 7 }, (_, r) => {
      const day = new Date(REFERENCE_SUNDAY);
      day.setDate(REFERENCE_SUNDAY.getDate() + (r + weekStartDay) % 7);
      return weekday.format(day);
    });
  }, [mode, rows, rowLabelsProp, format.locale, weekStartDay]);
  const columnGroups = React.useMemo(() => {
    if (!separator) {
      return columns.map(() => 0);
    }
    if ((separator.groupBy ?? "every") === "every") {
      const every = Math.max(1, Math.round(separator.every ?? columns.length));
      return columns.map((_, i) => Math.floor(i / every));
    }
    let group = 0;
    let previous = null;
    return columns.map((column) => {
      const date = columnDate(column);
      const key = date ? date.getFullYear() * 4 + Math.floor(date.getMonth() / 3) : previous;
      if (previous !== null && key !== null && key !== previous) {
        group += 1;
      }
      if (key !== null) {
        previous = key;
      }
      return group;
    });
  }, [separator, columns]);
  const groupCount = (columnGroups.at(-1) ?? 0) + 1;
  const spacing = separator ? Math.max(0, separator.spacing ?? 0) : 0;
  const yLabelWidth = hasY ? Math.max(...rowLabels.map(estimateLabelWidth), 0) + 8 : 0;
  const margin = {
    bottom: marginProp?.bottom ?? 2,
    left: marginProp?.left ?? (hasY ? yLabelWidth : 2),
    right: marginProp?.right ?? 2,
    top: marginProp?.top ?? (hasX ? 20 : 2)
  };
  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const sizingColumns = Math.max(1, sizingColumnCount ?? columns.length);
  const fitWidth = (innerWidth - gap * (sizingColumns - 1) - spacing * (groupCount - 1)) / sizingColumns;
  const fluid = layout === "fluid";
  const fitHeight = (dims.height - margin.top - margin.bottom - gap * (rows - 1)) / rows;
  let cellSize = Math.max(2, Math.min(fitWidth, fitHeight));
  if (binSize > 0) {
    cellSize = binSize;
  } else if (fluid) {
    cellSize = Math.max(2, Math.min(32, fitWidth));
  }
  const measuredHeight = fluid ? margin.top + rows * cellSize + (rows - 1) * gap + margin.bottom : dims.height;
  const innerHeight = Math.max(0, measuredHeight - margin.top - margin.bottom);
  const columnX = React.useCallback(
    (column) => column * (cellSize + gap) + (columnGroups[column] ?? 0) * spacing,
    [cellSize, gap, columnGroups, spacing]
  );
  const rowY = React.useCallback(
    (row) => row * (cellSize + gap),
    [cellSize, gap]
  );
  const maxValue = Math.max(
    0,
    ...columns.flatMap((c) => c.bins.map((b) => b.count ?? 0))
  );
  const levels = Math.max(
    1,
    Math.round(levelsProp ?? (bins ? bins.length + 1 : 4))
  );
  const thresholds = React.useMemo(
    () => bins ? [...bins].sort((a, b) => a - b) : evenHeatmapThresholds(maxValue, levels),
    [bins, maxValue, levels]
  );
  const cells = React.useMemo(() => {
    const out = [];
    columns.forEach((column, i) => {
      for (const bin of column.bins) {
        let row = bin.bin;
        if (mode === "calendar") {
          row = bin.date ? heatmapCalendarRow(bin.date, weekStartDay) : (bin.bin - weekStartDay + 7) % 7;
        }
        if (row < 0 || row >= rows) {
          continue;
        }
        const label = mode === "calendar" && bin.date ? format.xLong(bin.date) : bin.label ?? `${rowLabels[row] ?? row + 1}, ${column.label ?? i + 1}`;
        out.push({
          column: i,
          date: bin.date,
          key: `${i}:${row}`,
          label,
          level: getHeatmapLevel(bin.count, thresholds),
          row,
          value: bin.count,
          x: columnX(i),
          y: rowY(row)
        });
      }
    });
    return out;
  }, [
    columns,
    mode,
    weekStartDay,
    rows,
    format,
    rowLabels,
    columnX,
    rowY,
    thresholds
  ]);
  const cellIndex = React.useMemo(
    () => new Map(cells.map((c) => [c.key, c])),
    [cells]
  );
  const fillForLevel = React.useCallback(
    (level) => {
      const style = levelStyles?.[level];
      if (style?.color) {
        return chartColorVar(style.color);
      }
      if (level <= 0) {
        return CHART_CHROME.track;
      }
      return sequentialColor(level / levels, color);
    },
    [levelStyles, levels, color]
  );
  const cellFillForLevel = React.useCallback(
    (level) => levelStyles?.[level]?.fill ?? fillForLevel(level),
    [levelStyles, fillForLevel]
  );
  const patternForLevel = React.useCallback(
    (level) => levelStyles?.[level]?.fillMode === "pattern" ? `url(#${chartId}-level-${level})` : null,
    [levelStyles, chartId]
  );
  const levelText = React.useCallback(
    (level) => messages.heatmapLevel(level, levels),
    [messages, levels]
  );
  const valueText = React.useCallback(
    (value) => value === null ? messages.heatmapNoValue : format.value(value),
    [messages, format]
  );
  const describeCell = React.useCallback(
    (cell) => messages.heatmapCell(
      cell.label,
      valueText(cell.value),
      levelText(cell.level)
    ),
    [messages, valueText, levelText]
  );
  const [innerActive, setInnerActive] = React.useState(null);
  let active = null;
  if (hoveredCell === void 0) {
    active = innerActive ? cellIndex.get(innerActive.key) ?? null : null;
  } else if (hoveredCell) {
    active = cellIndex.get(`${hoveredCell.column}:${hoveredCell.row}`) ?? null;
  }
  const setActive = React.useCallback(
    (cell) => {
      if (hoveredCell === void 0) {
        setInnerActive(cell);
      }
      onHoverChange?.(cell);
    },
    [hoveredCell, onHoverChange]
  );
  const [hoveredLevel, setHoveredLevel] = React.useState(null);
  const revealProgress = useRevealProgress(
    motion.reveal,
    status === "ready" && animate
  );
  const onPlotKeyDown = (event) => {
    const next = nextHeatmapCell(
      event.key,
      active,
      cells,
      cellIndex,
      columns.length,
      rows
    );
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    setActive(next);
  };
  const context = {
    active,
    cellFillForLevel,
    cellSize,
    cells,
    chartId,
    columnGroups,
    columns,
    columnX,
    describeCell,
    enterStaggerScale,
    fillForLevel,
    format,
    gap,
    height: measuredHeight,
    hoveredLevel,
    innerHeight,
    innerWidth,
    interactive,
    levels,
    levelText,
    margin,
    messages,
    mode,
    motion,
    overlay,
    patternForLevel,
    revealProgress,
    rowLabels,
    rows,
    rowY,
    setActive,
    setHoveredLevel,
    thresholds,
    valueText,
    weekStartDay,
    width
  };
  let sizeStyle = { height: measuredHeight };
  if (layout !== "fluid") {
    sizeStyle = height === void 0 ? { aspectRatio } : { height };
  }
  return <HeatmapContext.Provider value={context}>
      <FlowChartFrame
    {...props}
    name="heatmap-chart"
    status={status}
    onRetry={onRetry}
    loadingLabel={loadingLabel}
    skeleton="grid"
    summary={summary}
    interactive={interactive}
    hasItems={cells.length > 0}
    keyboardHint={messages.heatmapKeyboardHint}
    announcement={active ? describeCell(active) : ""}
    onPlotKeyDown={onPlotKeyDown}
    onPlotBlur={() => setActive(null)}
    containerRef={containerRef}
    onOverlay={setOverlay}
    sizeStyle={sizeStyle}
    width={width}
    height={measuredHeight}
    before={before}
    after={after}
    svg={<g
      transform={`translate(${margin.left},${margin.top})`}
      {...chartPointerExit(
        interactive ? () => setActive(null) : void 0
      )}
    >
            <defs>
              {levelStyles?.map(
      (style, level) => style?.fillMode === "pattern" ? <ChartPattern
        key={level}
        id={`${chartId}-level-${level}`}
        preset={style.pattern ?? "diagonal-up"}
        color={style.patternColor ?? "foreground"}
        opacity={0.35}
      /> : null
    )}
            </defs>
            {svg}
          </g>}
  />
    </HeatmapContext.Provider>;
}
function nextHeatmapCell(key, current, cells, index, columnCount, rowCount) {
  const navigation = [
    "ArrowRight",
    "ArrowLeft",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "Escape"
  ];
  if (!(navigation.includes(key) && cells.length)) {
    return;
  }
  if (key === "Escape") {
    return null;
  }
  if (!current) {
    const ordered = [...cells].sort(
      (a, b) => a.column - b.column || a.row - b.row
    );
    return key === "End" ? ordered.at(-1) : ordered[0];
  }
  const scan = (dc, dr) => {
    let c = current.column + dc;
    let r = current.row + dr;
    while (c >= 0 && c < columnCount && r >= 0 && r < rowCount) {
      const cell = index.get(`${c}:${r}`);
      if (cell) {
        return cell;
      }
      c += dc;
      r += dr;
    }
    return current;
  };
  if (key === "ArrowRight") {
    return scan(1, 0);
  }
  if (key === "ArrowLeft") {
    return scan(-1, 0);
  }
  if (key === "ArrowDown") {
    return scan(0, 1);
  }
  if (key === "ArrowUp") {
    return scan(0, -1);
  }
  const inRow = cells.filter((c) => c.row === current.row).sort((a, b) => a.column - b.column);
  return key === "Home" ? inRow[0] : inRow.at(-1);
}
import {
  HeatmapCells,
  HeatmapLegend,
  HeatmapSeparator,
  HeatmapTooltip,
  HeatmapXAxis,
  HeatmapYAxis
} from "./heatmap-parts";
var stdin_default = HeatmapChart;
export {
  HEATMAP_SEPARATOR_MARK2 as HEATMAP_SEPARATOR_MARK,
  HeatmapCells,
  HeatmapChart,
  HeatmapLegend,
  HeatmapSeparator,
  HeatmapTooltip,
  HeatmapXAxis,
  HeatmapYAxis,
  buildHeatmapCalendar,
  buildHeatmapRowOpacity,
  stdin_default as default,
  evenHeatmapThresholds2 as evenHeatmapThresholds,
  getHeatmapLevel2 as getHeatmapLevel,
  heatmapCalendarRow2 as heatmapCalendarRow,
  nextHeatmapCell,
  useHeatmap,
  useOptionalHeatmap
};
