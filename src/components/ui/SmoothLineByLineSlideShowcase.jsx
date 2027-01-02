import React from "react";
"use client";
import LineByLineSlide from "./smooth/line-by-line-slide";
const LineByLineSlideDemo = () => <div className="flex min-h-[300px] flex-col items-center justify-center gap-6 text-center">
    <LineByLineSlide className="font-bold text-4xl tracking-tight">
      {"Beautiful by design.\nPowerful by nature."}
    </LineByLineSlide>
    <LineByLineSlide
  className="text-lg text-muted-foreground"
  delay={400}
  lines={["Per-line slide reveal.", "Apple landing page vibes."]}
/>
  </div>;
var stdin_default = LineByLineSlideDemo;
export {
  stdin_default as default
};
