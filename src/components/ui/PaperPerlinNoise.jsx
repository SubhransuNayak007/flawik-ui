import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { PerlinNoise } from '@paper-design/shaders-react';

export default function PaperPerlinNoise({
  colorBack = "#0A0A0A",
  colorFront = "#4DA3FF",
  proportion = 0.35,
  softness = 0.1,
  speed = 0.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <PerlinNoise
      colorBack={colorBack}
      colorFront={colorFront}
      proportion={proportion}
      softness={softness}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
