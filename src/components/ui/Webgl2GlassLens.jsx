import React, { useEffect, useRef } from 'react';

/**
 * Webgl2GlassLens — a cursor-following glass lens that refracts, magnifies,
 * and ripples content beneath it in raw WebGL2 (zero external libraries).
 * Adapted from StarKnightt/liquid-glass (MIT).
 */

const VERT = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
precision highp int;

uniform sampler2D uTex;
uniform vec2  uRes;
uniform float uTime;
uniform float uDpr;
uniform vec4  uLens;    // xy: center (device px), z: radius, w: press scale
uniform vec4  uMotion;  // xy: velocity dir, z: stretch, w: wobble
uniform float uMag;
uniform float uRefract;
uniform float uFrost;
uniform float uDark;
uniform int   uRippleCount;
uniform vec4  uRipples[8];

out vec4 outColor;

vec2 rippleOffset(vec2 frag) {
  vec2 off = vec2(0.0);
  for (int i = 0; i < 8; i++) {
    if (i >= uRippleCount) break;
    vec4 rp = uRipples[i];
    vec2 d = frag - rp.xy;
    float dist = max(length(d), 1.0);
    float front = rp.z * 500.0 * uDpr;
    float x = (dist - front) / (86.0 * uDpr);
    float wave = sin(x * 6.28318) * exp(-x * x * 3.0);
    float atten = exp(-rp.z * 2.3) * exp(-dist / (820.0 * uDpr));
    off += (d / dist) * wave * atten * rp.w * 16.0 * uDpr;
  }
  return off;
}

