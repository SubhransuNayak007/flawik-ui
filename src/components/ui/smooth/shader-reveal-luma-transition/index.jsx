import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealLumaTransition = ({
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
  variant="luma"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealLumaTransition;
export {
  stdin_default as default
};
