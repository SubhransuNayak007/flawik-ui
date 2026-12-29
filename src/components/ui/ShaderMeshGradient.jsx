import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * ShaderMeshGradient — animated 3D displaced mesh gradient shader built in
 * Three.js, tuned to Flawik's monochrome + single blue accent ramp.
 * Adapted from ruucm/shadergradient (@shadergradient/react, MIT).
 */

const VERT = `
uniform float uTime;
uniform float uSpeed;
uniform float uStrength;
uniform float uDensity;
varying float vHeight;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  float t = uTime * uSpeed;
  float w1 = sin(pos.x * uDensity + t) * cos(pos.y * uDensity * 0.8 + t * 0.7);
  float w2 = sin((pos.x * 0.6 - pos.y * 0.9) * uDensity * 1.4 - t * 0.9) * 0.5;
  float h = (w1 + w2) * uStrength;
  pos.z += h;
  vHeight = h;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}`;

const FRAG = `
uniform float uDark;
uniform float uTime;
uniform float uAccent;
uniform vec3 uBlue;
varying float vHeight;
varying vec2 vUv;

void main() {
  float n = clamp(vHeight * 0.55 + 0.5, 0.0, 1.0);
  // Pure monochrome luminance base (#0A0A0A .. #E5E5E5 on dark, #FFFFFF .. #525252 on light)
  vec3 low = uDark > 0.5 ? vec3(0.05) : vec3(0.84);
  vec3 mid = uDark > 0.5 ? vec3(0.18) : vec3(0.95);
  vec3 high = uDark > 0.5 ? vec3(0.82) : vec3(0.24);

  vec3 col = mix(low, mid, smoothstep(0.0, 0.55, n));
  col = mix(col, high, smoothstep(0.45, 1.0, n));

  // Single Flawik blue accent wave (#007AFF on light / #4DA3FF on dark)
  float band = smoothstep(0.42, 0.78, sin(vUv.x * 3.14159 + vUv.y * 2.1 + uTime * 0.28) * 0.5 + 0.5);
  col = mix(col, uBlue, band * n * uAccent);

  gl_FragColor = vec4(col, 1.0);
}`;

export default function ShaderMeshGradient({
  theme = 'dark',
  speed = 0.8,
  strength = 0.75,
  density = 1.6,
  accent = 0.45,
  className = '',
}) {
  const hostRef = useRef(null);
  const uniformsRef = useRef(null);

  useEffect(() => {
    const u = uniformsRef.current;
    if (!u) return;
    u.uDark.value = theme !== 'light' ? 1 : 0;
    u.uBlue.value.set(theme !== 'light' ? '#4DA3FF' : '#007AFF');
    u.uSpeed.value = speed;
    u.uStrength.value = strength;
    u.uDensity.value = density;
    u.uAccent.value = accent;
  }, [theme, speed, strength, density, accent]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, -1.6, 3.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(8, 5.2, 96, 64);
    const uniforms = {
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uStrength: { value: strength },
      uDensity: { value: density },
      uAccent: { value: accent },
      uDark: { value: theme !== 'light' ? 1 : 0 },
      uBlue: { value: new THREE.Color(theme !== 'light' ? '#4DA3FF' : '#007AFF') },
    };
    uniformsRef.current = uniforms;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      side: THREE.DoubleSide,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.35;
    scene.add(mesh);

    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const start = performance.now();

    const tick = (now) => {
      uniforms.uTime.value = reduceMotion ? 1.2 : (now - start) / 1000;
      renderer.render(scene, camera);
      if (!reduceMotion) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      uniformsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Animated 3D shader mesh gradient"
      className={`relative h-full w-full overflow-hidden rounded-[22px] border border-[var(--border)] ${className}`}
    />
  );
}
