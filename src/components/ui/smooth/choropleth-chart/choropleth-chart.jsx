"use client";
import {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartMessagesProvider,
  ChartState,
  ChartSummary,
  flattenChartChildren,
  nextIndexForKey,
  parseAspectRatio,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMotion,
  useRevealProgress
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { geoMercator, geoPath } from "d3-geo";
import { animate, motion } from "framer-motion";
import * as React from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
import {
  ChoroplethProvider,
  choroplethLayerOf
} from "./choropleth-context";
import {
  cameraForBounds,
  cameraForPoint,
  cameraFromMatrix,
  defaultFeatureName,
  defaultFeatureValue,
  featureKey,
  keyboardOrder,
  largestPart,
  lerpCamera,
  sameCamera,
  zoomCameraAround
} from "./choropleth-geometry";
import {
  useChoroplethMessages
} from "./choropleth-messages";
const KEY_ZOOM_FACTOR = 1.5;
const VERTICAL_TO_HORIZONTAL = {
  ArrowDown: "ArrowRight",
  ArrowUp: "ArrowLeft"
};
function sideYaw(view, yaw) {
  if (view === "west") {
    return yaw;
  }
  return view === "east" ? -yaw : 0;
}
const DRAG_THRESHOLD = 3;
const WHEEL_SENSITIVITY = 2e-3;
const FIT_PADDING = 4;
const DEFAULT_DEPTH = 1600;
function ChoroplethChart({ messages, ...props }) {
  return <ChartMessagesProvider messages={messages}>
      <ChoroplethChartPlot {...props} />
    </ChartMessagesProvider>;
}
function ChoroplethChartPlot({
  data,
  margin: marginProp,
  animationDuration,
  height,
  aspectRatio = "16 / 9",
  scale,
  center,
  translate,
  zoomEnabled = false,
  zoomMin = 0.5,
  zoomMax = 4,
  initialZoom,
  clickToZoom = false,
  focusMaxZoom = 6,
  zoomTransition,
  perspective,
  getFeatureName,
  getFeatureValue,
  interactive = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  valueFormat,
  formatValue,
  locale,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  ...props
}) {
  const messages = useChoroplethMessages();
  const containerRef = React.useRef(null);
  const svgRef = React.useRef(null);
  const ratio = parseAspectRatio(aspectRatio);
  const { width, height: measuredHeight } = useChartDimensions(containerRef, {
    aspectRatio: ratio,
    height
  });
  const chartMotion = useChartMotion({ revealMs: animationDuration });
  const reducedMotion = useHydrationSafeReducedMotion();
  const motionValues = React.useMemo(
    () => reducedMotion && !chartMotion.reduced ? { ...chartMotion, reduced: true } : chartMotion,
    [chartMotion, reducedMotion]
  );
  const emphasize = useChartMotion().reveal;
  const format = useChartFormat({ formatValue, locale, valueFormat });
  const chartId = useChartId("choropleth");
  const summaryId = `${chartId}-summary`;
  const hintId = `${chartId}-hint`;
  const margin = {
    bottom: marginProp?.bottom ?? 0,
    left: marginProp?.left ?? 0,
    right: marginProp?.right ?? 0,
    top: marginProp?.top ?? 0
  };
  const plotWidth = Math.max(0, width - margin.left - margin.right);
  const plotHeight = Math.max(0, measuredHeight - margin.top - margin.bottom);
  const rawFeatures = React.useMemo(
    () => Array.isArray(data?.features) ? data.features : [],
    [data]
  );
  const _centerKey = center ? center.join(",") : "";
  const _translateKey = translate ? translate.join(",") : "";
  const projection = React.useMemo(() => {
    const p = geoMercator();
    const fit = scale === void 0 && center === void 0 && translate === void 0;
    if (fit && rawFeatures.length && plotWidth > 0 && plotHeight > 0) {
      p.fitExtent(
        [
          [FIT_PADDING, FIT_PADDING],
          [plotWidth - FIT_PADDING, plotHeight - FIT_PADDING]
        ],
        {
          features: rawFeatures,
          type: "FeatureCollection"
        }
      );
    } else {
      p.scale(scale ?? plotWidth / (2 * Math.PI)).center(center ?? [0, 20]).translate(translate ?? [plotWidth / 2, plotHeight / 2]);
    }
    return p;
  }, [rawFeatures, plotWidth, plotHeight, scale, center, translate]);
  const path = React.useMemo(() => geoPath(projection), [projection]);
  const features = React.useMemo(
    () => rawFeatures.map((feature, index) => {
      const object = feature;
      const value = getFeatureValue ? getFeatureValue(feature, index) : defaultFeatureValue(feature);
      return {
        centroid: path.centroid(object),
        d: path(object) ?? "",
        feature,
        index,
        key: featureKey(feature, index),
        name: getFeatureName ? getFeatureName(feature, index) : defaultFeatureName(feature, index),
        value: typeof value === "number" && Number.isFinite(value) ? value : null
      };
    }),
    [rawFeatures, path, getFeatureName, getFeatureValue]
  );
  const order = React.useMemo(
    () => keyboardOrder(features.map((f) => f.centroid)),
    [features]
  );
  const valueExtent = React.useMemo(() => {
    const values = features.map((f) => f.value).filter((v) => v !== null);
    if (!values.length) {
      return null;
    }
    return [Math.min(...values), Math.max(...values)];
  }, [features]);
  const initialCamera = React.useMemo(
    () => cameraFromMatrix(initialZoom),
    [
      initialZoom?.scaleX,
      initialZoom?.scaleY,
      initialZoom?.translateX,
      initialZoom?.translateY,
      initialZoom
    ]
  );
  const [camera, setCamera] = React.useState(initialCamera);
  const cameraRef = React.useRef(camera);
  React.useLayoutEffect(() => {
    cameraRef.current = camera;
  }, [camera]);
  const [focusedKey, setFocusedKey] = React.useState(null);
  const flight = React.useRef(null);
  const cameraTransition = React.useMemo(() => {
    let { duration } = emphasize;
    if (motionValues.reduced) {
      duration = 0;
    } else if (zoomTransition?.duration !== void 0) {
      duration = Math.max(0, zoomTransition.duration) / 1e3;
    }
    const ease = zoomTransition?.ease ?? emphasize.ease;
    return { duration, ease };
  }, [
    motionValues.reduced,
    zoomTransition?.duration,
    zoomTransition?.ease,
    emphasize.duration,
    emphasize.ease
  ]);
  const flyTo = React.useCallback(
    (target, instant = false) => {
      flight.current?.stop();
      const from = cameraRef.current;
      if (instant || cameraTransition.duration <= 0 || sameCamera(from, target)) {
        setCamera(target);
        return;
      }
      flight.current = animate(0, 1, {
        duration: cameraTransition.duration,
        ease: cameraTransition.ease,
        onUpdate: (t) => setCamera(lerpCamera(from, target, t))
      });
    },
    [cameraTransition]
  );
  React.useEffect(() => () => flight.current?.stop(), []);
  const focusFeature = React.useCallback(
    (indexOrKey) => {
      const entry = typeof indexOrKey === "number" ? features[indexOrKey] : features.find((f) => f.key === indexOrKey);
      if (!entry) {
        return;
      }
      const bounds = path.bounds(largestPart(entry.feature, path));
      if (!bounds.every((p) => p.every(Number.isFinite))) {
        return;
      }
      setFocusedKey(entry.key);
      flyTo(
        cameraForBounds(
          bounds,
          plotWidth,
          plotHeight,
          focusMaxZoom
        )
      );
    },
    [features, path, flyTo, plotWidth, plotHeight, focusMaxZoom]
  );
  const focusPoint = React.useCallback(
    (coordinates, key) => {
      const point = projection(coordinates);
      if (!point) {
        return;
      }
      setFocusedKey(key ?? coordinates.join(","));
      flyTo(
        cameraForPoint(
          point,
          plotWidth,
          plotHeight,
          Math.min(focusMaxZoom, Math.max(2, focusMaxZoom / 2))
        )
      );
    },
    [projection, flyTo, plotWidth, plotHeight, focusMaxZoom]
  );
  const reset = React.useCallback(() => {
    setFocusedKey(null);
    flyTo(initialCamera);
  }, [flyTo, initialCamera]);
  const zoomBy = React.useCallback(
    (factor) => {
      const max = focusedKey ? Math.max(zoomMax, focusMaxZoom) : zoomMax;
      flyTo(
        zoomCameraAround(
          cameraRef.current,
          factor,
          [plotWidth / 2, plotHeight / 2],
          zoomMin,
          max
        )
      );
    },
    [flyTo, plotWidth, plotHeight, zoomMin, zoomMax, focusMaxZoom, focusedKey]
  );
  const [active, setActive] = React.useState(null);
  const [pointer, setPointer] = React.useState(null);
  const drag = React.useRef(null);
  const dragged = React.useRef(false);
  const consumeDrag = React.useCallback(() => {
    const was = dragged.current;
    dragged.current = false;
    return was;
  }, []);
  React.useEffect(() => {
    const node = svgRef.current;
    if (!(node && zoomEnabled) || status !== "ready") {
      return;
    }
    const onWheel = (event) => {
      event.preventDefault();
      const rect = node.getBoundingClientRect();
      const at = [
        event.clientX - rect.left - margin.left,
        event.clientY - rect.top - margin.top
      ];
      flight.current?.stop();
      setCamera(
        (current) => zoomCameraAround(
          current,
          Math.exp(-event.deltaY * WHEEL_SENSITIVITY),
          at,
          zoomMin,
          zoomMax
        )
      );
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [zoomEnabled, status, zoomMin, zoomMax, margin.left, margin.top]);
  const onPointerDown = (event) => {
    if (!zoomEnabled || event.button !== 0) {
      return;
    }
    drag.current = {
      camera: cameraRef.current,
      moved: false,
      x: event.clientX,
      y: event.clientY
    };
  };
  const onPointerMove = (event) => {
    const d = drag.current;
    if (d) {
      const dx = event.clientX - d.x;
      const dy = event.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        d.moved = true;
        flight.current?.stop();
        event.currentTarget.setPointerCapture?.(event.pointerId);
      }
      if (d.moved) {
        setCamera({ ...d.camera, x: d.camera.x + dx, y: d.camera.y + dy });
      }
    }
    if (perspective?.overview?.view === "pointer") {
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width > 0) {
        setPointerFraction((event.clientX - rect.left) / rect.width);
      }
    }
  };
  const endDrag = (event) => {
    if (drag.current?.moved) {
      dragged.current = true;
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
    drag.current = null;
  };
  const [pointerFraction, setPointerFraction] = React.useState(0.5);
  const angles = React.useMemo(() => {
    if (!perspective) {
      return { rotateX: 0, rotateY: 0 };
    }
    const overview = perspective.overview ?? {};
    const yaw = overview.yaw ?? 18;
    const tilt = overview.tilt ?? 0;
    if (focusedKey !== null) {
      const focus = perspective.focus ?? {};
      const focusYaw = focus.yaw ?? yaw;
      const focusTilt = focus.tilt ?? tilt;
      let view2 = focus.view ?? overview.view ?? "flat";
      if (view2 === "pointer") {
        view2 = "auto";
      }
      if (view2 === "auto") {
        const entry = features.find((f) => f.key === focusedKey);
        view2 = entry && entry.centroid[0] > plotWidth / 2 ? "east" : "west";
      }
      return {
        rotateX: focusTilt,
        rotateY: sideYaw(view2, focusYaw)
      };
    }
    const view = overview.view ?? "flat";
    if (view === "pointer") {
      return {
        rotateX: tilt,
        rotateY: motionValues.reduced ? 0 : yaw * (1 - 2 * Math.min(1, Math.max(0, pointerFraction)))
      };
    }
    return {
      rotateX: tilt,
      rotateY: sideYaw(view, yaw)
    };
  }, [
    perspective,
    focusedKey,
    features,
    plotWidth,
    pointerFraction,
    motionValues.reduced
  ]);
  const pointerSwing = perspective?.overview?.view === "pointer" && focusedKey === null;
  const angleTransition = pointerSwing ? {
    duration: motionValues.tooltip.duration,
    ease: motionValues.tooltip.ease
  } : cameraTransition;
  const edgeFade = Math.min(50, Math.max(0, perspective?.edgeFade ?? 0));
  const edgeMask = edgeFade > 0 ? `linear-gradient(to right, transparent, currentColor ${edgeFade}%, currentColor ${100 - edgeFade}%, transparent), linear-gradient(to bottom, transparent, currentColor ${edgeFade}%, currentColor ${100 - edgeFade}%, transparent)` : void 0;
  const revealProgress = useRevealProgress(
    motionValues.reveal,
    status === "ready"
  );
  const toScreen = React.useCallback(
    (point) => [
      camera.x + camera.k * point[0],
      camera.y + camera.k * point[1]
    ],
    [camera]
  );
  const context = {
    active,
    camera,
    cameraTransition,
    chartId,
    clickToZoom,
    consumeDrag,
    features,
    focusedKey,
    focusFeature,
    focusMaxZoom,
    focusPoint,
    format,
    height: plotHeight,
    margin,
    motion: motionValues,
    path,
    pointer,
    projection,
    reset,
    revealProgress,
    setActive,
    setPointer,
    toScreen,
    valueExtent,
    width: plotWidth,
    zoomBy
  };
  const zoomed = focusedKey !== null || !sameCamera(camera, initialCamera);
  const onKeyDown = (event) => {
    const { key } = event;
    if (key === "Escape") {
      event.preventDefault();
      if (zoomed) {
        reset();
      } else {
        setActive(null);
      }
      return;
    }
    if (key === "Enter" || key === " ") {
      if (clickToZoom && active?.kind === "feature") {
        event.preventDefault();
        if (focusedKey === features[active.index]?.key) {
          reset();
        } else {
          focusFeature(active.index);
        }
      }
      return;
    }
    if ((zoomEnabled || clickToZoom) && (key === "+" || key === "=" || key === "-" || key === "_")) {
      event.preventDefault();
      zoomBy(
        key === "+" || key === "=" ? KEY_ZOOM_FACTOR : 1 / KEY_ZOOM_FACTOR
      );
      return;
    }
    const mapped = VERTICAL_TO_HORIZONTAL[key] ?? key;
    const position = active?.kind === "feature" ? order.indexOf(active.index) : -1;
    const next = nextIndexForKey(
      mapped,
      position === -1 ? null : position,
      order.length
    );
    if (next === void 0 || next === null) {
      return;
    }
    event.preventDefault();
    setPointer(null);
    setActive({ index: order[next], kind: "feature", source: "keyboard" });
  };
  const announcement = React.useMemo(() => {
    if (!active) {
      return "";
    }
    if (active.kind === "marker") {
      return active.label;
    }
    const entry = features[active.index];
    if (!entry) {
      return "";
    }
    return messages.activePoint(
      entry.name,
      entry.value === null ? messages.noData : format.value(entry.value)
    );
  }, [active, features, messages, format]);
  const elements = flattenChartChildren(children);
  const background = elements.filter(
    (el) => choroplethLayerOf(el) === "background"
  );
  const cameraLayer = elements.filter(
    (el) => choroplethLayerOf(el) === "camera"
  );
  const screenLayer = elements.filter(
    (el) => choroplethLayerOf(el) === "screen"
  );
  const htmlLayer = elements.filter((el) => choroplethLayerOf(el) === "html");
  const sizeStyle = height === void 0 ? { aspectRatio } : { height };
  const label = ariaLabel ?? messages.map;
  const ready = status === "ready";
  return <ChoroplethProvider value={context}>
      <div
    {...props}
    data-slot="chart"
    data-chart="choropleth"
    data-status={status}
    className={cn("relative flex w-full flex-col gap-3", className)}
    style={{ ...style }}
  >
        <ChartSummary id={summaryId}>{summary}</ChartSummary>
        <div
    ref={containerRef}
    className="relative w-full"
    style={{ ...sizeStyle }}
  >
          {ready ? <div
    role={interactive ? "group" : "img"}
    aria-label={label}
    aria-describedby={[summary ? summaryId : null, interactive ? hintId : null].filter(Boolean).join(" ") || void 0}
    aria-roledescription={interactive ? messages.map : void 0}
    tabIndex={interactive && features.length ? 0 : void 0}
    onKeyDown={interactive ? onKeyDown : void 0}
    onBlur={interactive ? (event) => {
      if (!event.currentTarget.contains(
        event.relatedTarget
      )) {
        setActive(null);
      }
    } : void 0}
    className={cn(
      "absolute inset-0 overflow-hidden rounded-md",
      interactive && CHART_FOCUS_RING
    )}
  >
              {background}
              <div
    className="absolute inset-0"
    style={{
      ...perspective ? { perspective: perspective.depth ?? DEFAULT_DEPTH } : void 0
    }}
  >
                <motion.div
    className="absolute inset-0"
    initial={false}
    animate={angles}
    transition={angleTransition}
    style={{
      ...edgeMask ? {
        maskComposite: "intersect",
        maskImage: edgeMask,
        WebkitMaskComposite: "source-in",
        WebkitMaskImage: edgeMask
      } : void 0
    }}
  >
                  <svg
    ref={svgRef}
    width={width}
    height={measuredHeight}
    className={cn("block", zoomEnabled && "touch-none")}
    aria-hidden="true"
    onPointerDown={interactive ? onPointerDown : void 0}
    onPointerMove={interactive ? onPointerMove : void 0}
    onPointerUp={interactive ? endDrag : void 0}
    onPointerCancel={interactive ? endDrag : void 0}
    onPointerLeave={interactive ? () => {
      if (perspective?.overview?.view === "pointer") {
        setPointerFraction(0.5);
      }
    } : void 0}
  >
                    <g transform={`translate(${margin.left},${margin.top})`}>
                      {interactive ? <rect
    data-slot="choropleth-backdrop"
    width={plotWidth}
    height={plotHeight}
    fill="transparent"
    onClick={() => {
      if (consumeDrag()) {
        return;
      }
      if (clickToZoom && focusedKey !== null) {
        reset();
      }
    }}
  /> : null}
                      <g
    data-slot="choropleth-camera"
    data-zoom={camera.k.toFixed(3)}
    transform={`translate(${camera.x},${camera.y}) scale(${camera.k})`}
    opacity={revealProgress}
  >
                        {cameraLayer}
                      </g>
                      {screenLayer}
                    </g>
                  </svg>
                </motion.div>
              </div>
              <div
    data-slot="chart-overlay"
    className="pointer-events-none absolute inset-0"
  >
                {htmlLayer}
              </div>
              {interactive ? <>
                  <p id={hintId} className="sr-only">
                    {messages.mapKeyboardHint}
                  </p>
                  <ChartLiveRegion>{announcement}</ChartLiveRegion>
                </> : null}
            </div> : <ChartState
    status={status}
    onRetry={onRetry}
    shape="block"
    aria-label={status === "loading" ? loadingLabel : void 0}
  />}
        </div>
      </div>
    </ChoroplethProvider>;
}
import {
  ChoroplethBackground
} from "./choropleth-background";
import { useChoropleth, useChoroplethCamera } from "./choropleth-context";
import {
  ChoroplethDotGrid
} from "./choropleth-dot-grid";
import {
  ChoroplethFeature
} from "./choropleth-feature";
import {
  ChoroplethGraticule
} from "./choropleth-graticule";
import {
  ChoroplethMarker
} from "./choropleth-marker";
import {
  ChoroplethTooltip
} from "./choropleth-tooltip";
var stdin_default = ChoroplethChart;
export {
  ChoroplethBackground,
  ChoroplethChart,
  ChoroplethDotGrid,
  ChoroplethFeature,
  ChoroplethGraticule,
  ChoroplethMarker,
  ChoroplethTooltip,
  stdin_default as default,
  useChoropleth,
  useChoroplethCamera
};
