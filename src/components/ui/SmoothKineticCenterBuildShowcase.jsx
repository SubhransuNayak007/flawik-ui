import React from "react";
"use client";
import KineticCenterBuild from "./smooth/kinetic-center-build";
const KineticCenterBuildDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
    <KineticCenterBuild
  className="font-bold text-[clamp(1.5rem,9vw,2.25rem)] tracking-tight"
  phrases={["Words push left", "Type locks center", "Build the line"]}
/>
  </div>;
var stdin_default = KineticCenterBuildDemo;
export {
  stdin_default as default
};
