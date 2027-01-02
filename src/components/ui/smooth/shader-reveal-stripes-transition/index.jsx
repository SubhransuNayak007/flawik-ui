import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealStripesTransition = ({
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
  variant="stripes"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealStripesTransition;
export {
  stdin_default as default
};
