import React from "react";
"use client";
import ShortSlideRight from "./smooth/short-slide-right";
const ShortSlideRightDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
    <ShortSlideRight
  className="font-bold text-4xl tracking-tight"
  phrases={[
    "Move with intent.",
    "Words glide across.",
    "Build the rhythm."
  ]}
/>
  </div>;
var stdin_default = ShortSlideRightDemo;
export {
  stdin_default as default
};
