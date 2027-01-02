"use client";
import {
  CHART_CHROME,
  ChartPattern,
  chartColorVar,
  chartPatternFill,
  isChartColor,
  sequentialColor
} from "../chart";
import * as React from "react";
import {
  useChoropleth,
  withChoroplethLayer
} from "./choropleth-context";
import {
  resolveChoroplethColor
} from "./choropleth-geometry";
function defaultRegionColor(chart, value, base = "chart-1") {
  if (!chart.valueExtent) {
    return chartColorVar(base);
  }
  if (value === null) {
    return CHART_CHROME.track;
  }
  const [lo, hi] = chart.valueExtent;
  return sequentialColor(hi === lo ? 1 : (value - lo) / (hi - lo), base);
}
function useRegionHandlers() {
  const chart = useChoropleth();
  const {
    focusedKey,
    features,
    setActive,
    setPointer,
    clickToZoom,
    focusFeature,
    reset,
    consumeDrag
  } = chart;
  const point = React.useCallback(
    (event) => {
      const svg = event.currentTarget.ownerSVGElement;
      const rect = svg?.getBoundingClientRect();
      if (!rect) {
        return null;
      }
      return [event.clientX - rect.left, event.clientY - rect.top];
    },
    []
  );
  return React.useCallback(
    (index) => ({
      onClick: (event) => {
        event.stopPropagation();
        if (consumeDrag() || !clickToZoom) {
          return;
        }
        if (focusedKey === features[index]?.key) {
          reset();
        } else {
          focusFeature(index);
        }
      },
      onPointerLeave: () => {
        setActive(null);
        setPointer(null);
      },
      onPointerMove: (event) => {
        const key = features[index]?.key;
        if (focusedKey !== null && key !== focusedKey) {
          setActive(null);
          return;
        }
        setPointer(point(event));
        setActive({ index, kind: "feature", source: "pointer" });
      }
    }),
    [
      features,
      focusedKey,
      setActive,
      setPointer,
      point,
      clickToZoom,
      focusFeature,
      reset,
      consumeDrag
    ]
  );
}
function ChoroplethFeatureImpl({
  fill,
  stroke,
  strokeWidth = 0.5,
  fadedOpacity = 0.4,
  getFeatureColor,
  getFeatureFill,
  getFeaturePattern,
  patternColor = "foreground"
}) {
  const chart = useChoropleth();
  const handlers = useRegionHandlers();
  const { features, active, chartId, clickToZoom } = chart;
  const activeIndex = active?.kind === "feature" ? active.index : null;
  const patterns = React.useMemo(() => {
    if (!getFeaturePattern) {
      return /* @__PURE__ */ new Map();
    }
    const map = /* @__PURE__ */ new Map();
    for (const entry of features) {
      const preset = getFeaturePattern(entry.feature, entry.index);
      if (preset) {
        map.set(entry.index, preset);
      }
    }
    return map;
  }, [features, getFeaturePattern]);
  const presets = [...new Set(patterns.values())];
  const patternId = (preset) => `${chartId}-pattern-${preset}`;
  const strokePaint = stroke ? chartColorVar(stroke) : CHART_CHROME.surface;
  return <g data-series="choropleth-features">
      {presets.length > 0 ? <defs>
          {presets.map((preset) => <ChartPattern
    key={preset}
    id={patternId(preset)}
    preset={preset}
    color={patternColor}
    opacity={0.35}
  />)}
        </defs> : null}
      {features.map((entry) => {
    let paint = defaultRegionColor(chart, entry.value);
    const regionFill = getFeatureFill?.(entry.feature, entry.index);
    if (fill) {
      paint = isChartColor(fill) ? chartColorVar(fill) : fill;
    } else if (regionFill) {
      paint = regionFill;
    } else if (getFeatureColor) {
      paint = resolveChoroplethColor(
        getFeatureColor(entry.feature, entry.index)
      );
    }
    const faded = activeIndex !== null && activeIndex !== entry.index;
    const preset = patterns.get(entry.index);
    return <g
      key={entry.key}
      opacity={faded ? fadedOpacity : 1}
      className="transition-opacity duration-200 ease-out"
    >
            <path
      data-mark="feature"
      data-feature-key={entry.key}
      data-active={activeIndex === entry.index ? "" : void 0}
      d={entry.d}
      fill={paint}
      stroke={strokePaint}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      className={clickToZoom ? "cursor-pointer" : void 0}
      {...handlers(entry.index)}
    />
            {preset ? <path
      data-mark="feature-pattern"
      d={entry.d}
      fill={chartPatternFill(patternId(preset))}
      pointerEvents="none"
    /> : null}
          </g>;
  })}
    </g>;
}
const ChoroplethFeature = withChoroplethLayer(
  ChoroplethFeatureImpl,
  "camera"
);
export {
  ChoroplethFeature,
  defaultRegionColor,
  useRegionHandlers
};
