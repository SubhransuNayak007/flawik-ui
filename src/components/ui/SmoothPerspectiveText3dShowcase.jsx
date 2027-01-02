import React from "react";
"use client";
import PerspectiveText3D from "./smooth/perspective-text-3d";
function PerspectiveText3DDemo() {
  return <div className="grid min-h-48 w-full place-items-center px-4">
      <PerspectiveText3D
    className="text-center font-bold text-4xl leading-tight"
    depth={36}
    driver="pointer"
    split="lines"
    text={"Depth on\nevery line"}
  />
    </div>;
}
export {
  PerspectiveText3DDemo as default
};
