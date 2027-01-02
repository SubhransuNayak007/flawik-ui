import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Heatmap } from '@paper-design/shaders-react';

export default function PaperHeatmap({
  image = "/images/cats/moon-cat.jpg",
  colorBack = "#0A0A0A",
  colors = ["#0A0A0A","#262626","#525252","#007AFF","#4DA3FF","#E5E5E5","#FFFFFF"],
  contour = 0.5,
  innerGlow = 0.5,
  outerGlow = 0.5,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Heatmap
      image={image}
      colorBack={colorBack}
      colors={colors}
      contour={contour}
      innerGlow={innerGlow}
      outerGlow={outerGlow}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
