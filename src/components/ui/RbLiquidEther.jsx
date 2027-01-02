import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uPointer;
uniform float uDark;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 st = vUv * 2.0 - 1.0;
  st.x *= uResolution.x / max(uResolution.y, 1.0);
  vec2 ptr = (uPointer.xy * 2.0 - 1.0);
  float dist = length(st - ptr);
  float swirl = sin(st.x * 3.0 + uTime * 0.7) * cos(st.y * 3.0 - uTime * 0.5);
  float plume = exp(-dist * 2.4) + 0.45 * (0.5 + 0.5 * swirl);
  float bg = uDark > 0.5 ? 0.06 : 0.96;
  vec3 col = mix(vec3(bg), uAccent, clamp(plume * 0.55, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbLiquidEther({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Liquid ether shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