vec3 sampleBg(vec2 frag, vec2 roff) {
  vec2 uv = clamp((frag + roff) / uRes, 0.0, 1.0);
  return texture(uTex, uv).rgb;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 roff = rippleOffset(frag);

  vec2 lensC = uLens.xy;
  float R = uLens.z * uLens.w;

  vec2 q = frag - lensC;
  vec2 dir = uMotion.xy;
  float stretch = uMotion.z;
  if (stretch > 0.001) {
    vec2 tanDir = vec2(dir.y, -dir.x);
    float a = dot(q, dir) / (1.0 + stretch);
    float b = dot(q, tanDir) * (1.0 + stretch * 0.45);
    q = dir * a + tanDir * b;
  }

  float ang = atan(q.y, q.x);
  float wob = uMotion.w * (
      0.028 * sin(ang * 3.0 + uTime * 2.1)
    + 0.020 * sin(ang * 5.0 - uTime * 3.2)
    + 0.012 * sin(ang * 7.0 + uTime * 4.5)
  ) + 0.005 * sin(ang * 2.0 + uTime * 0.9);

  float r = length(q);
  float Rw = R * (1.0 + wob);
  float d = r - Rw;
  float aa = 1.5 * uDpr;
  float inside = smoothstep(aa, -aa, d);

  // Soft shadow directly below the dome
  vec2 shq = frag - (lensC - vec2(0.0, R * 0.2));
  float shadow = smoothstep(R * 1.38, R * 0.55, length(shq)) * (uDark > 0.5 ? 0.34 : 0.14) * (1.0 - inside);
  vec3 col = sampleBg(frag, roff) * (1.0 - shadow);

  if (inside > 0.0) {
    float r01 = clamp(r / max(Rw, 1.0), 0.0, 1.0);
    float h = sqrt(max(1.0 - r01 * r01, 0.0));
    vec3 N = normalize(vec3(q / max(Rw, 1.0), h * 1.15));

    vec2 mfrag = lensC + (frag - lensC) / max(uMag, 0.5);
    float bend = 1.0 - h;
    vec2 refr = -N.xy * bend * uRefract * R * 0.85;

    float frostR = uFrost * (0.2 + 0.8 * bend) * 9.0 * uDpr;
    vec2 taps[5] = vec2[5](
      vec2(0.0, 0.0), vec2(1.0, 0.3), vec2(-0.6, 0.9),
      vec2(-0.9, -0.5), vec2(0.5, -0.9)
    );

    vec3 acc = vec3(0.0);
    for (int i = 0; i < 5; i++) {
      acc += sampleBg(mfrag + refr + taps[i] * frostR, roff);
    }
    vec3 glass = acc / 5.0;

    // Key specular + Fresnel rim highlight
    vec3 L = normalize(vec3(-0.38, 0.58, 0.72));
    vec3 V = vec3(vec2(0.0), 1.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 56.0) * 0.55;
    float fres = pow(1.0 - max(N.z, 0.0), 3.0);
    float rim = smoothstep(0.76, 1.0, r01);

    // Monochrome tint + faint optical edge highlight
    vec3 rimCol = uDark > 0.5 ? vec3(0.92, 0.92, 0.92) : vec3(1.0, 1.0, 1.0);
    glass = mix(glass, rimCol, fres * (uDark > 0.5 ? 0.24 : 0.42) + spec);
    glass += rimCol * rim * (uDark > 0.5 ? 0.16 : 0.22);

    // Crisp hairline glass border
    float edgeLine = smoothstep(2.2 * uDpr, 0.4 * uDpr, abs(d));
    glass = mix(glass, rimCol, edgeLine * (uDark > 0.5 ? 0.42 : 0.65));

    col = mix(col, glass, inside);
  }

  outColor = vec4(col, 1.0);
}`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function paintBackdrop(canvas, width, height, dpr, theme, headline, subline) {
  const dark = theme !== 'light';
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);

  // Neutral surface base
  ctx.fillStyle = dark ? '#0F0F0F' : '#F7F7F7';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid so refraction reads clearly everywhere
  ctx.strokeStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Monochrome tonal rings for crisp optical bending behind the lens
  const ringX = width * 0.72;
  const ringY = height * 0.34;
  for (let i = 3; i >= 1; i--) {
    ctx.beginPath();
    ctx.arc(ringX, ringY, i * 44, 0, Math.PI * 2);
    ctx.strokeStyle = dark ? `rgba(255,255,255,${0.08 * i})` : `rgba(0,0,0,${0.06 * i})`;
    ctx.lineWidth = i === 1 ? 10 : 3;
    ctx.stroke();
  }

  // One subtle accent dot on the grid (Flawik blue #007AFF / #4DA3FF)
  ctx.beginPath();
  ctx.arc(width * 0.2, height * 0.24, 18, 0, Math.PI * 2);
  ctx.fillStyle = dark ? '#4DA3FF' : '#007AFF';
  ctx.fill();

  // Headline typography
  ctx.fillStyle = dark ? '#FAFAFA' : '#0A0A0A';
  ctx.font = `600 ${Math.round(Math.min(54, width * 0.088))}px "SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(headline, width / 2, height * 0.45);

  // Secondary line
  ctx.fillStyle = dark ? '#A3A3A3' : '#525252';
  ctx.font = `400 ${Math.round(Math.min(18, width * 0.03))}px "SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
  ctx.fillText(subline, width / 2, height * 0.62);

  // Footer specimen line
  ctx.fillStyle = dark ? '#737373' : '#737373';
  ctx.font = `400 12px ui-monospace, SFMono-Regular, Menlo, monospace`;
  ctx.fillText('01  02  03  04  05  06  07  08', width / 2, height * 0.8);

  ctx.restore();
}

export default function Webgl2GlassLens({
  theme = 'dark',
  radius = 86,
  refraction = 0.62,
  frost = 0.14,
  magnification = 1.18,
  headline = 'Quiet glass.',
  subline = 'Move the lens across the grid or click to send a ripple.',
  className = '',
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const propsRef = useRef({ theme, radius, refraction, frost, magnification, headline, subline });
  const texRef = useRef(null);
  const glRef = useRef(null);

  useEffect(() => {
    propsRef.current = { theme, radius, refraction, frost, magnification, headline, subline };
    const host = hostRef.current;
    const gl = glRef.current;
    const tex = texRef.current;
    if (host && gl && tex) {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const off = document.createElement('canvas');
      paintBackdrop(off, rect.width, rect.height, dpr, theme, headline, subline);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
    }
  }, [theme, radius, refraction, frost, magnification, headline, subline]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) return undefined;
    glRef.current = gl;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return undefined;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);

    const loc = {
      uTex: gl.getUniformLocation(prog, 'uTex'),
      uRes: gl.getUniformLocation(prog, 'uRes'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uDpr: gl.getUniformLocation(prog, 'uDpr'),
      uLens: gl.getUniformLocation(prog, 'uLens'),
      uMotion: gl.getUniformLocation(prog, 'uMotion'),
      uMag: gl.getUniformLocation(prog, 'uMag'),
      uRefract: gl.getUniformLocation(prog, 'uRefract'),
      uFrost: gl.getUniformLocation(prog, 'uFrost'),
      uDark: gl.getUniformLocation(prog, 'uDark'),
      uRippleCount: gl.getUniformLocation(prog, 'uRippleCount'),
      uRipples: gl.getUniformLocation(prog, 'uRipples'),
    };

    const tex = gl.createTexture();
    texRef.current = tex;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(loc.uTex, 0);

    const off = document.createElement('canvas');
    let width = 1;
    let height = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const lens = { x: 0.5, y: 0.5, vx: 0, vy: 0, tx: 0.5, ty: 0.5, down: false, press: 1, wobble: 0, active: false };
    const ripples = [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const p = propsRef.current;
      paintBackdrop(off, width, height, dpr, p.theme, p.headline, p.subline);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
    };

    const onMove = (e) => {
      const rect = host.getBoundingClientRect();
      lens.tx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      lens.ty = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      lens.active = true;
    };

    const onLeave = () => {
      lens.active = false;
    };

    const onDown = (e) => {
      const rect = host.getBoundingClientRect();
      const px = (e.clientX - rect.left) * dpr;
      const py = (rect.height - (e.clientY - rect.top)) * dpr;
      lens.down = true;
      lens.wobble = Math.min(1, lens.wobble + 0.65);
      ripples.unshift({ x: px, y: py, age: 0, amp: 1 });
      if (ripples.length > 8) ripples.pop();
    };

    const onUp = () => {
      lens.down = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    let last = performance.now();
    const start = last;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (now - start) / 1000;
      const p = propsRef.current;

      if (!lens.active && !reduceMotion) {
        lens.tx = 0.5 + 0.24 * Math.sin(t * 0.65);
        lens.ty = 0.5 + 0.14 * Math.cos(t * 0.9);
      }

      const prevX = lens.x;
      const prevY = lens.y;
      const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 12);
      lens.x += (lens.tx - lens.x) * k;
      lens.y += (lens.ty - lens.y) * k;

      const dx = (lens.x - prevX) / Math.max(dt, 0.008);
      const dy = (lens.y - prevY) / Math.max(dt, 0.008);
      lens.vx += (dx - lens.vx) * 0.25;
      lens.vy += (dy - lens.vy) * 0.25;

      const speed = Math.hypot(lens.vx, lens.vy);
      const stretch = reduceMotion ? 0 : Math.min(0.26, speed * 0.14);
      const dirX = speed > 0.001 ? lens.vx / speed : 1;
      const dirY = speed > 0.001 ? lens.vy / speed : 0;

      lens.wobble = Math.max(0, lens.wobble * Math.exp(-dt * 2.4) + Math.min(0.15, speed * 0.06) * dt);
      const targetPress = lens.down ? 1.08 : 1.0;
      lens.press += (targetPress - lens.press) * (1 - Math.exp(-dt * 16));

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age > 2.2) ripples.splice(i, 1);
      }

      const flatRipples = new Float32Array(32);
      for (let i = 0; i < ripples.length; i++) {
        flatRipples[i * 4] = ripples[i].x;
        flatRipples[i * 4 + 1] = ripples[i].y;
        flatRipples[i * 4 + 2] = ripples[i].age;
        flatRipples[i * 4 + 3] = ripples[i].amp;
      }

      gl.uniform2f(loc.uRes, canvas.width, canvas.height);
      gl.uniform1f(loc.uTime, t);
      gl.uniform1f(loc.uDpr, dpr);
      gl.uniform4f(loc.uLens, lens.x * canvas.width, lens.y * canvas.height, p.radius * dpr, lens.press);
      gl.uniform4f(loc.uMotion, dirX, dirY, stretch, reduceMotion ? 0 : lens.wobble);
      gl.uniform1f(loc.uMag, p.magnification);
      gl.uniform1f(loc.uRefract, p.refraction);
      gl.uniform1f(loc.uFrost, p.frost);
      gl.uniform1f(loc.uDark, p.theme !== 'light' ? 1 : 0);
      gl.uniform1i(loc.uRippleCount, ripples.length);
      gl.uniform4fv(loc.uRipples, flatRipples);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      gl.deleteTexture(tex);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      glRef.current = null;
      texRef.current = null;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={`relative h-full w-full overflow-hidden rounded-[22px] border border-[var(--border)] select-none cursor-none ${className}`}
      role="img"
      aria-label="Interactive WebGL2 liquid glass lens refracting typography"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
