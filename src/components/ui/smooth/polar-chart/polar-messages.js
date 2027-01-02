"use client";
import {
  useChartFamilyMessages,
  useChartMessages
} from "../chart";
import * as React from "react";
const polarChartMessages = {
  radarKeyboardHint: "Use the left and right arrow keys to move between metrics, and the up and down arrow keys to move between series.",
  sliceKeyboardHint: "Use the arrow keys to move between slices, Home and End to jump to the first and last.",
  sunburstBreadcrumb: "Hierarchy",
  sunburstHint: "Select a segment to zoom in.",
  sunburstHintZoomed: "Select the centre or press Escape to zoom out.",
  sunburstKeyboardHint: "Use the arrow keys to move between segments, Enter to zoom into one, and Escape to zoom out.",
  sunburstZoomOut: (parent) => `Zoom out to ${parent}`,
  total: "Total"
};
function usePolarMessages() {
  const base = useChartMessages();
  const polar = useChartFamilyMessages(polarChartMessages);
  return React.useMemo(() => ({ ...base, ...polar }), [base, polar]);
}
export {
  polarChartMessages,
  usePolarMessages
};
