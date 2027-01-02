"use client";
import * as React from "react";
const RadarContext = React.createContext(null);
const RadarProvider = RadarContext.Provider;
function useRadar() {
  const value = React.useContext(RadarContext);
  if (!value) {
    throw new Error("useRadar must be used inside RadarChart.");
  }
  return value;
}
export {
  RadarProvider,
  useRadar
};
