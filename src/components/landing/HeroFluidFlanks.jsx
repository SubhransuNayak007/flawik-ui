import React, { useEffect, useState } from 'react';
import GradientWaveBackground from '../ui/backgrounds/GradientWaveBackground';
import PixelCloud from '../ui/backgrounds/PixelCloud';

/* Reads wave and pixel-cloud palettes straight from CSS tokens on .flw-home
   so zero hued hex literals live in JS and theme toggles update live. */
function readHeroPalettes() {
  const scope =
    typeof document !== 'undefined'
      ? document.querySelector('.flw-home') || document.documentElement
      : null;

  const waveFb = { deep: '#06080d', mid: '#091326', line: '#cfe6ff', edge: '#0071eb' };
  const cloudFb = { cloud: '#ffffff', skyTop: '#7ab3ef', skyBottom: '#dceeff' };

  if (!scope) return { wave: waveFb, cloud: cloudFb };
  const cs = getComputedStyle(scope);
  const pick = (name, fb) => {
    const v = cs.getPropertyValue(name).trim();
    return /^#[0-9a-f]{6}$/i.test(v) ? v : fb;
  };
  return {
    wave: {
      deep: pick('--lw-wave-deep', waveFb.deep),
      mid: pick('--lw-wave-mid', waveFb.mid),
      line: pick('--lw-wave-line', waveFb.line),
      edge: pick('--lw-wave-edge', waveFb.edge),
    },
    cloud: {
      cloud: pick('--lw-cloud-fill', cloudFb.cloud),
      skyTop: pick('--lw-cloud-top', cloudFb.skyTop),
      skyBottom: pick('--lw-cloud-bottom', cloudFb.skyBottom),
    },
  };
}

/**
 * Dual-mode Flawik hero backdrop using Flawik's own Three.js backgrounds:
 *  - Dark mode: `GradientWaveBackground` (HDR bloom cobalt & ice-white light ribbons)
 *  - Light mode: `PixelCloud` (blocky drifting pixel-art clouds over airy blue sky)
 * Imported synchronously so the liquidglass.onemorethink.dev View Transitions
 * sweep captures frame 1 of the incoming theme with zero suspense flash.
 */
export function HeroFluidFlanks({ isLight }) {
  const [palettes, setPalettes] = useState(() => readHeroPalettes());

  useEffect(() => {
    const sync = () => setPalettes(readHeroPalettes());
    sync();
    const id = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(id);
  }, [isLight]);

  return (
    <div className="flw-hero-flanks" aria-hidden="true">
      {isLight ? (
        <div className="flw-hero-cloud-wrap">
          <PixelCloud
            cloudColor={palettes.cloud.cloud}
            skyTopColor={palettes.cloud.skyTop}
            skyBottomColor={palettes.cloud.skyBottom}
            speed={0.85}
            count={6}
            pixelSize={6}
          />
        </div>
      ) : (
        <div className="flw-hero-wave-wrap">
          <GradientWaveBackground
            deepColor={palettes.wave.deep}
            midColor={palettes.wave.mid}
            lineColor={palettes.wave.line}
            edgeColor={palettes.wave.edge}
            speed={0.32}
            scale={1.05}
            refract={0.042}
            ripple={0.014}
            bloomStrength={0.72}
            threshold={0.72}
            exposure={1.08}
          />
        </div>
      )}
      <div className="flw-hero-grid" />
      <span className="flw-hero-beam flw-hero-beam--a" />
      <span className="flw-hero-beam flw-hero-beam--b" />
      <span className="flw-hero-beam flw-hero-beam--c" />
      <div className="flw-hero-flank-fade" />
    </div>
  );
}

export default HeroFluidFlanks;
