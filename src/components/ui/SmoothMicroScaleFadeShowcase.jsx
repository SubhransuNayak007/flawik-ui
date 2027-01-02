import React from "react";
"use client";
import MicroScaleFade from "./smooth/micro-scale-fade";
function MicroScaleFadeDemo() {
  return <div className="grid min-h-56 w-full place-items-center px-4 text-center">
      <MicroScaleFade className="font-allo-display font-semibold text-5xl tracking-tight">
        A quiet detail.
      </MicroScaleFade>
    </div>;
}
export {
  MicroScaleFadeDemo as default
};
