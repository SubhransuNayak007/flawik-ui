import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealZoomTransition = ({
  children,
  className,
  duration = 1080,
  onRest,
  transitionKey
}) => <ShaderRevealTransition
  className={className}
  duration={duration}
  onRest={onRest}
  transitionKey={transitionKey}
  variant="zoom"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealZoomTransition;
export {
  stdin_default as default
};
