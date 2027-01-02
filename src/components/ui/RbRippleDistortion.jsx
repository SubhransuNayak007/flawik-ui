import React, { useEffect, useRef } from 'react';

const MAX_WAVES = 48;
const START_SCALE = 1.4;
const LIFE_CONSTANT = Math.log(500);

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexture;
uniform sampler2D uDisplacement;
uniform vec2 uTexel;
uniform vec3 uTint;
uniform float uStrength;
uniform float uSwirl;
uniform float uTintAmount;
uniform float uGlint;
const float TAU = 6.283185307179586;

void main() {
  float amount = texture2D(uDisplacement, vUv).r;
  float theta = amount * uSwirl * TAU;
  vec2 push = vec2(sin(theta), cos(theta)) * amount * uStrength;
  vec2 uv = clamp(vUv + push, 0.0, 1.0);
  vec3 color = texture2D(uTexture, uv).rgb;
  if (uTintAmount > 0.001) {
    color = mix(color, color * uTint * 1.65, clamp(amount * 1.8, 0.0, 1.0) * uTintAmount);
  }
  if (uGlint > 0.001) {
    float ex = texture2D(uDisplacement, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uDisplacement, vUv - vec2(uTexel.x, 0.0)).r;
    float ey = texture2D(uDisplacement, vUv + vec2(0.0, uTexel.y)).r - texture2D(uDisplacement, vUv - vec2(0.0, uTexel.y)).r;
    vec3 n = normalize(vec3(-ex * 24.0, -ey * 24.0, 1.0));
    float spec = pow(max(dot(n, normalize(vec3(-0.35, 0.55, 1.0))), 0.0), 22.0);
    color += vec3(spec) * uGlint * clamp(amount * 3.0, 0.0, 1.0);
  }
  gl_FragColor = vec4(color, 1.0);
}`;

const hexToRGB = (hex, fallback = [0, 122 / 255, 1]) => {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, c => c + c) : clean;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return fallback;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const drawDefaultSurface = (ctx, w, h) => {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0A0A0A');
  grad.addColorStop(0.5, '#1A1A1A');
  grad.addColorStop(1, '#2D2D2D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural lines & dots grid
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  const step = 28;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Soft concentric halo
  const cx = w * 0.5;
  const cy = h * 0.48;
  const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(w, h) * 0.42);
  halo.addColorStop(0, 'rgba(0,122,255,0.28)');
  halo.addColorStop(0.5, 'rgba(255,255,255,0.08)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Bold typographic centerpiece
  ctx.fillStyle = '#F5F5F5';
  ctx.font = `600 ${Math.round(Math.min(w, h) * 0.24)}px "SF Pro", -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RIPPLE', cx, cy - 8);

  ctx.fillStyle = 'rgba(212,212,212,0.75)';
  ctx.font = `400 ${Math.round(Math.min(w, h) * 0.065)}px "SF Pro", -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.fillText('quiet pond · sleepy cat', cx, cy + Math.min(w, h) * 0.16);
};

export default function RbRippleDistortion({
  src,
  brushSize = 110,
  strength = 0.08,
  swirl = 0.7,
  rings = 3,
  spread = 3.2,
  fade = 2.1,
  spacing = 14,
  tint = '#007AFF',
  tintAmount = 0.25,
  glint = 0.35,
  trigger = 'both',
  clickStrength = 1.6,
  enabled = true,
  className = '',
  style
}) {
  const mountRef = useRef(null);
  const canvasRef = useRef(null);
  const cfgRef = useRef({});
  cfgRef.current = { brushSize, strength, swirl, rings, spread, fade, spacing, tint, tintAmount, glint, trigger, clickStrength, enabled };

  useEffect(() => {
    const mount = mountRef.current;
    const canvas = canvasRef.current;
    if (!mount || !canvas) return undefined;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return undefined;

    const compile = (type, source) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return undefined;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      uTexture: gl.getUniformLocation(prog, 'uTexture'),
      uDisplacement: gl.getUniformLocation(prog, 'uDisplacement'),
      uTexel: gl.getUniformLocation(prog, 'uTexel'),
      uTint: gl.getUniformLocation(prog, 'uTint'),
      uStrength: gl.getUniformLocation(prog, 'uStrength'),
      uSwirl: gl.getUniformLocation(prog, 'uSwirl'),
      uTintAmount: gl.getUniformLocation(prog, 'uTintAmount'),
      uGlint: gl.getUniformLocation(prog, 'uGlint')
    };

    const makeTex = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return tex;
    };

    const baseTex = makeTex();
    const dispTex = makeTex();
    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d');
    const dispCanvas = document.createElement('canvas');
    const dispCtx = dispCanvas.getContext('2d');

    const waves = Array.from({ length: MAX_WAVES }, () => ({ x: 0, y: 0, scale: START_SCALE, target: START_SCALE, size: 1, opacity: 0 }));
    let current = 0;
    let width = 1;
    let height = 1;
    let dispW = 2;
    let dispH = 2;
    let loadedImage = null;
    let prevX = 0;
    let prevY = 0;
    let raf = 0;
    let prevTime = 0;
    let disposed = false;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const uploadBase = () => {
      if (!baseCtx) return;
      baseCanvas.width = Math.max(2, width);
      baseCanvas.height = Math.max(2, height);
      if (loadedImage) {
        const iw = loadedImage.naturalWidth || width;
        const ih = loadedImage.naturalHeight || height;
        const s = Math.max(width / iw, height / ih);
        baseCtx.drawImage(loadedImage, (width - iw * s) / 2, (height - ih * s) / 2, iw * s, ih * s);
      } else {
        drawDefaultSurface(baseCtx, width, height);
      }
      gl.bindTexture(gl.TEXTURE_2D, baseTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, baseCanvas);
    };

    const resize = () => {
      width = Math.max(1, mount.clientWidth);
      height = Math.max(1, mount.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      dispW = Math.max(32, Math.round(width * 0.45));
      dispH = Math.max(32, Math.round(height * 0.45));
      dispCanvas.width = dispW;
      dispCanvas.height = dispH;
      uploadBase();
    };

    const spawnWave = (x, y, power) => {
      const c = cfgRef.current;
      const w = waves[current];
      current = (current + 1) % MAX_WAVES;
      w.x = x;
      w.y = y;
      w.scale = START_SCALE * power;
      w.target = START_SCALE * Math.max(1, c.spread) * power;
      w.size = Math.max(10, c.brushSize);
      w.opacity = 1;
    };

    const getLocal = e => {
      const r = mount.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return null;
      return [x, y];
    };

    const onMove = e => {
      const c = cfgRef.current;
      if (!c.enabled || reduceMotion || c.trigger === 'click') return;
      const pt = getLocal(e);
      if (!pt) return;
      if (Math.abs(pt[0] - prevX) > c.spacing || Math.abs(pt[1] - prevY) > c.spacing) {
        spawnWave(pt[0], pt[1], 1);
        prevX = pt[0];
        prevY = pt[1];
      }
    };

    const onDown = e => {
      const c = cfgRef.current;
      if (!c.enabled || reduceMotion || c.trigger === 'hover') return;
      const pt = getLocal(e);
      if (!pt) return;
      spawnWave(pt[0], pt[1], Math.max(1, c.clickStrength));
    };

    if (src) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        if (disposed) return;
        loadedImage = img;
        uploadBase();
      };
      img.src = src;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    mount.addEventListener('pointermove', onMove, { passive: true });
    mount.addEventListener('pointerdown', onDown, { passive: true });
    resize();

    const loop = now => {
      if (disposed) return;
      raf = requestAnimationFrame(loop);
      const dt = prevTime ? Math.min(0.05, (now - prevTime) / 1000) : 0;
      prevTime = now;
      const c = cfgRef.current;
      const growth = reduceMotion ? 0 : 1 - Math.exp(-dt * 1.15);
      const decay = reduceMotion ? 1 : Math.exp((-dt * LIFE_CONSTANT) / Math.max(0.2, c.fade));

      if (dispCtx) {
        dispCtx.fillStyle = '#000000';
        dispCtx.fillRect(0, 0, dispW, dispH);
        dispCtx.globalCompositeOperation = 'lighter';
        const sx = dispW / width;
        const sy = dispH / height;
        for (let i = 0; i < MAX_WAVES; i++) {
          const w = waves[i];
          if (w.opacity <= 0) continue;
          w.opacity *= decay;
          w.scale += (w.target - w.scale) * growth;
          if (w.opacity < 0.004) {
            w.opacity = 0;
            continue;
          }
          const rad = (w.scale * w.size * 0.5) * Math.max(sx, sy);
          const gx = w.x * sx;
          const gy = w.y * sy;
          const alpha = w.opacity * w.opacity;
          const grad = dispCtx.createRadialGradient(gx, gy, 0, gx, gy, rad);
          const ringSteps = Math.max(2, Math.round(c.rings * 2));
          for (let s = 0; s <= ringSteps; s++) {
            const t = s / ringSteps;
            const waveAmp = 0.55 + 0.45 * Math.cos(t * Math.PI * 2 * c.rings);
            const falloff = Math.exp(-t * t * 4.5);
            const v = Math.round(Math.min(1, waveAmp * falloff * alpha) * 255);
            grad.addColorStop(t, `rgb(${v},${v},${v})`);
          }
          dispCtx.fillStyle = grad;
          dispCtx.beginPath();
          dispCtx.arc(gx, gy, rad, 0, Math.PI * 2);
          dispCtx.fill();
        }
        dispCtx.globalCompositeOperation = 'source-over';
      }

      gl.useProgram(prog);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, baseTex);
      gl.uniform1i(uniforms.uTexture, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, dispTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dispCanvas);
      gl.uniform1i(uniforms.uDisplacement, 1);

      const tintRgb = hexToRGB(c.tint);
      gl.uniform2f(uniforms.uTexel, 1 / dispW, 1 / dispH);
      gl.uniform3f(uniforms.uTint, tintRgb[0], tintRgb[1], tintRgb[2]);
      gl.uniform1f(uniforms.uStrength, c.strength);
      gl.uniform1f(uniforms.uSwirl, c.swirl);
      gl.uniform1f(uniforms.uTintAmount, c.tintAmount);
      gl.uniform1f(uniforms.uGlint, c.glint);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      mount.removeEventListener('pointermove', onMove);
      mount.removeEventListener('pointerdown', onDown);
      gl.deleteTexture(baseTex);
      gl.deleteTexture(dispTex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [src]);

  return (
    <div
      ref={mountRef}
      className={`relative h-full w-full overflow-hidden bg-[#0A0A0A] ${className}`.trim()}
      style={style}
      role="img"
      aria-label="Interactive ripple distortion surface"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
