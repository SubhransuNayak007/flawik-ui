"use client";
import * as React from "react";
const LiveLineChartContext = React.createContext(null);
function useLiveLineChart() {
  const value = React.useContext(LiveLineChartContext);
  if (!value) {
    throw new Error("useLiveLineChart must be used inside a LiveLineChart.");
  }
  return value;
}
const LiveLineChartProvider = LiveLineChartContext.Provider;
export {
  LiveLineChartProvider,
  useLiveLineChart
};
