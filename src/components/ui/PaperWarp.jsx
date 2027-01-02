import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Warp } from '@paper-design/shaders-react';

export default function PaperWarp({
  colors = ["#0A0A0A","#007AFF","#171717","#4DA3FF"],
  proportion = 0.45,
  softness = 1,
  distortion = 0.25,
  swirl = 0.8,
  shape = "checks",
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Warp
      colors={colors}
      proportion={proportion}
      softness={softness}
      distortion={distortion}
      swirl={swirl}
      shape={shape}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
