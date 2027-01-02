import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealCircleTransition = ({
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
  variant="circle"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealCircleTransition;
export {
  stdin_default as default
};
