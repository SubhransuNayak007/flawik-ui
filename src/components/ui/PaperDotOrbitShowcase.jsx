import React from 'react';
import PaperDotOrbit from './PaperDotOrbit';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#FFFFFF",
      "#A3A3A3",
      "#007AFF",
      "#4DA3FF"
    ],
    "size": 1,
    "spreading": 1
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#0A0A0A",
      "#525252",
      "#007AFF",
      "#4DA3FF"
    ],
    "size": 1,
    "spreading": 1
  },
};

export default function PaperDotOrbitShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperDotOrbit
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
