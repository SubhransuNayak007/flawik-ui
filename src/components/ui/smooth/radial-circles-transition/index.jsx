import React from "react";
"use client";
import SdfBlobTransition from "../sdf-blob-transition";
const RadialCirclesTransition = ({
  children,
  className,
  duration = 1120,
  onRest,
  transitionKey
}) => <SdfBlobTransition
  className={className}
  duration={duration}
  onRest={onRest}
  transitionKey={transitionKey}
  variant="radial"
>
    {children}
  </SdfBlobTransition>;
var stdin_default = RadialCirclesTransition;
export {
  stdin_default as default
};
