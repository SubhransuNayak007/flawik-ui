"use client";
import {
  useChartFamilyMessages,
  useChartMessages
} from "../chart";
import * as React from "react";
const radialChartMessages = {
  gauge: "Gauge",
  radialKeyboardHint: "Use the arrow keys to move between segments, Home and End to jump to the first and last.",
  total: "Total"
};
function useRadialMessages() {
  const base = useChartMessages();
  const radial = useChartFamilyMessages(radialChartMessages);
  return React.useMemo(() => ({ ...base, ...radial }), [base, radial]);
}
export {
  radialChartMessages,
  useRadialMessages
};
