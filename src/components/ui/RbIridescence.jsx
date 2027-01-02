import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uPointer;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  float d = length(uv - (uPointer.xy - 0.5) * 0.4);
  float wave = 0.5 + 0.5 * sin(uv.x * 5.0 + uTime + sin(uv.y * 4.0 - uTime * 0.8));
  float ring = 0.5 + 0.5 * cos(d * 10.0 - uTime * 1.4);
  float base = mix(0.12, 0.92, wave * 0.65 + ring * 0.35);
  vec3 col = mix(vec3(base), uAccent, ring * 0.45);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbIridescence({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Monochrome and blue iridescence shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
