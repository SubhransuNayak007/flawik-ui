"use client";
import {
  useChartFamilyMessages,
  useChartMessages
} from "../chart";
import * as React from "react";
const choroplethMessages = {
  map: "Map",
  mapKeyboardHint: "Use the arrow keys to move between regions, Home and End to jump to the first and last, Enter to zoom to a region, plus and minus to zoom, and Escape to zoom out.",
  noData: "No data",
  value: "Value"
};
function useChoroplethMessages() {
  const chart = useChartMessages();
  const map = useChartFamilyMessages(choroplethMessages);
  return React.useMemo(() => ({ ...chart, ...map }), [chart, map]);
}
export {
  choroplethMessages,
  useChoroplethMessages
};
