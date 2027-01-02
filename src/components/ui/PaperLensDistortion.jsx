import React from 'react';
import { LensDistortion } from '@paper-design/shaders-react';

export default function PaperLensDistortion({
  image = "/images/arch/vase.jpg",
  spread = 0.6,
  count = 35,
  dispersion = 1,
  swirl = 0.35,
  style,
  ...props
}) {
  return (
    <LensDistortion
      image={image}
      spread={spread}
      count={count}
      dispersion={dispersion}
      swirl={swirl}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
