import React from 'react';
import RbShaderStage from './RbShaderStage';

const META_FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uPointer;
uniform float uDark;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 st = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 ptr = (uPointer.xy - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);

  float field = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 center = vec2(
      sin(uTime * (0.7 + fi * 0.13) + fi * 1.4) * 0.36,
      cos(uTime * (0.6 + fi * 0.11) + fi * 2.1) * 0.24
    );
    float d = length(st - center);
    field += 0.016 / max(d * d, 0.002);
  }
  float pd = length(st - ptr);
  field += 0.02 / max(pd * pd, 0.002);

  float blob = smoothstep(0.95, 1.12, field);
  float rim = smoothstep(0.85, 0.96, field) - blob;

  float bg = uDark > 0.5 ? 0.07 : 0.98;
  float ink = uDark > 0.5 ? 0.92 : 0.10;
  float shade = mix(bg, ink, blob);
  vec3 col = vec3(shade, shade, shade);
  col = mix(col, uAccent, rim * 0.85);

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbMetaBalls({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={META_FRAG}
      ariaLabel="Interactive metaballs"
      className={`h-[210px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
