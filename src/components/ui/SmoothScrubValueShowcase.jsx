import React from "react";
import ScrubValue from "./smooth/scrub-value";
const fullCanvas = true;
function ScrubValueDemo() {
  return <div className="grid min-h-[var(--demo-stage-height,14rem)] w-full place-items-center px-4">
      <ScrubValue
    defaultValue={31}
    label="Radius"
    min={0}
    step={0.1}
    unit="px"
  />
    </div>;
}
export {
  ScrubValueDemo as default,
  fullCanvas
};
