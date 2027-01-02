import React from "react";
import RefractionControls from "./smooth/refraction-controls";
const fullCanvas = true;
function RefractionControlsDemo() {
  return <RefractionControls
    background="/examples/gallery-art/refraction-silver.svg"
    className="aspect-auto h-[var(--demo-stage-height,20rem)] rounded-none border-none"
    sliderLabel="Glass slider"
    switchLabel="Glass switch"
  />;
}
export {
  RefractionControlsDemo as default,
  fullCanvas
};
