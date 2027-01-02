import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ColorPanels } from '@paper-design/shaders-react';

export default function PaperColorPanels({
  colorBack = "#0A0A0A",
  colors = ["#FFFFFF","#A3A3A3","#007AFF","#4DA3FF","#262626"],
  density = 3,
  fadeIn = 1,
  fadeOut = 0.3,
  speed = 0.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <ColorPanels
      colorBack={colorBack}
      colors={colors}
      density={density}
      fadeIn={fadeIn}
      fadeOut={fadeOut}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
