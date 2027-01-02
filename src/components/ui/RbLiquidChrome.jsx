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
  vec2 ptr = (uPointer.xy - 0.5) * 0.6;
  float t = uTime * 0.55;
  vec2 p = uv * 2.2 + ptr;
  for (int i = 0; i < 4; i++) {
    p.x += 0.35 / float(i + 1) * sin(float(i + 2) * p.y + t);
    p.y += 0.35 / float(i + 1) * cos(float(i + 2) * p.x + t * 0.9);
  }
  float sheen = 0.5 + 0.5 * sin(p.x + p.y);
  float spec = pow(sheen, 5.0);
  vec3 col = vec3(sheen * 0.72 + 0.08);
  col = mix(col, uAccent, spec * 0.35);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbLiquidChrome({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Liquid chrome shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
