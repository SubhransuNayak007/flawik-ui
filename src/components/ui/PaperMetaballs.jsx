import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Metaballs } from '@paper-design/shaders-react';

export default function PaperMetaballs({
  colorBack = "#0A0A0A",
  colors = ["#FFFFFF","#A3A3A3","#007AFF","#4DA3FF","#262626"],
  count = 10,
  size = 0.83,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Metaballs
      colorBack={colorBack}
      colors={colors}
      count={count}
      size={size}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
