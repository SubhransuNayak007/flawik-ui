import React from "react";
"use client";
import ShaderRevealTransition from "../shader-reveal-transition";
const ShaderRevealWipeTransition = ({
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
  variant="wipe"
>
    {children}
  </ShaderRevealTransition>;
var stdin_default = ShaderRevealWipeTransition;
export {
  stdin_default as default
};
