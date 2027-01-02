import React from "react";
"use client";
import DepthParallaxWords from "./smooth/depth-parallax-words";
function DepthParallaxWordsDemo() {
  return <div className="grid min-h-56 w-full place-items-center px-4 text-center">
      <DepthParallaxWords className="font-allo-display font-semibold text-4xl tracking-tight">
        Beyond the horizon.
      </DepthParallaxWords>
    </div>;
}
export {
  DepthParallaxWordsDemo as default
};
