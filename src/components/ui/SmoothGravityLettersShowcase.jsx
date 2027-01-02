import React from "react";
"use client";
import GravityLetters from "./smooth/gravity-letters";
function GravityLettersDemo() {
  return <div className="flex w-full flex-col items-center gap-8 px-4 py-8">
      <GravityLetters
    className="h-40 w-full max-w-xl font-bold text-[clamp(1.5rem,10vw,3rem)] text-foreground"
    text="Gravity Letters"
    trigger="hover"
  />
    </div>;
}
export {
  GravityLettersDemo as default
};
