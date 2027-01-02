import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Voronoi } from '@paper-design/shaders-react';

export default function PaperVoronoi({
  colors = ["#007AFF","#FFFFFF"],
  colorGlow = "#FFFFFF",
  colorGap = "#0A0A0A",
  distortion = 0.4,
  gap = 0.04,
  speed = 0.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Voronoi
      colors={colors}
      colorGlow={colorGlow}
      colorGap={colorGap}
      distortion={distortion}
      gap={gap}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
