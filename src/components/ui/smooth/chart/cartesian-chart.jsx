"use client";
import { cn } from "../../smooth-lib/utils";
import { extent as d3Extent } from "d3-array";
import {
  scaleBand,
  scaleLinear,
  scalePoint,
  scaleTime
} from "d3-scale";
import {
  stack as d3Stack,
  stackOffsetDiverging,
  stackOffsetExpand,
  stackOrderNone
} from "d3-shape";
import { MotionConfig } from "framer-motion";
import * as React from "react";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartMessagesProvider,
  ChartSummary,
  chartPointerExit,
  nextIndexForKey,
  useChartMessages
} from "./chart-a11y";
import { isChartColor, paletteColor } from "./chart-colors";
import {
  CartesianChartProvider,
  chartRoleOf,
  flattenChartChildren
} from "./chart-context";
import {
  useChartFormat
} from "./chart-format";
import {
  useChartMotion,
  useChartReducedMotion,
  useRevealProgress,
  useTweenedNumbers
} from "./chart-motion";
import { useChartId } from "./chart-patterns";
import {
  ChartState
} from "./chart-state";
import { parseAspectRatio, useChartDimensions } from "./use-chart-dimensions";
const DEFAULT_MARGIN = { bottom: 8, left: 8, right: 12, top: 12 };
const X_AXIS_SPACE = 24;
const X_AXIS_LINE = 14;
const LABEL_CHAR_WIDTH = 7;
const Y_AXIS_GAP = 10;
function toNumber(value) {
  if (value === null || value === void 0 || value === "") {
    return null;
  }
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}
function continuousDomain(lo, hi) {
  if (!(Number.isFinite(lo) && Number.isFinite(hi))) {
    return [0, 1];
  }
  return lo === hi ? [lo - 1, hi + 1] : [lo, hi];
}
function inferXKind(values) {
  const first = values.find((v) => v !== null && v !== void 0);
  if (first instanceof Date) {
    return "time";
  }
  if (typeof first === "number") {
    return "linear";
  }
  return "point";
}
function asXValue(value) {
  if (value instanceof Date || typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    return value;
  }
  return String(value ?? "");
}
function seriesKeyOf(dataKey, kind, extentKeys) {
  if (typeof dataKey === "string") {
    return dataKey;
  }
  return extentKeys.length ? `${kind}:${extentKeys.join(":")}` : void 0;
}
function seriesColorOf(color, takesPosition, index) {
  if (isChartColor(color)) {
    return color;
  }
  return takesPosition ? paletteColor(index) : "comparison";
}
function seriesNameOf(props, key) {
  if (typeof props.name === "string") {
    return props.name;
  }
  return typeof props.label === "string" ? props.label : key;
}
function describeSeries(children) {
  const series = [];
  const axes = { x: false, y: [] };
  let palettePosition = 0;
  for (const element of flattenChartChildren(children)) {
    const role = chartRoleOf(element);
    if (!role) {
      continue;
    }
    const props = element.props;
    if (role.axis === "x") {
      axes.x = true;
    }
    if (role.axis === "y") {
      axes.y.push({
        id: String(props.yAxisId ?? "left"),
        orientation: String(
          props.orientation ?? (props.yAxisId === "right" ? "right" : "left")
        )
      });
    }
    if (!role.series) {
      continue;
    }
    const extentKeys = (role.extentProps ?? []).map((p) => props[p]).filter((v) => typeof v === "string");
    const key = seriesKeyOf(props.dataKey, role.series, extentKeys);
    if (!key) {
      continue;
    }
    const takesPosition = role.series !== "band" && role.series !== "other";
    const index = takesPosition ? palettePosition++ : 0;
    const color = seriesColorOf(
      props.color ?? props.fill,
      takesPosition,
      index
    );
    const name = seriesNameOf(props, key);
    const { colorAt, colors } = role;
    series.push({
      color,
      colorAt: colorAt ? (value) => colorAt(props, value) : void 0,
      colors: colors?.(props),
      extentKeys,
      hideFromTooltip: props.hideFromTooltip === true || props.showInTooltip === false || role.series === "band" && typeof props.label !== "string",
      index,
      key,
      kind: role.series,
      name,
      stackable: role.stackable ?? (role.series === "area" || role.series === "bar"),
      yAxisId: String(props.yAxisId ?? "left")
    });
  }
  return { axes, series };
}
function CartesianChart({
  messages,
  ...props
}) {
  return <ChartMessagesProvider messages={messages}>
      <CartesianChartShell {...props} />
    </ChartMessagesProvider>;
}
function CartesianChartShell({
  options,
  data,
  xDataKey = "date",
  margin: marginProp,
  height,
  aspectRatio = "2 / 1",
  animationDuration,
  revealSignature,
  yDomainTween = true,
  yDomainTweenDuration,
  yDomain,
  yScaleDomainMax,
  xDomain,
  xDomainSlotCount,
  tweenYDomainOnXDomainChange = false,
  stacked = false,
  stackOffset = "none",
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
  xFormat,
  formatX,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  ...props
}) {
  const {
    name,
    xScale: xScaleOption = "auto",
    orientation = "vertical",
    bandPadding = 0.25,
    bandOuterPadding = 0.12,
    includeZero = false,
    skeleton = "block"
  } = options;
  const messages = useChartMessages();
  const containerRef = React.useRef(null);
  const ratio = parseAspectRatio(aspectRatio);
  const { width, height: measuredHeight } = useChartDimensions(containerRef, {
    aspectRatio: ratio,
    height
  });
  const reducedMotion = useChartReducedMotion();
  const motion = useChartMotion({
    replaceMs: yDomainTweenDuration,
    revealMs: animationDuration
  });
  const format = useChartFormat({
    formatValue,
    formatX,
    locale,
    valueFormat,
    xFormat
  });
  const chartId = useChartId(name);
  const summaryId = `${chartId}-summary`;
  const hintId = `${chartId}-hint`;
  const [overlay, setOverlay] = React.useState(null);
  const { series, axes } = React.useMemo(
    () => describeSeries(children),
    [children]
  );
  const rows = React.useMemo(
    () => Array.isArray(data) ? data : [],
    [data]
  );
  const xValues = React.useMemo(
    () => rows.map((row) => asXValue(row[xDataKey])),
    [rows, xDataKey]
  );
  const xKind = xScaleOption === "auto" ? inferXKind(xValues) : xScaleOption;
  const valueOfRaw = React.useCallback(
    (key, index) => toNumber(rows[index]?.[key]),
    [rows]
  );
  const stackMap = React.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    if (!stacked) {
      return map;
    }
    const groups = /* @__PURE__ */ new Map();
    for (const s of series) {
      if (s.stackable) {
        const group = groups.get(s.yAxisId);
        if (group) {
          group.push(s);
        } else {
          groups.set(s.yAxisId, [s]);
        }
      }
    }
    for (const group of groups.values()) {
      const keys = group.map((s) => s.key);
      const generator = d3Stack().keys(keys).value((row, key) => toNumber(row[key]) ?? 0).order(stackOrderNone).offset(
        stackOffset === "expand" ? stackOffsetExpand : stackOffsetDiverging
      );
      for (const layer of generator(rows)) {
        map.set(
          layer.key,
          layer.map((point) => [point[0], point[1]])
        );
      }
    }
    return map;
  }, [stacked, stackOffset, series, rows]);
  const stackOf = React.useCallback(
    (key, index) => {
      const layer = stackMap.get(key);
      if (layer) {
        return layer[index] ?? null;
      }
      const v = valueOfRaw(key, index);
      return v === null ? null : [0, v];
    },
    [stackMap, valueOfRaw]
  );
  const yAxisIds = React.useMemo(() => {
    const ids = /* @__PURE__ */ new Set(["left"]);
    for (const s of series) {
      ids.add(s.yAxisId);
    }
    for (const a of axes.y) {
      ids.add(a.id);
    }
    return [...ids];
  }, [series, axes.y]);
  const targetDomains = React.useMemo(() => {
    const out = {};
    for (const id of yAxisIds) {
      const values = [];
      let zero = includeZero;
      for (const s of series) {
        if (s.yAxisId !== id) {
          continue;
        }
        if (s.kind === "area" || s.kind === "bar") {
          zero = true;
        }
        rows.forEach((row, i) => {
          const edge = stackMap.has(s.key) ? stackOf(s.key, i) : null;
          if (edge) {
            values.push(edge[0], edge[1]);
          } else {
            const v = toNumber(row[s.key]);
            if (v !== null) {
              values.push(v);
            }
          }
          for (const extra of s.extentKeys) {
            const raw = row[extra];
            const extras = Array.isArray(raw) ? raw : [raw];
            for (const r of extras) {
              const n = toNumber(r);
              if (n !== null) {
                values.push(n);
              }
            }
          }
        });
      }
      if (zero) {
        values.push(0);
      }
      let [lo, hi] = d3Extent(values);
      if (lo === void 0 || hi === void 0) {
        [lo, hi] = [0, 1];
      }
      if (lo === hi) {
        [lo, hi] = lo === 0 ? [0, 1] : [Math.min(0, lo), Math.max(0, hi) || 1];
      }
      if (stacked && stackOffset === "expand") {
        [lo, hi] = [0, 1];
      }
      if (id === "left" && yDomain) {
        [lo, hi] = yDomain;
      }
      if (id === "left" && yScaleDomainMax !== void 0) {
        hi = yScaleDomainMax;
      }
      const nice = scaleLinear().domain([lo, hi]).nice(5).domain();
      out[id] = yDomain && id === "left" ? [lo, hi] : nice;
    }
    return out;
  }, [
    yAxisIds,
    series,
    rows,
    stackMap,
    stackOf,
    includeZero,
    stacked,
    stackOffset,
    yDomain,
    yScaleDomainMax
  ]);
  const xDomainKey = xDomain ? xDomain.map(String).join("|") : "";
  const flatTarget = yAxisIds.flatMap((id) => targetDomains[id]);
  const targetKey = flatTarget.join(",");
  const [domainTrack, setDomainTrack] = React.useState({
    targetKey,
    xKey: xDomainKey,
    zooming: false
  });
  let { zooming } = domainTrack;
  if (domainTrack.xKey !== xDomainKey) {
    zooming = true;
    setDomainTrack({ targetKey, xKey: xDomainKey, zooming });
  } else if (domainTrack.targetKey !== targetKey) {
    zooming = false;
    setDomainTrack({ targetKey, xKey: xDomainKey, zooming });
  }
  const tweenIntent = !yDomainTween || zooming && !tweenYDomainOnXDomainChange ? { ...motion.replace, duration: 0 } : motion.replace;
  const flatDomains = useTweenedNumbers(flatTarget, tweenIntent);
  const tickWidth = React.useCallback(
    (id) => {
      const [lo, hi] = targetDomains[id] ?? [0, 1];
      const ticks = scaleLinear().domain([lo, hi]).ticks(5);
      const longest = ticks.reduce(
        (max, t) => Math.max(max, format.tick(t).length),
        1
      );
      return longest * LABEL_CHAR_WIDTH + Y_AXIS_GAP;
    },
    [targetDomains, format]
  );
  const [xAxisLines, setXAxisLines] = React.useState(1);
  const reserveXAxisLines = React.useCallback(
    (lines) => setXAxisLines(Math.max(1, Math.round(lines))),
    []
  );
  const margin = React.useMemo(() => {
    const left = axes.y.filter((a) => a.orientation !== "right");
    const right = axes.y.filter((a) => a.orientation === "right");
    const vertical = orientation === "vertical";
    return {
      bottom: marginProp?.bottom ?? DEFAULT_MARGIN.bottom + (axes.x || !vertical ? X_AXIS_SPACE + (xAxisLines - 1) * X_AXIS_LINE : 0),
      left: marginProp?.left ?? DEFAULT_MARGIN.left + (vertical && left.length ? Math.max(...left.map((a) => tickWidth(a.id))) : 0),
      right: marginProp?.right ?? DEFAULT_MARGIN.right + (vertical && right.length ? Math.max(...right.map((a) => tickWidth(a.id))) : 0),
      top: marginProp?.top ?? DEFAULT_MARGIN.top
    };
  }, [marginProp, axes, orientation, tickWidth, xAxisLines]);
  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = Math.max(0, measuredHeight - margin.top - margin.bottom);
  const categoryLength = orientation === "vertical" ? innerWidth : innerHeight;
  const valueLength = orientation === "vertical" ? innerHeight : innerWidth;
  const category = React.useMemo(() => {
    const n = rows.length;
    if (xKind === "band" || xKind === "point") {
      const slots = xDomainSlotCount && xDomainSlotCount > n ? xDomainSlotCount : n;
      const domain2 = rows.map((_, i) => String(i));
      for (let i = n; i < slots; i += 1) {
        domain2.push(String(i));
      }
      const scale2 = xKind === "band" ? scaleBand().domain(domain2).range([0, categoryLength]).paddingInner(bandPadding).paddingOuter(bandOuterPadding) : scalePoint().domain(domain2).range([0, categoryLength]).padding(bandOuterPadding);
      const bw = xKind === "band" ? scale2.bandwidth() : 0;
      const step2 = n > 1 ? (scale2(String(1)) ?? 0) - (scale2(String(0)) ?? 0) : categoryLength;
      const at2 = (i) => (scale2(String(i)) ?? 0) + bw / 2;
      const pixel2 = (v) => {
        const i = xValues.findIndex((x) => String(x) === String(v));
        return i === -1 ? Number.NaN : at2(i);
      };
      return { at: at2, bandWidth: xKind === "band" ? bw : step2, pixel: pixel2 };
    }
    const numeric = xValues.map(
      (v) => v instanceof Date ? v.getTime() : Number(v)
    );
    const [lo, hi] = xDomain ? xDomain.map((v) => v instanceof Date ? v.getTime() : Number(v)) : d3Extent(numeric);
    const domain = continuousDomain(lo, hi);
    const scale = xKind === "time" ? scaleTime().domain(domain.map((d) => new Date(d))).range([0, categoryLength]) : scaleLinear().domain(domain).range([0, categoryLength]);
    const pixel = (v) => scale(v instanceof Date ? v.getTime() : Number(v));
    const at = (i) => Number.isFinite(numeric[i]) ? scale(numeric[i]) : Number.NaN;
    const step = rows.length > 1 ? categoryLength / (rows.length - 1) : categoryLength;
    return { at, bandWidth: step, pixel };
  }, [
    rows,
    xKind,
    xValues,
    xDomain,
    xDomainSlotCount,
    categoryLength,
    bandPadding,
    bandOuterPadding
  ]);
  const valueScales = React.useMemo(() => {
    const out = {};
    yAxisIds.forEach((id, i) => {
      const lo = flatDomains[i * 2] ?? targetDomains[id][0];
      const hi = flatDomains[i * 2 + 1] ?? targetDomains[id][1];
      out[id] = scaleLinear().domain([lo, hi]).range(
        orientation === "vertical" ? [valueLength, 0] : [0, valueLength]
      );
    });
    return out;
  }, [yAxisIds, flatDomains, targetDomains, valueLength, orientation]);
  const valueScale = React.useCallback(
    (id = "left") => valueScales[id] ?? valueScales.left,
    [valueScales]
  );
  const toPixel = React.useCallback(
    (index, value, id = "left") => {
      const c = category.at(index);
      const v = valueScale(id)(value);
      return orientation === "vertical" ? { x: c, y: v } : { x: v, y: c };
    },
    [category, valueScale, orientation]
  );
  const [innerActive, setInnerActive] = React.useState(null);
  const activeIndex = hoveredIndex === void 0 ? innerActive : hoveredIndex;
  const setActiveIndex = React.useCallback(
    (index) => {
      if (hoveredIndex === void 0) {
        setInnerActive(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndex, onHoverChange]
  );
  const revealProgress = useRevealProgress(
    motion.reveal,
    status === "ready",
    revealSignature
  );
  const seriesFor = React.useCallback(
    (key) => series.find((s) => s.key === key),
    [series]
  );
  const context = {
    activeIndex,
    bandWidth: category.bandWidth,
    categoryAt: category.at,
    categoryPixel: category.pixel,
    chartId,
    data: rows,
    format,
    height: measuredHeight,
    innerHeight,
    innerWidth,
    margin,
    motion,
    orientation,
    overlay,
    plotClipId: `${chartId}-plot`,
    reserveXAxisLines,
    revealClipId: `${chartId}-reveal`,
    revealProgress,
    series,
    seriesFor,
    setActiveIndex,
    stacked,
    stackOf,
    stackOffset,
    status,
    toPixel,
    valueOf: valueOfRaw,
    valueScale,
    width,
    xDataKey,
    xKind,
    xValues,
    yAxisIds
  };
  const positions = React.useMemo(
    () => rows.map((_, i) => category.at(i)),
    [rows, category]
  );
  const nearest = React.useCallback(
    (pixel) => {
      let best = null;
      let bestDistance = Number.POSITIVE_INFINITY;
      positions.forEach((p, i) => {
        const d = Math.abs(p - pixel);
        if (Number.isFinite(p) && d < bestDistance) {
          bestDistance = d;
          best = i;
        }
      });
      return best;
    },
    [positions]
  );
  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pixel = orientation === "vertical" ? event.clientX - rect.left : event.clientY - rect.top;
    setActiveIndex(nearest(pixel));
  };
  const onKeyDown = (event) => {
    const next = nextIndexForKey(
      event.key,
      activeIndex,
      rows.length,
      orientation === "vertical" ? "horizontal" : "vertical"
    );
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    setActiveIndex(next);
  };
  const announcement = React.useMemo(() => {
    if (activeIndex === null || !rows[activeIndex]) {
      return "";
    }
    if (options.announceValues) {
      const read = options.announceValues(rows[activeIndex]).map(
        ({ label: valueLabel, value }) => `${valueLabel} ${value === null ? "\u2013" : format.value(value)}`
      ).join(", ");
      return messages.activePoint(format.xLong(xValues[activeIndex]), read);
    }
    const values = series.filter((s) => !s.hideFromTooltip).map((s) => {
      if (s.kind === "band") {
        const [upper, lower] = s.extentKeys;
        const hi = valueOfRaw(upper, activeIndex);
        const lo = valueOfRaw(lower, activeIndex);
        return lo === null || hi === null ? null : `${s.name} ${format.value(lo)} \u2013 ${format.value(hi)}`;
      }
      const v = valueOfRaw(s.key, activeIndex);
      return `${s.name} ${v === null ? "\u2013" : format.value(v)}`;
    }).filter((text) => text !== null).join(", ");
    return messages.activePoint(format.xLong(xValues[activeIndex]), values);
  }, [
    activeIndex,
    rows,
    series,
    valueOfRaw,
    format,
    xValues,
    messages,
    options.announceValues
  ]);
  const elements = flattenChartChildren(children);
  const before = elements.filter(
    (el) => chartRoleOf(el)?.layer === "html-before"
  );
  const after = elements.filter(
    (el) => chartRoleOf(el)?.layer === "html-after"
  );
  const svgChildren = elements.filter((el) => {
    const layer = chartRoleOf(el)?.layer;
    return layer === void 0 || layer === "svg";
  });
  const sizeStyle = height === void 0 ? { aspectRatio } : { height };
  const label = ariaLabel ?? messages.chart;
  return <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <CartesianChartProvider value={context}>
        <div
    {...props}
    data-slot="chart"
    data-chart={name}
    data-status={status}
    className={cn("relative flex w-full flex-col gap-3", className)}
    style={{ ...style }}
  >
          <ChartSummary id={summaryId}>{summary}</ChartSummary>
          {before}
          <div
    ref={containerRef}
    className="relative w-full"
    style={{ ...sizeStyle }}
  >
            {status === "ready" ? <div
    role={interactive || elements.some((el) => chartRoleOf(el)?.hasControls) ? "group" : "img"}
    aria-label={label}
    aria-describedby={[summary ? summaryId : null, interactive ? hintId : null].filter(Boolean).join(" ") || void 0}
    aria-roledescription={interactive ? messages.chart : void 0}
    tabIndex={interactive && rows.length ? 0 : void 0}
    onKeyDown={interactive ? onKeyDown : void 0}
    onBlur={interactive ? () => setActiveIndex(null) : void 0}
    className={cn(
      "absolute inset-0 rounded-lg",
      interactive && CHART_FOCUS_RING
    )}
  >
                <svg
    width={width}
    height={measuredHeight}
    className="block overflow-visible"
    aria-hidden="true"
  >
                  <defs>
                    <clipPath id={context.revealClipId}>
                      {orientation === "vertical" ? <rect
    x={-2}
    y={-margin.top}
    width={(innerWidth + 4) * revealProgress}
    height={measuredHeight}
  /> : <rect
    x={-margin.left}
    y={-2}
    width={(innerWidth + margin.left + 4) * revealProgress}
    height={innerHeight + 4}
  />}
                    </clipPath>
                    <clipPath id={context.plotClipId}>
                      <rect
    x={0}
    y={-margin.top}
    width={innerWidth}
    height={innerHeight + margin.top}
  />
                    </clipPath>
                  </defs>
                  <g transform={`translate(${margin.left},${margin.top})`}>
                    {svgChildren}
                    {interactive && rows.length > 0 && <rect
    data-slot="chart-hit-area"
    x={0}
    y={0}
    width={innerWidth}
    height={innerHeight}
    fill="transparent"
    onPointerMove={onPointerMove}
    onPointerDown={onPointerMove}
    {...chartPointerExit(() => setActiveIndex(null))}
  />}
                  </g>
                </svg>
                <div
    ref={setOverlay}
    data-slot="chart-overlay"
    className="pointer-events-none absolute inset-0"
  />
                {interactive ? <>
                    <p id={hintId} className="sr-only">
                      {messages.keyboardHint}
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
          {after}
        </div>
      </CartesianChartProvider>
    </MotionConfig>;
}
export {
  CartesianChart
};
