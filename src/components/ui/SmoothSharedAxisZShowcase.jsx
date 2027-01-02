import React from "react";
"use client";
import SharedAxisZ from "./smooth/shared-axis-z";
const SharedAxisZDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
    <SharedAxisZ
  className="font-bold text-4xl tracking-tight"
  phrases={[
    "Zooming between states.",
    "Elevate and settle.",
    "Scale with purpose."
  ]}
/>
  </div>;
var stdin_default = SharedAxisZDemo;
export {
  stdin_default as default
};
