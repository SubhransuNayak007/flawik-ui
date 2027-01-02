"use client";
import * as React from "react";
import { chartMessages } from "./chart-messages";
const ChartMessagesContext = React.createContext(chartMessages);
function ChartMessagesProvider({
  messages,
  children
}) {
  const merged = React.useMemo(
    () => messages ? { ...chartMessages, ...messages } : chartMessages,
    [messages]
  );
  return <ChartMessagesContext.Provider value={merged}>
      {children}
    </ChartMessagesContext.Provider>;
}
function useChartMessages() {
  return React.useContext(ChartMessagesContext);
}
function chartPointerExit(clear) {
  if (!clear) {
    return {};
  }
  return {
    onPointerCancel: clear,
    onPointerLeave(event) {
      if (event.pointerType !== "touch") {
        clear();
      }
    }
  };
}
function ChartSummary({
  id,
  children
}) {
  if (!children) {
    return null;
  }
  return <p id={id} className="sr-only">
      {children}
    </p>;
}
function ChartLiveRegion({ children }) {
  return <p
    data-slot="chart-live-region"
    role="status"
    aria-live="polite"
    aria-atomic="true"
    className="sr-only"
  >
      {children}
    </p>;
}
function nextIndexForKey(key, current, count, orientation = "horizontal") {
  if (count <= 0) {
    return;
  }
  const forward = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
  const backward = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  if (key === forward) {
    return current === null ? 0 : Math.min(count - 1, current + 1);
  }
  if (key === backward) {
    return current === null ? count - 1 : Math.max(0, current - 1);
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return count - 1;
  }
  if (key === "Escape") {
    return null;
  }
}
const CHART_FOCUS_RING = "outline-none focus-ring";
export {
  CHART_FOCUS_RING,
  ChartLiveRegion,
  ChartMessagesProvider,
  ChartSummary,
  chartPointerExit,
  nextIndexForKey,
  useChartMessages
};
