import React from "react";
"use client";
import SharedAxisX from "./smooth/shared-axis-x";
const SharedAxisXDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
    <SharedAxisX
  className="font-bold text-4xl tracking-tight"
  phrases={[
    "Move with purpose.",
    "Direction matters.",
    "Axis of progress."
  ]}
/>
  </div>;
var stdin_default = SharedAxisXDemo;
export {
  stdin_default as default
};
