import React from "react";
import RouteMatrix from "./smooth/route-matrix";
const models = ["Flash", "Sonnet", "o4-mini", "Pro"];
const profiles = [
  { id: "cost", label: "Cost", price: "$0.0026", shares: [68, 0, 32, 0] },
  {
    id: "balanced",
    label: "Balanced",
    price: "$0.0046",
    shares: [33, 22, 38, 7]
  },
  {
    id: "quality",
    label: "Quality",
    price: "$0.0089",
    shares: [5, 28, 12, 55]
  }
];
function RouteMatrixDemo() {
  return <RouteMatrix models={models} profiles={profiles} />;
}
export {
  RouteMatrixDemo as default
};
