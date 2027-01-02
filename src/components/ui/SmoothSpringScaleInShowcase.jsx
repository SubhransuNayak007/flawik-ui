import React from "react";
"use client";
import SpringScaleIn from "./smooth/spring-scale-in";
function SpringScaleInDemo() {
  return <div className="grid min-h-56 w-full place-items-center px-4 text-center">
      <SpringScaleIn className="font-allo-display font-semibold text-4xl tracking-tight sm:text-5xl">
        Nothing stands still.
      </SpringScaleIn>
    </div>;
}
export {
  SpringScaleInDemo as default
};
