import React from 'react';
import PaperLensDistortion from './PaperLensDistortion';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/arch/vase.jpg",
    "spread": 0.6,
    "count": 35,
    "dispersion": 1,
    "swirl": 0.35
  },
  light: {
    "image": "/images/arch/vase.jpg",
    "spread": 0.4,
    "count": 24,
    "dispersion": 0.6,
    "swirl": 0.2
  },
};

export default function PaperLensDistortionShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperLensDistortion
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
