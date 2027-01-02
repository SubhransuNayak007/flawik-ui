"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { nextIndexForKey } from "./chart-a11y";
import { useAnnotationMessages } from "./chart-annotation-shared";
import {
  chartColorAlpha,
  chartColorVar
} from "./chart-colors";
import {
  useChart,
  withChartRole
} from "./chart-context";
import { useChartId } from "./chart-patterns";
const stores = /* @__PURE__ */ new Map();
function storeFor(chartId) {
  let store = stores.get(chartId);
  if (!store) {
    store = { listeners: /* @__PURE__ */ new Set(), owners: [], selection: null };
    stores.set(chartId, store);
  }
  return store;
}
function setSelection(chartId, next) {
  const store = storeFor(chartId);
  const prev = store.selection;
  if (prev === next || prev && next && prev.startIndex === next.startIndex && prev.endIndex === next.endIndex) {
    return;
  }
  store.selection = next;
  for (const l of store.listeners) {
    l();
  }
}
function useChartSelection() {
  const { chartId } = useChart();
  const subscribe = React.useCallback(
    (listener) => {
      const store = storeFor(chartId);
      store.listeners.add(listener);
      return () => {
        store.listeners.delete(listener);
      };
    },
    [chartId]
  );
  const get = React.useCallback(() => storeFor(chartId).selection, [chartId]);
  return React.useSyncExternalStore(subscribe, get, () => null);
}
function useSegmentOwner(chartId) {
  const token = useChartId("segment-part");
  const [owner, setOwner] = React.useState(false);
  React.useEffect(() => {
    const store = storeFor(chartId);
    store.owners.push(token);
    const update = () => {
      for (const l of store.listeners) {
        l();
      }
    };
    const listener = () => setOwner(store.owners[0] === token);
    store.listeners.add(listener);
    update();
    return () => {
      store.owners = store.owners.filter((t) => t !== token);
      store.listeners.delete(listener);
      if (store.owners.length === 0 && store.listeners.size === 0) {
        stores.delete(chartId);
      } else {
        update();
      }
    };
  }, [chartId, token]);
  return owner;
}
function nearestIndex(chart, pixel) {
  let best = null;
  let distance = Number.POSITIVE_INFINITY;
  chart.data.forEach((_, i) => {
    const p = chart.categoryAt(i);
    const d = Math.abs(p - pixel);
    if (Number.isFinite(p) && d < distance) {
      distance = d;
      best = i;
    }
  });
  return best;
}
function SelectionLayer({ chart }) {
  const messages = useAnnotationMessages();
  const anchorRef = React.useRef(null);
  const draggedRef = React.useRef(false);
  const selection = useChartSelection();
  const { chartId, overlay, margin, innerWidth, innerHeight, orientation } = chart;
  const vertical = orientation === "vertical";
  const chartRef = React.useRef(chart);
  React.useLayoutEffect(() => {
    chartRef.current = chart;
  }, [chart]);
  React.useEffect(() => {
    const surface = overlay?.parentElement;
    if (!surface) {
      return;
    }
    const onKeyDown = (event) => {
      const c = chartRef.current;
      if (event.key === "Escape") {
        setSelection(chartId, null);
        anchorRef.current = null;
        return;
      }
      if (!event.shiftKey) {
        if (nextIndexForKey(event.key, c.activeIndex, c.data.length) !== void 0) {
          anchorRef.current = null;
        }
        return;
      }
      const next = nextIndexForKey(
        event.key,
        c.activeIndex,
        c.data.length,
        vertical ? "horizontal" : "vertical"
      );
      if (next === void 0 || next === null) {
        return;
      }
      if (anchorRef.current === null) {
        anchorRef.current = c.activeIndex ?? next;
      }
      const a = anchorRef.current;
      setSelection(
        chartId,
        a === next ? null : {
          active: true,
          endIndex: Math.max(a, next),
          startIndex: Math.min(a, next)
        }
      );
    };
    surface.addEventListener("keydown", onKeyDown);
    return () => surface.removeEventListener("keydown", onKeyDown);
  }, [overlay, chartId, vertical]);
  if (!overlay) {
    return null;
  }
  const pixelOf = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return vertical ? event.clientX - rect.left : event.clientY - rect.top;
  };
  const onPointerDown = (event) => {
    const index = nearestIndex(chart, pixelOf(event));
    event.currentTarget.setPointerCapture?.(event.pointerId);
    anchorRef.current = index;
    draggedRef.current = false;
    chart.setActiveIndex(index);
  };
  const onPointerMove = (event) => {
    const index = nearestIndex(chart, pixelOf(event));
    chart.setActiveIndex(index);
    const dragging = event.currentTarget.hasPointerCapture?.(event.pointerId) ?? false;
    const a = anchorRef.current;
    if (!dragging || a === null || index === null || index === a) {
      return;
    }
    draggedRef.current = true;
    setSelection(chartId, {
      active: true,
      endIndex: Math.max(a, index),
      startIndex: Math.min(a, index)
    });
  };
  const onPointerUp = (event) => {
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    if (!draggedRef.current) {
      setSelection(chartId, null);
    }
    anchorRef.current = null;
  };
  const announcement = selection ? messages.segmentSelected(
    chart.format.xLong(chart.xValues[selection.startIndex]),
    chart.format.xLong(chart.xValues[selection.endIndex])
  ) : "";
  return createPortal(
    <>
      <div
      data-slot="chart-segment-layer"
      className="pointer-events-auto absolute touch-pan-y select-none"
      style={{
        height: innerHeight,
        left: margin.left,
        top: margin.top,
        width: innerWidth
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={(event) => {
        if (!event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          chart.setActiveIndex(null);
        }
      }}
    />
      <p className="sr-only">{messages.segmentHint}</p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </>,
    overlay
  );
}
function useSegment() {
  const chart = useChart();
  const owner = useSegmentOwner(chart.chartId);
  const selection = useChartSelection();
  const layer = owner ? <SelectionLayer chart={chart} /> : null;
  if (!(selection?.active && chart.data[selection.startIndex] && chart.data[selection.endIndex])) {
    return { chart, layer, span: null };
  }
  const a = chart.categoryAt(selection.startIndex);
  const b = chart.categoryAt(selection.endIndex);
  return {
    chart,
    layer,
    span: Number.isFinite(a) && Number.isFinite(b) ? { a: Math.min(a, b), b: Math.max(a, b) } : null
  };
}
function SegmentBackgroundImpl({
  fill = "foreground",
  fillOpacity = 0.06,
  className
}) {
  const { chart, layer, span } = useSegment();
  const vertical = chart.orientation === "vertical";
  return <g
    data-slot="chart-segment-background"
    className={className}
    pointerEvents="none"
  >
      {span ? <rect
    data-mark="segment-background"
    x={vertical ? span.a : 0}
    y={vertical ? 0 : span.a}
    width={vertical ? span.b - span.a : chart.innerWidth}
    height={vertical ? chart.innerHeight : span.b - span.a}
    fill={chartColorAlpha(fill, fillOpacity)}
  /> : null}
      {layer}
    </g>;
}
function SegmentLine({
  edge,
  stroke = "foreground",
  strokeWidth = 1,
  variant = "dashed",
  className
}) {
  const { chart, layer, span } = useSegment();
  const id = useChartId("segment-line");
  const vertical = chart.orientation === "vertical";
  let at = null;
  if (span) {
    at = edge === "from" ? span.a : span.b;
  }
  const paint = chartColorVar(stroke);
  let coords = null;
  if (at !== null) {
    coords = vertical ? { x1: at, x2: at, y1: 0, y2: chart.innerHeight } : { x1: 0, x2: chart.innerWidth, y1: at, y2: at };
  }
  return <g
    data-slot={`chart-segment-line-${edge}`}
    className={className}
    pointerEvents="none"
  >
      {coords && variant === "gradient" && <defs>
          <linearGradient
    id={`${id}-gradient`}
    gradientUnits="userSpaceOnUse"
    {...coords}
  >
            <stop offset="0" stopColor={paint} stopOpacity={0} />
            <stop offset="0.5" stopColor={paint} stopOpacity={0.8} />
            <stop offset="1" stopColor={paint} stopOpacity={0} />
          </linearGradient>
        </defs>}
      {coords ? <line
    data-mark="segment-line"
    {...coords}
    stroke={variant === "gradient" ? `url(#${id}-gradient)` : paint}
    strokeOpacity={variant === "gradient" ? 1 : 0.6}
    strokeWidth={strokeWidth}
    strokeDasharray={variant === "dashed" ? "4 4" : void 0}
  /> : null}
      {layer}
    </g>;
}
function SegmentLineFromImpl(props) {
  return <SegmentLine {...props} edge="from" />;
}
function SegmentLineToImpl(props) {
  return <SegmentLine {...props} edge="to" />;
}
const SegmentBackground = withChartRole(SegmentBackgroundImpl, {});
const SegmentLineFrom = withChartRole(SegmentLineFromImpl, {});
const SegmentLineTo = withChartRole(SegmentLineToImpl, {});
export {
  SegmentBackground,
  SegmentLineFrom,
  SegmentLineTo,
  useChartSelection
};
