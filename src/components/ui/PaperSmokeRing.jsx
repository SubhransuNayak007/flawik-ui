import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { SmokeRing } from '@paper-design/shaders-react';

export default function PaperSmokeRing({
  colorBack = "#0A0A0A",
  colors = ["#FFFFFF","#4DA3FF"],
  noiseScale = 3,
  thickness = 0.65,
  speed = 0.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <SmokeRing
      colorBack={colorBack}
      colors={colors}
      noiseScale={noiseScale}
      thickness={thickness}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
