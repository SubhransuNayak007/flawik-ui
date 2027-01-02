import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Water } from '@paper-design/shaders-react';

export default function PaperWater({
  image = "/images/arch/vase.jpg",
  colorBack = "#0A0A0A",
  colorHighlight = "#FFFFFF",
  highlights = 0.07,
  waves = 0.3,
  caustic = 0.1,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Water
      image={image}
      colorBack={colorBack}
      colorHighlight={colorHighlight}
      highlights={highlights}
      waves={waves}
      caustic={caustic}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
