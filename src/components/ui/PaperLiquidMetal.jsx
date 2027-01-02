import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { LiquidMetal } from '@paper-design/shaders-react';

export default function PaperLiquidMetal({
  colorBack = "#0A0A0A",
  colorTint = "#FFFFFF",
  distortion = 0.07,
  repetition = 2,
  shape = "diamond",
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <LiquidMetal
      colorBack={colorBack}
      colorTint={colorTint}
      distortion={distortion}
      repetition={repetition}
      shape={shape}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
