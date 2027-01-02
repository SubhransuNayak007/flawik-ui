import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform float uDark;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float bend = sin(uv.x * 4.5 + uTime * 0.7) * 0.18 + cos(uv.y * 3.0 - uTime * 0.5) * 0.14;
  float band = smoothstep(0.15, 0.85, fract(uv.y * 2.5 + bend));
  float bg = uDark > 0.5 ? 0.05 : 0.95;
  float ink = uDark > 0.5 ? 0.22 : 0.78;
  vec3 col = mix(vec3(bg), vec3(ink), band * 0.5);
  col = mix(col, uAccent, smoothstep(0.7, 1.0, band) * 0.45);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbColorBends({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Color bends shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
