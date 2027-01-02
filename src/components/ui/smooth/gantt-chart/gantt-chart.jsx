"use client";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartMessagesProvider,
  ChartState,
  ChartSummary,
  flattenChartChildren,
  nextIndexForKey,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartLocale,
  useChartMotion,
  useRevealProgress,
  useTweenedNumbers
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { MotionConfig, useReducedMotion } from "framer-motion";
import * as React from "react";
import {
  GanttLayerProvider,
  GanttProvider,
  GanttRowProvider,
  isGanttPart
} from "./gantt-context";
import { GanttFillDefs, ganttKinds, resolveGanttPaint } from "./gantt-fill";
import {
  ganttLocaleWeekStart,
  useMergedRefs
} from "./gantt-locale";
import { useGanttMessages } from "./gantt-messages";
import {
  GANTT_SCALE_NAMES,
  ganttDateAt,
  ganttScaleViewport,
  ganttSegmentProgress,
  ganttZoomRange,
  normalizeGanttRows,
  parseGanttDate
} from "./gantt-scale";
const LONG_DATE = {
  day: "numeric",
  month: "short",
  year: "numeric"
};
function readRegion(element) {
  const reader = element.type.ganttRegion;
  return reader ? reader(element.props) : null;
}
function readLabelsWidth(element) {
  const reader = element.type.ganttLabelsWidth;
  return reader ? reader(element.props) : null;
}
function useControllable(value, defaultValue, onChange) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value === void 0 ? inner : value;
  const set = React.useCallback(
    (next) => {
      if (value === void 0) {
        setInner(next);
      }
      onChange?.(next);
    },
    [value, onChange]
  );
  return [current, set];
}
const dateFormats = /* @__PURE__ */ new Map();
function dateFormatFor(locale, options) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let formatter = dateFormats.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    dateFormats.set(key, formatter);
  }
  return formatter;
}
function dayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}
const unsubscribeFromNothing = () => void 0;
const subscribeToNothing = () => unsubscribeFromNothing;
const readLocalDayKey = () => dayKey(/* @__PURE__ */ new Date());
const readServerDayKey = () => null;
function useLocalToday(fixed) {
  const fixedDate = React.useMemo(() => parseGanttDate(fixed ?? null), [fixed]);
  const localKey = React.useSyncExternalStore(
    subscribeToNothing,
    readLocalDayKey,
    readServerDayKey
  );
  const key = fixedDate ? dayKey(fixedDate) : localKey ?? "";
  return React.useMemo(() => {
    if (!key) {
      return null;
    }
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month, day);
  }, [key]);
}
function GanttChart({
  messages,
  ...props
}) {
  return <ChartMessagesProvider messages={messages}>
      <GanttChartPlot {...props} />
    </ChartMessagesProvider>;
}
function GanttChartPlot({
  data,
  config = {},
  defs,
  today: todayProp,
  scale: scaleProp,
  defaultScale = "month",
  onScaleChange,
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  scales = GANTT_SCALE_NAMES,
  rowHeight = 44,
  barHeight = 20,
  highlightedKind = null,
  animate = true,
  bodyHeight,
  bodyRef,
  rowWindow: rowWindowProp,
  pannable = true,
  selected: selectedProp,
  defaultSelected = null,
  onSelectedChange,
  selectable = true,
  weekStartsOn: weekStartsOnProp,
  locale: localeProp,
  idKey,
  nameKey,
  startKey,
  endKey,
  segmentsKey,
  progressKey,
  dependenciesKey,
  parentKey,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  className,
  children,
  "aria-label": ariaLabel,
  ...props
}) {
  const messages = useGanttMessages();
  const locale = useChartLocale(localeProp);
  const weekStartsOn = weekStartsOnProp ?? ganttLocaleWeekStart(locale);
  const format = useChartFormat({ locale });
  const chartMotion = useChartMotion();
  const reducedMotion = useReducedMotion() === true;
  const motion = React.useMemo(
    () => reducedMotion && !chartMotion.reduced ? { ...chartMotion, reduced: true } : chartMotion,
    [chartMotion, reducedMotion]
  );
  const chartId = useChartId("gantt");
  const today = useLocalToday(todayProp);
  const containerRef = React.useRef(null);
  const gridRef = React.useRef(null);
  const scrollRef = React.useRef(null);
  const mergedBodyRef = useMergedRefs(scrollRef, bodyRef);
  const { width } = useChartDimensions(containerRef, { height: 1 });
  const [scale, setScaleState] = useControllable(
    scaleProp,
    defaultScale,
    onScaleChange
  );
  const [revealed, setRevealedState] = useControllable(
    revealedProp,
    defaultRevealed,
    onRevealedChange
  );
  const [selected, setSelected] = useControllable(
    selectedProp,
    defaultSelected,
    onSelectedChange
  );
  const [custom, setCustom] = React.useState(null);
  const [instant, setInstant] = React.useState(false);
  const [hover, setHover] = React.useState(null);
  const [active, setActive] = React.useState(null);
  const [connect, setConnect] = React.useState(null);
  const fieldKeys = {
    dependenciesKey,
    endKey,
    idKey,
    nameKey,
    parentKey,
    progressKey,
    segmentsKey,
    startKey
  };
  const _fieldKey = JSON.stringify(fieldKeys);
  const rows = React.useMemo(
    () => today ? normalizeGanttRows(data, today, fieldKeys) : [],
    [data, today, fieldKeys]
  );
  const rowById = React.useMemo(
    () => new Map(rows.map((r) => [r.id, r])),
    [rows]
  );
  const kinds = React.useMemo(
    () => ganttKinds(
      config,
      rows.flatMap((r) => r.segments.map((s) => s.kind))
    ),
    [config, rows]
  );
  const paintFor = React.useCallback(
    (kind) => resolveGanttPaint(config, kinds, kind, chartId),
    [config, kinds, chartId]
  );
  const elements = flattenChartChildren(children);
  const parts = elements.filter(isGanttPart);
  const others = elements.filter((el) => !isGanttPart(el));
  let topHeight = 0;
  let bottomHeight = 0;
  let labelsWidth = 0;
  for (const el of parts) {
    const region = readRegion(el);
    if (region?.region === "axis-top") {
      topHeight = Math.max(topHeight, region.height);
    }
    if (region?.region === "axis-bottom") {
      bottomHeight = Math.max(bottomHeight, region.height);
    }
    const w = readLabelsWidth(el);
    if (w !== null) {
      labelsWidth = Math.max(labelsWidth, w);
    }
  }
  const hasDatePill = parts.some((el) => {
    const reader = el.type.ganttDatePill;
    return reader ? reader(el.props) : false;
  });
  labelsWidth = Math.min(labelsWidth, Math.max(0, width - 120));
  const plotWidth = Math.max(0, width - labelsWidth);
  const base = React.useMemo(
    () => today ? ganttScaleViewport(scale, revealed, today) : { end: 28, start: 0 },
    [scale, revealed, today]
  );
  const bounds = React.useMemo(() => {
    let lo = Math.min(0, base.start);
    let hi = Math.max(0, base.end);
    for (const r of rows) {
      if (!r.segments.length) {
        continue;
      }
      lo = Math.min(lo, r.startDay);
      if (Number.isFinite(r.endDay)) {
        hi = Math.max(hi, r.endDay);
      } else {
        hi = Math.max(hi, r.startDay + 1);
      }
    }
    return { hi: hi + 7, lo: lo - 7 };
  }, [rows, base]);
  const clampView = React.useCallback(
    (v) => {
      const span2 = v.end - v.start;
      const a = bounds.lo;
      const b = bounds.hi - span2;
      const start = Math.min(Math.max(v.start, Math.min(a, b)), Math.max(a, b));
      return { end: start + span2, start };
    },
    [bounds]
  );
  const target = custom ?? base;
  const tweened = useTweenedNumbers(
    [target.start, target.end],
    instant ? { ...motion.replace, duration: 0 } : motion.replace
  );
  const view = React.useMemo(
    () => ({
      end: tweened[1] ?? target.end,
      start: tweened[0] ?? target.start
    }),
    [tweened, target]
  );
  const viewRef = React.useRef(view);
  React.useLayoutEffect(() => {
    viewRef.current = view;
  }, [view]);
  const span = Math.max(1e-6, view.end - view.start);
  const dayWidth = plotWidth / span;
  const x = React.useCallback(
    (day) => (day - view.start) / span * plotWidth,
    [view.start, span, plotWidth]
  );
  const horizon = React.useMemo(
    () => ({ end: Math.ceil(view.end) + 2, start: Math.floor(view.start) - 2 }),
    [view.start, view.end]
  );
  const setScale = React.useCallback(
    (next) => {
      setCustom(null);
      setInstant(false);
      setScaleState(next);
    },
    [setScaleState]
  );
  const setRevealed = React.useCallback(
    (next) => {
      setCustom(null);
      setInstant(false);
      setRevealedState(next);
    },
    [setRevealedState]
  );
  const resetView = React.useCallback(() => {
    setCustom(null);
    setInstant(false);
  }, []);
  const moveTo = React.useCallback(
    (next, gesture) => {
      setInstant(gesture);
      setCustom(clampView(next));
    },
    [clampView]
  );
  const panBy = React.useCallback(
    (days) => {
      if (!pannable) {
        return;
      }
      moveTo({ end: view.end + days, start: view.start + days }, true);
    },
    [pannable, moveTo, view]
  );
  const rowWindow = React.useMemo(() => {
    const start = Math.max(0, Math.min(rows.length, rowWindowProp?.start ?? 0));
    const end = Math.max(
      start,
      Math.min(rows.length, rowWindowProp?.end ?? rows.length)
    );
    return { end, start };
  }, [rows.length, rowWindowProp?.start, rowWindowProp?.end]);
  const rowsHeight = rows.length * rowHeight;
  const revealProgress = useRevealProgress(
    motion.reveal,
    animate && status === "ready" && today !== null
  );
  const rowProgress = React.useCallback(
    (index) => {
      if (revealProgress >= 1) {
        return 1;
      }
      const k = Math.min(10, Math.max(0, index - rowWindow.start));
      return Math.min(1, Math.max(0, (revealProgress - 0.05 * k) / 0.5));
    },
    [revealProgress, rowWindow.start]
  );
  const formatDate = React.useCallback(
    (date, options = { day: "numeric", month: "short" }) => dateFormatFor(locale, options).format(date),
    [locale]
  );
  const segmentEdges = React.useCallback(
    (row, segment, gap = 3) => {
      const prev = row.segments[segment.index - 1];
      const next = row.segments[segment.index + 1];
      const x0 = x(segment.startDay) + (prev && prev.endDay === segment.startDay ? gap / 2 : 0);
      const x1 = Number.isFinite(segment.endDay) ? x(segment.endDay) - (next && next.startDay === segment.endDay ? gap / 2 : 0) : Math.max(plotWidth, x(segment.startDay)) + 48;
      return { x0, x1: Math.max(x0 + 1, x1) };
    },
    [x, plotWidth]
  );
  const dateAt = React.useCallback(
    (day) => today ? ganttDateAt(day, today) : /* @__PURE__ */ new Date(),
    [today]
  );
  const context = today ? {
    active,
    barHeight,
    chartId,
    config,
    connect,
    dateAt,
    dayWidth,
    descriptionId: (index) => `${chartId}-desc-${index}`,
    format,
    formatDate,
    hasDatePill,
    highlightedKind,
    horizon,
    hover,
    kinds,
    labelsWidth,
    messages,
    motion,
    paintFor,
    panBy,
    pannable,
    plotWidth,
    resetView,
    revealed,
    revealProgress,
    rowById,
    rowClipId: (index) => `${chartId}-row-${index}`,
    rowHeight,
    rowProgress,
    rows,
    rowsHeight,
    rowWindow,
    scale,
    scales,
    segmentEdges,
    selectable,
    selected,
    setConnect,
    setHover,
    setRevealed,
    setScale,
    setSelected,
    targetDayWidth: plotWidth / Math.max(1e-6, target.end - target.start),
    today,
    view,
    viewMoved: custom !== null,
    weekStartsOn,
    x
  } : null;
  const drag = React.useRef(null);
  const suppressClick = React.useRef(false);
  const pointFromEvent = (event) => {
    const grid = gridRef.current;
    if (!grid) {
      return null;
    }
    const rect = grid.getBoundingClientRect();
    return {
      px: event.clientX - rect.left - labelsWidth,
      py: event.clientY - rect.top
    };
  };
  const onPointerMove = (event) => {
    const point = pointFromEvent(event);
    if (!point) {
      return;
    }
    const d = drag.current;
    if (d && d.id === event.pointerId) {
      const dx = event.clientX - d.x;
      if (Math.abs(dx) > 3) {
        d.moved = true;
      }
      if (d.moved && dayWidth > 0) {
        moveTo(
          {
            end: d.view.end - dx / dayWidth,
            start: d.view.start - dx / dayWidth
          },
          true
        );
      }
    }
    const row = Math.floor(point.py / rowHeight);
    if (point.px < 0 || point.px > plotWidth || row < 0 || row >= rows.length) {
      if (hover) {
        setHover(null);
      }
      return;
    }
    setHover({
      day: view.start + point.px / Math.max(dayWidth, 1e-6),
      row,
      x: point.px
    });
  };
  const onPointerDown = (event) => {
    if (!pannable || event.button !== 0) {
      return;
    }
    if (event.target.closest?.("[data-gantt-control]")) {
      return;
    }
    const point = pointFromEvent(event);
    if (!point || point.px < 0) {
      return;
    }
    drag.current = {
      id: event.pointerId,
      moved: false,
      view: viewRef.current,
      x: event.clientX
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };
  const endDrag = (event) => {
    const cancelled = event.type === "pointercancel";
    if (cancelled || event.pointerType === "touch") {
      setHover(null);
    }
    const d = drag.current;
    if (d && d.id === event.pointerId) {
      suppressClick.current = d.moved && !cancelled;
      drag.current = null;
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
  };
  const onClickCapture = (event) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      event.stopPropagation();
      event.preventDefault();
    }
  };
  const onClick = (event) => {
    if (!event.target.closest?.("[data-gantt-bar]")) {
      setSelected(null);
    }
  };
  const wheelState = React.useRef({ dayWidth, labelsWidth, moveTo, pannable });
  React.useLayoutEffect(() => {
    wheelState.current = { dayWidth, labelsWidth, moveTo, pannable };
  }, [pannable, dayWidth, labelsWidth, moveTo]);
  React.useEffect(() => {
    const grid = gridRef.current;
    if (!grid) {
      return;
    }
    const onWheel = (event) => {
      const s = wheelState.current;
      if (!s.pannable || s.dayWidth <= 0) {
        return;
      }
      const v = viewRef.current;
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
        const rect = grid.getBoundingClientRect();
        const pivot = v.start + (event.clientX - rect.left - s.labelsWidth) / s.dayWidth;
        const factor = Math.exp(
          Math.max(-0.5, Math.min(0.5, event.deltaY * 0.01))
        );
        s.moveTo(ganttZoomRange(v, factor, pivot), true);
        return;
      }
      let horizontal = event.shiftKey ? event.deltaY : 0;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        horizontal = event.deltaX;
      }
      if (!horizontal) {
        return;
      }
      event.preventDefault();
      const days = horizontal / s.dayWidth;
      s.moveTo({ end: v.end + days, start: v.start + days }, true);
    };
    grid.addEventListener("wheel", onWheel, { passive: false });
    return () => grid.removeEventListener("wheel", onWheel);
  }, []);
  const keepInView = (rowIndex, segmentIndex) => {
    const scroller = scrollRef.current;
    if (scroller && bodyHeight !== void 0) {
      const top = rowIndex * rowHeight;
      if (top < scroller.scrollTop) {
        scroller.scrollTop = top;
      } else if (top + rowHeight > scroller.scrollTop + bodyHeight) {
        scroller.scrollTop = top + rowHeight - bodyHeight;
      }
    }
    const segment = rows[rowIndex]?.segments[segmentIndex];
    if (!(segment && pannable)) {
      return;
    }
    const v = viewRef.current;
    const end = Number.isFinite(segment.endDay) ? segment.endDay : segment.startDay + 1;
    if (end <= v.start || segment.startDay >= v.end) {
      const lead = (v.end - v.start) * 0.15;
      moveTo(
        {
          end: segment.startDay - lead + (v.end - v.start),
          start: segment.startDay - lead
        },
        false
      );
    }
  };
  const onKeyDown = (event) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    const v = viewRef.current;
    if (pannable && event.shiftKey && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      panBy(event.key === "ArrowLeft" ? -7 : 7);
      return;
    }
    if (pannable && (event.key === "PageUp" || event.key === "PageDown")) {
      event.preventDefault();
      panBy((event.key === "PageUp" ? -1 : 1) * (v.end - v.start));
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      if (!rows.length) {
        return;
      }
      event.preventDefault();
      const current = active ?? { row: 0, segment: 0 };
      const count = rows[current.row]?.segments.length ?? 0;
      const next2 = active ? Math.max(
        0,
        Math.min(
          count - 1,
          current.segment + (event.key === "ArrowRight" ? 1 : -1)
        )
      ) : 0;
      setActive({ row: current.row, segment: Math.max(0, next2) });
      keepInView(current.row, next2);
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && active) {
      event.preventDefault();
      const row = rows[active.row];
      if (selectable && row?.segments[active.segment]) {
        setSelected({ rowId: row.id, segment: active.segment });
      }
      return;
    }
    if (event.key === "Escape" && selected) {
      event.preventDefault();
      setSelected(null);
      return;
    }
    const next = nextIndexForKey(
      event.key,
      active?.row ?? null,
      rows.length,
      "vertical"
    );
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    if (next === null) {
      setActive(null);
      return;
    }
    const segment = Math.min(
      active?.segment ?? 0,
      Math.max(0, (rows[next]?.segments.length ?? 1) - 1)
    );
    setActive({ row: next, segment });
    keepInView(next, segment);
  };
  const percent = React.useMemo(
    () => new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
      style: "percent"
    }),
    [locale]
  );
  const describeSegment = React.useCallback(
    (row, segment) => {
      if (!(segment && today)) {
        return row.name;
      }
      const start = formatDate(segment.start, LONG_DATE);
      const end = Number.isFinite(segment.endDay) ? formatDate(ganttDateAt(segment.endDay - 1, today), LONG_DATE) : messages.ganttOngoing;
      const progress = ganttSegmentProgress(row, segment);
      const isSelected = selected?.rowId === row.id && selected.segment === segment.index;
      const kindLabel = segment.kind ? paintFor(segment.kind).label : void 0;
      return messages.ganttTask({
        kind: kindLabel,
        name: row.name,
        progress: progress === void 0 ? void 0 : messages.ganttProgress(percent.format(progress)),
        range: messages.ganttRange(start, end),
        selected: isSelected
      });
    },
    [today, formatDate, messages, selected, paintFor, percent]
  );
  const announcement = active && rows[active.row] ? describeSegment(
    rows[active.row],
    rows[active.row].segments[active.segment]
  ) : "";
  const successors = React.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const r of rows) {
      for (const dep of r.dependencies) {
        if (dep.id === r.id) {
          continue;
        }
        const list2 = map.get(dep.id) ?? [];
        list2.push(r.name);
        map.set(dep.id, list2);
      }
    }
    return map;
  }, [rows]);
  const list = React.useMemo(
    () => new Intl.ListFormat(locale, { type: "conjunction" }),
    [locale]
  );
  const descriptionOf = (row) => {
    const before = row.dependencies.filter((d) => d.id !== row.id).map((d) => rowById.get(d.id)?.name).filter((n) => Boolean(n));
    const after = successors.get(row.id) ?? [];
    return [
      before.length ? messages.ganttDependsOn(list.format(before)) : "",
      after.length ? messages.ganttBlocks(list.format(after)) : ""
    ].filter(Boolean).join(" ");
  };
  const layer = (name) => <GanttLayerProvider value={name}>
      {parts.map((el, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: parts are the root's children in their given order.
    <React.Fragment key={i}>{el}</React.Fragment>
  ))}
    </GanttLayerProvider>;
  const visibleBody = bodyHeight === void 0 ? Math.max(rowsHeight, rowHeight) : Math.min(bodyHeight, Math.max(rowsHeight, rowHeight));
  const stateHeight = topHeight + (bodyHeight ?? Math.max(4, rows.length || data.length) * rowHeight) + bottomHeight;
  const tree = rows.some((r) => r.level > 1);
  const label = ariaLabel ?? messages.ganttTasks;
  const summaryId = `${chartId}-summary`;
  const hintId = `${chartId}-hint`;
  const activeCellId = active ? `${chartId}-cell-${active.row}` : void 0;
  let content;
  if (status !== "ready") {
    content = <div style={{ height: stateHeight }}>
        <ChartState
      status={status}
      onRetry={onRetry}
      aria-label={status === "loading" ? loadingLabel : void 0}
    />
      </div>;
  } else if (context) {
    content = <GanttProvider value={context}>
        {topHeight > 0 ? <div
      data-slot="gantt-axis-top"
      className="relative"
      style={{ height: topHeight, marginLeft: labelsWidth }}
    >
            {layer("axis-top")}
          </div> : null}
        <div
      ref={mergedBodyRef}
      data-slot="gantt-body"
      className={cn(
        "relative",
        bodyHeight !== void 0 && "overflow-y-auto overscroll-contain"
      )}
      style={{ maxHeight: bodyHeight }}
    >
          <div
      ref={gridRef}
      role={tree ? "treegrid" : "grid"}
      aria-label={label}
      aria-rowcount={rows.length}
      aria-colcount={2}
      aria-describedby={[summary ? summaryId : null, hintId].filter(Boolean).join(" ")}
      aria-activedescendant={activeCellId}
      aria-multiselectable={false}
      tabIndex={rows.length ? 0 : void 0}
      onKeyDown={onKeyDown}
      onBlur={() => setActive(null)}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={() => setHover(null)}
      onClickCapture={onClickCapture}
      onClick={onClick}
      className={cn(
        "relative select-none rounded-md",
        pannable && "cursor-grab active:cursor-grabbing",
        CHART_FOCUS_RING
      )}
      style={{
        height: Math.max(rowsHeight, rowHeight),
        touchAction: pannable ? "pan-y" : void 0
      }}
    >
            <svg
      data-slot="gantt-background"
      aria-hidden="true"
      width={plotWidth}
      height={Math.max(rowsHeight, rowHeight)}
      className="pointer-events-none absolute top-0 block"
      style={{ left: labelsWidth }}
    >
              <GanttFillDefs config={config} kinds={kinds} idPrefix={chartId} />
              {defs ? <defs data-slot="gantt-defs">{defs}</defs> : null}
              <rect
      data-slot="gantt-plot"
      x={0}
      y={0}
      width={plotWidth}
      height={Math.max(rowsHeight, rowHeight)}
      fill="none"
    />
              {layer("background")}
            </svg>
            {rows.slice(rowWindow.start, rowWindow.end).map((row) => {
      const description = descriptionOf(row);
      const rowSelected = selected?.rowId === row.id;
      const progress = rowProgress(row.index);
      return (
        // biome-ignore lint/a11y/useFocusableInteractive: the grid owns focus and points at cells with aria-activedescendant.
        <div
          key={row.id}
          role="row"
          aria-rowindex={row.index + 1}
          aria-level={tree ? row.level : void 0}
          aria-selected={selectable ? rowSelected : void 0}
          data-row={row.index}
          className="absolute inset-x-0 flex"
          style={{ height: rowHeight, top: row.index * rowHeight }}
        >
                  <GanttRowProvider value={row}>
                    {
          /* biome-ignore lint/a11y/useFocusableInteractive: the grid owns focus and points at cells with aria-activedescendant. */
        }
                    <div
          role="rowheader"
          aria-colindex={1}
          className={cn(
            "flex min-w-0 items-center",
            labelsWidth === 0 && "sr-only"
          )}
          style={{ width: labelsWidth || void 0 }}
        >
                      {labelsWidth ? layer("label") : row.name}
                    </div>
                    {
          /* biome-ignore lint/a11y/useFocusableInteractive: the grid owns focus and points at cells with aria-activedescendant. */
        }
                    <div
          id={`${chartId}-cell-${row.index}`}
          role="gridcell"
          aria-colindex={2}
          aria-label={describeSegment(
            row,
            row.segments[active?.row === row.index ? active.segment : 0]
          )}
          aria-describedby={description ? context.descriptionId(row.index) : void 0}
          aria-selected={selectable ? rowSelected : void 0}
          className="relative"
          style={{ width: plotWidth }}
        >
                      <svg
          width={plotWidth}
          height={rowHeight}
          aria-hidden="true"
          className="block overflow-hidden"
        >
                        <defs>
                          <clipPath id={context.rowClipId(row.index)}>
                            <rect
          x={-labelsWidth}
          y={0}
          width={(plotWidth + labelsWidth) * progress}
          height={rowHeight}
        />
                          </clipPath>
                        </defs>
                        <g clipPath={`url(#${context.rowClipId(row.index)})`}>
                          {layer("row")}
                        </g>
                      </svg>
                      {description ? <span
          id={context.descriptionId(row.index)}
          className="sr-only"
        >
                          {description}
                        </span> : null}
                    </div>
                  </GanttRowProvider>
                </div>
      );
    })}
            <svg
      data-slot="gantt-foreground"
      aria-hidden="true"
      width={plotWidth}
      height={Math.max(rowsHeight, rowHeight)}
      className="pointer-events-none absolute top-0 block overflow-visible"
      style={{ left: labelsWidth }}
    >
              <rect
      x={0}
      y={0}
      width={plotWidth}
      height={Math.max(rowsHeight, rowHeight)}
      fill="none"
    />
              {layer("foreground")}
            </svg>
            <div
      data-slot="gantt-overlay"
      className="pointer-events-none absolute inset-y-0 right-0"
      style={{ left: labelsWidth }}
    >
              {layer("overlay")}
            </div>
          </div>
        </div>
        {bottomHeight > 0 ? <div
      data-slot="gantt-axis-bottom"
      className="relative"
      style={{ height: bottomHeight, marginLeft: labelsWidth }}
    >
            {layer("axis-bottom")}
          </div> : null}
        <p id={hintId} className="sr-only">
          {messages.ganttKeyboardHint}
        </p>
        <ChartLiveRegion>{announcement}</ChartLiveRegion>
      </GanttProvider>;
  } else {
    content = <div
      data-slot="gantt-placeholder"
      aria-busy="true"
      style={{ height: topHeight + visibleBody + bottomHeight }}
    />;
  }
  return <MotionConfig reducedMotion="user">
      <div
    {...props}
    data-slot="chart"
    data-chart="gantt"
    data-status={status}
    className={cn("relative flex w-full flex-col gap-3", className)}
  >
        <ChartSummary id={summaryId}>{summary}</ChartSummary>
        {context && status === "ready" ? <GanttProvider value={context}>
            {layer("header")}
            {others}
          </GanttProvider> : others}
        <div ref={containerRef} className="relative w-full">
          {content}
        </div>
      </div>
    </MotionConfig>;
}
var stdin_default = GanttChart;
export {
  GanttChart,
  stdin_default as default
};
