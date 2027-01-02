import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealPushTransition = ({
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
  variant="push"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealPushTransition;
export {
  stdin_default as default
};
