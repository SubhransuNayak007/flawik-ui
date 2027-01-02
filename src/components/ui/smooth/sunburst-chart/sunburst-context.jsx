"use client";
import * as React from "react";
const SunburstContext = React.createContext(null);
const SunburstProvider = SunburstContext.Provider;
function useSunburst() {
  const value = React.useContext(SunburstContext);
  if (!value) {
    throw new Error("useSunburst must be used inside SunburstChart.");
  }
  return value;
}
function useSunburstBreadcrumbItems() {
  const { breadcrumb, zoomTo } = useSunburst();
  return { items: breadcrumb, zoomTo };
}
export {
  SunburstProvider,
  useSunburst,
  useSunburstBreadcrumbItems
};
