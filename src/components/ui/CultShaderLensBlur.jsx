import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 v_texcoord;
  void main() {
    v_texcoord = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 v_texcoord;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  uniform float u_pixelRatio;
  uniform float u_time;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform vec3 u_color3;

  vec2 coord(in vec2 p) {
    p = p / u_resolution.xy;
    if (u_resolution.x > u_resolution.y) {
      p.x *= u_resolution.x / u_resolution.y;
      p.x += (u_resolution.y - u_resolution.x) / u_resolution.y / 2.0;
    } else {
      p.y *= u_resolution.y / u_resolution.x;
      p.y += (u_resolution.x - u_resolution.y) / u_resolution.x / 2.0;
    }
    p -= 0.5;
    p *= vec2(-1.0, 1.0);
    return p;
  }

  float sdCircle(in vec2 st, in vec2 center) {
    return length(st - center) * 2.0;
  }

  float sdRoundRect(vec2 p, vec2 b, float r) {
    vec2 d = abs(p - 0.5) * 3.8 - b + vec2(r);
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
  }

  void main() {
    vec2 st = coord(gl_FragCoord.xy) + 0.5;
    vec2 posMouse = coord(u_mouse * u_pixelRatio) + 0.5;

    float dMouse = sdCircle(st, posMouse);
    float lens = 1.0 - smoothstep(0.12, 0.72, dMouse);

    float wobble = sin(u_time * 0.6) * 0.06;
    float dRect = sdRoundRect(st, vec2(1.0 + wobble, 1.0 - wobble), 0.42);
    float shape = 1.0 - smoothstep(-0.35, 0.45, dRect);

    vec3 col = mix(u_color1, u_color2, shape);
    col = mix(col, u_color3, lens * 0.75);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * CultShaderLensBlur — interactive WebGL SDF lens blur shader in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultShaderLensBlur({
  variant = 'light',
  className = '',
  children,
}) {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    const isDark = variant === 'dark';
    const uniforms = {
      u_mouse: { value: new THREE.Vector2(0, 0) },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_pixelRatio: { value: dpr },
      u_time: { value: 0 },
      u_color1: { value: new THREE.Color(isDark ? '#0A0A0A' : '#FAFAFA') },
      u_color2: { value: new THREE.Color(isDark ? '#262626' : '#E5E5E5') },
      u_color3: { value: new THREE.Color(isDark ? '#4DA3FF' : '#007AFF') },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    el.appendChild(renderer.domElement);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      uniforms.u_resolution.value.set(w * dpr, h * dpr);
      uniforms.u_mouse.value.set(w / 2, h / 2);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      uniforms.u_mouse.value.set(e.clientX - rect.left, rect.height - (e.clientY - rect.top));
    };
    el.addEventListener('pointermove', onMove);

    let rafId;
    const start = performance.now();
    const render = (now) => {
      if (!reduced) {
        uniforms.u_time.value = (now - start) * 0.001;
      }
      renderer.render(scene, camera);
      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      el.removeEventListener('pointermove', onMove);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [variant, reduced]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
