"use client";
import * as React from "react";
const GanttContext = React.createContext(null);
const GanttProvider = GanttContext.Provider;
function useGantt() {
  const value = React.useContext(GanttContext);
  if (!value) {
    throw new Error("useGantt must be used inside GanttChart.");
  }
  return value;
}
function useOptionalGantt() {
  return React.useContext(GanttContext);
}
function useGanttHover() {
  return useGantt().hover;
}
const LayerContext = React.createContext(null);
const GanttLayerProvider = LayerContext.Provider;
function useGanttLayer() {
  return React.useContext(LayerContext);
}
const RowContext = React.createContext(null);
const GanttRowProvider = RowContext.Provider;
function useGanttRow() {
  return React.useContext(RowContext);
}
function ganttPart(component) {
  const marked = component;
  marked.ganttPart = true;
  return marked;
}
function isGanttPart(element) {
  const type = element.type;
  return (typeof type === "function" || typeof type === "object") && type?.ganttPart === true;
}
export {
  GanttLayerProvider,
  GanttProvider,
  GanttRowProvider,
  ganttPart,
  isGanttPart,
  useGantt,
  useGanttHover,
  useGanttLayer,
  useGanttRow,
  useOptionalGantt
};
