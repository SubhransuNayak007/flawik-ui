import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealPlanetaryTransition = ({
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
  variant="planetary"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealPlanetaryTransition;
export {
  stdin_default as default
};
