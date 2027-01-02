"use client";
import {
  CHART_CHROME,
  chartColorVar
} from "../chart";
import { geoGraticule } from "d3-geo";
import * as React from "react";
import { useChoropleth, withChoroplethLayer } from "./choropleth-context";
function ChoroplethGraticuleImpl({
  stroke,
  strokeWidth = 0.5,
  step = [10, 10],
  hideOnFocus = true
}) {
  const { path, focusedKey } = useChoropleth();
  const [lon, lat] = step;
  const d = React.useMemo(
    () => path(geoGraticule().step([lon, lat])()) ?? "",
    [path, lon, lat]
  );
  const hidden = hideOnFocus && focusedKey !== null;
  return <path
    data-slot="choropleth-graticule"
    d={d}
    fill="none"
    stroke={stroke ? chartColorVar(stroke) : CHART_CHROME.grid}
    strokeWidth={strokeWidth}
    vectorEffect="non-scaling-stroke"
    opacity={hidden ? 0 : 1}
    pointerEvents="none"
    className="transition-opacity duration-200 ease-out"
  />;
}
const ChoroplethGraticule = withChoroplethLayer(
  ChoroplethGraticuleImpl,
  "camera"
);
export {
  ChoroplethGraticule
};
