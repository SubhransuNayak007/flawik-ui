import React from "react";
"use client";
import ShortSlideDown from "./smooth/short-slide-down";
const ShortSlideDownDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
    <ShortSlideDown
  className="font-bold text-4xl tracking-tight"
  phrases={["Words drop down", "Lines stack centered", "Build the column"]}
/>
  </div>;
var stdin_default = ShortSlideDownDemo;
export {
  stdin_default as default
};
