import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Spiral } from '@paper-design/shaders-react';

export default function PaperSpiral({
  colorBack = "#0A0A0A",
  colorFront = "#4DA3FF",
  density = 1,
  strokeWidth = 0.5,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Spiral
      colorBack={colorBack}
      colorFront={colorFront}
      density={density}
      strokeWidth={strokeWidth}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
