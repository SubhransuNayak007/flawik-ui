"use client";
import * as React from "react";
const ChoroplethContext = React.createContext(
  null
);
const ChoroplethProvider = ChoroplethContext.Provider;
function useChoropleth() {
  const value = React.useContext(ChoroplethContext);
  if (!value) {
    throw new Error(
      "Choropleth parts must be rendered inside ChoroplethChart."
    );
  }
  return value;
}
function useChoroplethCamera() {
  const { focusFeature, focusPoint, reset, focusedKey, zoomBy, camera } = useChoropleth();
  return {
    focusedKey,
    focusFeature,
    focusPoint,
    reset,
    transform: camera,
    zoomBy
  };
}
function withChoroplethLayer(component, layer) {
  const marked = component;
  marked.choroplethLayer = layer;
  return marked;
}
function choroplethLayerOf(element) {
  const type = element.type;
  return (typeof type === "function" || typeof type === "object" ? type?.choroplethLayer : void 0) ?? "camera";
}
export {
  ChoroplethProvider,
  choroplethLayerOf,
  useChoropleth,
  useChoroplethCamera,
  withChoroplethLayer
};
