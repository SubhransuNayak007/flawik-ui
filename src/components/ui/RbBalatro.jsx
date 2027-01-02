import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  float r = length(uv);
  float a = atan(uv.y, uv.x) + r * 3.2 - uTime * 0.6;
  float swirl = 0.5 + 0.5 * sin(a * 4.0 + sin(r * 8.0 - uTime));
  vec3 col = mix(vec3(0.08), vec3(0.24), swirl);
  col = mix(col, uAccent, smoothstep(0.65, 1.0, swirl) * 0.55);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbBalatro({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Balatro swirl shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
