import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealNoiseTransition = ({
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
  variant="noise"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealNoiseTransition;
export {
  stdin_default as default
};
