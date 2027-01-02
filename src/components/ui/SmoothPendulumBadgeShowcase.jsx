import React from "react";
import PendulumBadge from "./smooth/pendulum-badge";
const fullCanvas = true;
function PendulumBadgeDemo() {
  return <PendulumBadge
    className="h-[var(--demo-stage-height,30rem)] min-h-88"
    detail="Design & engineering"
    firstName="Atlas"
    lastName="Studio"
    serial="Studio 01"
  />;
}
export {
  PendulumBadgeDemo as default,
  fullCanvas
};
