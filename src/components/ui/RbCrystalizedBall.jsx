import React, { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const wrapAngle = a => a - Math.PI * 2 * Math.floor((a + Math.PI) / (Math.PI * 2));

const parseHex = (value, fallback = [0, 122, 255]) => {
  const clean = String(value || '').replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, c => c + c) : clean;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return fallback;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const seeded = start => {
  let state = start >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export default function RbCrystalizedBall({
  color = '#007AFF',
  strands = 5,
  crackle = 0.75,
  glow = 0.9,
  particleCount = 180,
  speed = 1,
  interactive = true,
  paused = false,
  className = '',
  style
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef({});
  settingsRef.current = { color, strands, crackle, glow, particleCount, speed, interactive, paused };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const rand = seeded(1337);

    const buildParticles = count =>
      Array.from({ length: count }, () => {
        const angle = rand() * Math.PI * 2;
        const r = Math.pow(rand(), 0.65) * 0.9;
        return {
          x: Math.cos(angle) * r,
          y: Math.sin(angle) * r,
          z: (rand() * 2 - 1) * Math.sqrt(Math.max(0, 0.9 - r * r)),
          vx: 0,
          vy: 0,
          phase: rand() * Math.PI * 2,
          life: rand(),
          rate: 0.14 + rand() * 0.22,
          size: 0.9 + rand() * 1.4
        };
      });

    const strandSeeds = Array.from({ length: 8 }, (_, s) => ({
      h1: 5 + s * 2 + Math.floor(rand() * 4),
      h2: 14 + Math.floor(rand() * 10),
      r1: (0.6 + rand() * 1.2) * (rand() < 0.5 ? -1 : 1),
      r2: (1.8 + rand() * 2.4) * (rand() < 0.5 ? -1 : 1),
      p1: rand() * Math.PI * 2,
      p2: rand() * Math.PI * 2
    }));

    let particles = buildParticles(clamp(settingsRef.current.particleCount, 40, 450));
    const arcs = [];
    const pointer = { x: 0, y: 0, inside: false, angle: 0, heat: 0 };
    let width = 1;
    let height = 1;
    let dpr = 1;
    let time = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnArc = (angle = rand() * Math.PI * 2) => {
      const span = (0.35 + rand() * 0.65) * (rand() < 0.5 ? -1 : 1);
      arcs.push({
        start: angle - span * 0.5,
        span,
        curl: 0.08 + rand() * 0.14,
        age: 0,
        duration: 0.35 + rand() * 0.35
      });
      if (arcs.length > 5) arcs.shift();
    };

    const frame = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = last ? clamp((now - last) / 1000, 0.001, 0.05) : 1 / 60;
      last = now;
      if (!s.paused && !reduceMotion) time += dt * s.speed;

      const wantedCount = clamp(Math.round(s.particleCount), 40, 450);
      if (particles.length !== wantedCount) particles = buildParticles(wantedCount);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const R = Math.min(width, height) * 0.39;
      const [r, g, b] = parseHex(s.color);

      if (s.interactive && pointer.inside) {
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const targetAngle = Math.atan2(dy, dx);
        pointer.angle += wrapAngle(targetAngle - pointer.angle) * (1 - Math.exp(-dt * 12));
        const dist = Math.hypot(dx, dy);
        const near = dist < R * 1.45 ? 1 : 0;
        pointer.heat += (near - pointer.heat) * (1 - Math.exp(-dt * 8));
      } else {
        pointer.heat += (0 - pointer.heat) * (1 - Math.exp(-dt * 5));
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle sphere backdrop and interior glow
      const innerGrad = ctx.createRadialGradient(cx, cy + R * 0.25, R * 0.05, cx, cy, R);
      innerGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.28 * s.glow})`);
      innerGrad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${0.08 * s.glow})`);
      innerGrad.addColorStop(1, 'rgba(0, 0, 0, 0.32)');
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = innerGrad;
      ctx.fill();

      // Outer rim halo
      const haloGrad = ctx.createRadialGradient(cx, cy, R * 0.84, cx, cy, R * 1.24);
      haloGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      haloGrad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${0.2 * s.glow})`);
      haloGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fillStyle = haloGrad;
      ctx.fill();

      // Swirling dust inside sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.96, 0, Math.PI * 2);
      ctx.clip();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!s.paused && !reduceMotion) {
          p.life = (p.life + dt * p.rate * s.speed) % 1;
          const swirl = time * 0.45 + p.phase;
          const driftX = Math.cos(swirl) * 0.0007;
          const driftY = -0.0012 * s.speed + Math.sin(swirl * 1.3) * 0.0005;
          p.x += (driftX + p.vx) * dt * 60;
          p.y += (driftY + p.vy) * dt * 60;
          p.vx *= 0.92;
          p.vy *= 0.92;

          if (pointer.heat > 0.02) {
            const px = cx + p.x * R;
            const py = cy + p.y * R;
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < R * 0.45 && dist > 1) {
              const push = ((1 - dist / (R * 0.45)) * 0.012 * pointer.heat) / R;
              p.vx += (dx / dist) * push * 22;
              p.vy += (dy / dist) * push * 22;
            }
          }

          if (p.y < -0.95 || Math.hypot(p.x, p.y) > 0.98) {
            const a = rand() * Math.PI;
            p.x = Math.cos(a) * rand() * 0.78;
            p.y = 0.55 + rand() * 0.35;
          }
        }
        const lifeAlpha = Math.sin(p.life * Math.PI);
        const depthAlpha = 0.35 + 0.65 * (p.z * 0.5 + 0.5);
        const sx = cx + p.x * R;
        const sy = cy + p.y * R;
        ctx.fillStyle = p.z > 0.35
          ? `rgba(255, 255, 255, ${(0.75 * lifeAlpha * depthAlpha).toFixed(3)})`
          : `rgba(${r}, ${g}, ${b}, ${(0.85 * lifeAlpha * depthAlpha).toFixed(3)})`;
        ctx.fillRect(sx - p.size * 0.5, sy - p.size * 0.5, p.size, p.size);
      }
      ctx.restore();

      // Crackling rim strands
      const strandCount = clamp(Math.round(s.strands), 1, 8);
      const segs = 128;
      ctx.lineCap = 'round';
      for (let k = 0; k < strandCount; k++) {
        const st = strandSeeds[k];
        ctx.beginPath();
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          const delta = wrapAngle(theta - pointer.angle);
          const localHeat = pointer.heat * Math.exp(-(delta * delta) / 0.28);
          const wave =
            0.55 * Math.sin(st.h1 * theta + time * st.r1 + st.p1) +
            0.35 * Math.sin(st.h2 * theta + time * st.r2 + st.p2) +
            0.1 * Math.sin(theta * 33 - time * 6.5 + k * 2.1);
          const amp = R * (0.012 + 0.024 * s.crackle + 0.032 * localHeat);
          const rr = R + wave * amp;
          const x = cx + Math.cos(theta) * rr;
          const y = cy + Math.sin(theta) * rr;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = k === 0
          ? `rgba(255, 255, 255, ${(0.72 + 0.2 * pointer.heat).toFixed(3)})`
          : `rgba(${r}, ${g}, ${b}, ${(0.28 + 0.35 / strandCount).toFixed(3)})`;
        ctx.lineWidth = k === 0 ? 1.5 : 1.1;
        ctx.stroke();
      }

      // Crisp inner rim
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.55)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Click / pulse arcs
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        arc.age += dt;
        if (arc.age >= arc.duration) {
          arcs.splice(i, 1);
          continue;
        }
        const alpha = Math.sin((arc.age / arc.duration) * Math.PI);
        const mid = arc.start + arc.span * 0.5;
        const a0x = cx + Math.cos(arc.start) * R * 0.96;
        const a0y = cy + Math.sin(arc.start) * R * 0.96;
        const a2x = cx + Math.cos(arc.start + arc.span) * R * 0.96;
        const a2y = cy + Math.sin(arc.start + arc.span) * R * 0.96;
        const cpx = cx + Math.cos(mid) * R * (0.96 - arc.curl);
        const cpy = cy + Math.sin(mid) * R * (0.96 - arc.curl);
        ctx.beginPath();
        ctx.moveTo(a0x, a0y);
        ctx.quadraticCurveTo(cpx, cpy, a2x, a2y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.9).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 5;
        ctx.stroke();
      }

      if (!s.paused && !reduceMotion) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = e => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      wake();
    };

    const onDown = e => {
      if (!settingsRef.current.interactive) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const angle = Math.atan2(y - height * 0.5, x - width * 0.5);
      spawnArc(angle);
      spawnArc(angle + 0.8 + rand() * 0.6);
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    io.observe(container);

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerdown', onDown, { passive: true });
    container.addEventListener('pointerleave', onLeave);
    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
      style={style}
      role="img"
      aria-label="Interactive crystalized plasma orb"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
