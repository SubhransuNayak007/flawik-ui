"use client";
import * as React from "react";
const CartesianChartContext = React.createContext(null);
const CartesianChartProvider = CartesianChartContext.Provider;
function useChart() {
  const value = React.useContext(CartesianChartContext);
  if (!value) {
    throw new Error(
      "useChart must be used inside a chart root such as LineChart or AreaChart."
    );
  }
  return value;
}
function useOptionalChart() {
  return React.useContext(CartesianChartContext);
}
function withChartRole(component, role) {
  const marked = component;
  marked.chartRole = role;
  return marked;
}
function flattenChartChildren(children) {
  const out = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) {
      return;
    }
    if (child.type === React.Fragment) {
      out.push(
        ...flattenChartChildren(
          child.props.children
        )
      );
      return;
    }
    out.push(child);
  });
  return out;
}
function chartRoleOf(element) {
  const type = element.type;
  return typeof type === "function" || typeof type === "object" ? type?.chartRole : void 0;
}
export {
  CartesianChartProvider,
  chartRoleOf,
  flattenChartChildren,
  useChart,
  useOptionalChart,
  withChartRole
};
