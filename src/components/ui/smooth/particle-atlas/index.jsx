import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
const shapes = ["Butterfly", "Bolt", "Globe"];
function fraction(x) {
  return x - Math.floor(x);
}
function wing(i, u, v) {
  const side = i % 2 ? 1 : -1;
  if (i % 19 === 0) {
    return [
      side * (0.02 + 0.21 * u),
      -0.2 - 0.28 * u + 0.055 * Math.sin(u * 3),
      0
    ];
  }
  if (i % 23 === 0) {
    return [v * 0.048 - 0.024, u * 0.53 - 0.25, 0];
  }
  const top = i % 5 < 3;
  const a = (top ? -0.97 : 0.12) + (top ? 1.08 : 1.04) * u;
  const edge = top ? 0.54 + 0.4 * Math.sin(2.5 * u + 0.15) + 0.025 * Math.sin(u * 38) : 0.52 + 0.16 * Math.sin(u * 3.2) + 0.18 * Math.exp(-(((u - 0.87) * 24) ** 2)) + 0.024 * Math.sin(31 * u);
  const r = (0.06 + 0.94 * Math.sqrt(v)) * edge;
  return [
    side * (0.04 + Math.cos(a) * r),
    Math.sin(a) * r + (top ? -0.065 : -0.05),
    r * 0.28 + 0.034 * Math.cos(a * 11)
  ];
}
function targets(count) {
  return Array.from({ length: count }, (_, i) => {
    const u = fraction(i * 0.61803399), v = fraction(i * 0.75487766), w = fraction(i * 0.5698403);
    const a = u * Math.PI * 2, y = v * 2 - 1, r = Math.sqrt(1 - y * y);
    const top = i % 2 === 0;
    const bolt = top ? [0.165 - 0.47 * v + 0.43 * v * w, -0.8 + 0.86 * v, 0.08 * Math.sin(a)] : [-0.165 + 0.47 * v - 0.43 * v * w, 0.8 - 0.86 * v, 0.08 * Math.cos(a)];
    const globe = [
      0.72 * Math.cos(a) * r,
      0.72 * y,
      0.72 * Math.sin(a) * r
    ];
    const positions = [wing(i, u, v), bolt, globe];
    return {
      anchor: i % 139 === 0,
      delay: u * 0.24,
      point: [...positions[0]],
      positions,
      seed: w
    };
  });
}
function setup(el, density, reduced, initial) {
  const ctx = el.getContext("2d");
  if (!ctx) {
    return;
  }
  const dots = targets(Math.round(Math.min(7e3, Math.max(100, density))));
  let angle = 0, tilt = 0, clock = 0, frame = 0, last = 0, shape = initial, burst = 0, turn = 0;
  let px = -3, py = -3;
  const size = el.width / 2;
  ctx.setTransform(size, 0, 0, size, size, size);
  function draw(now) {
    if (!ctx) {
      return;
    }
    frame = 0;
    const dt = Math.min(0.04, (now - last) / 1e3);
    last = now;
    clock += dt;
    angle += turn * dt;
    turn *= Math.exp(-5 * dt);
    burst *= Math.exp(-4 * dt);
    const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
    ctx.clearRect(-1, -1, 2, 2);
    const ink = getComputedStyle(el).color;
    ctx.fillStyle = ink;
    let moving = Math.abs(turn) > 0.01 || burst > 1e-3;
    for (const dot of dots) {
      const target = dot.positions[shape];
      const amount = reduced ? 1 : 1 - Math.exp(-7 * Math.max(0, Math.min(dt, clock - dot.delay)));
      for (let j = 0; j < 3; j++) {
        const error = target[j] - dot.point[j];
        if (Math.abs(error) > 1e-3 && !reduced) {
          moving = true;
        }
        dot.point[j] += error * amount;
      }
      const [x, y, z] = dot.point;
      const depth = z * ca - x * sa;
      const k = 1 / (1 - (depth * ct + y * st) * 0.26);
      let dx = (x * ca + z * sa) * k * 0.92 + burst * Math.sin(dot.seed * 317);
      let dy = (y * ct - depth * st) * k * 0.92 + burst * Math.cos(dot.seed * 823);
      const dist = Math.hypot(dx - px, dy - py);
      if (dist < 0.24) {
        const push = (0.24 - dist) * 2.8;
        dx += (dx - px) * push;
        dy += (dy - py) * push;
      }
      const radius = (23e-4 + dot.seed * 28e-4) * k;
      ctx.globalAlpha = Math.min(0.95, (0.28 + 0.47 * dot.seed) * k);
      if (dot.anchor) {
        ctx.shadowColor = ink;
        ctx.shadowBlur = 10;
      }
      ctx.beginPath();
      ctx.arc(dx, dy, dot.anchor ? 0.015 : radius, 0, Math.PI * 2);
      ctx.fill();
      if (dot.anchor) {
        ctx.shadowBlur = 0;
      }
    }
    if (moving && !reduced) {
      frame = requestAnimationFrame(draw);
    }
  }
  function wake() {
    if (!frame) {
      frame = requestAnimationFrame(draw);
    }
  }
  for (const d of dots) {
    d.point = [...d.positions[initial]];
  }
  const theme = new MutationObserver(wake);
  for (let node = el.parentElement; node; node = node.parentElement) {
    theme.observe(node, { attributeFilter: ["class", "data-theme"] });
  }
  wake();
  return {
    change(next) {
      shape = next;
      clock = 0;
      turn = reduced ? 0 : 1.2;
      angle = 0;
      tilt = 0;
      wake();
    },
    dispose() {
      theme.disconnect();
      cancelAnimationFrame(frame);
    },
    drag(x, y) {
      angle += x;
      tilt = Math.min(1, Math.max(-1, tilt - y));
      turn = 0;
      wake();
    },
    push(x, y) {
      if (reduced) {
        return;
      }
      px = x;
      py = y;
      wake();
    },
    scatter() {
      if (!reduced) {
        burst = 1.5;
        wake();
      }
    }
  };
}
function ParticleAtlas({
  density = 2e3,
  className,
  onClick,
  onDoubleClick,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onKeyDown,
  ...props
}) {
  const reduced = useReducedMotion(), canvas = useRef(null);
  const engine = useRef(void 0);
  const [index, set] = useState(0), current = useRef(0), pointer = useRef({ moved: false, x: 0, y: 0 });
  const timer = useRef(void 0);
  useEffect(() => {
    if (!canvas.current) {
      return;
    }
    const sim = setup(
      canvas.current,
      density,
      Boolean(reduced),
      current.current
    );
    engine.current = sim;
    return () => {
      sim?.dispose();
      clearTimeout(timer.current);
    };
  }, [density, reduced]);
  function next() {
    current.current = (current.current + 1) % shapes.length;
    set(current.current);
    engine.current?.change(current.current);
  }
  return <button
    {...props}
    type="button"
    className={cn(
      "focus-ring aspect-square w-96 max-w-full cursor-grab touch-none rounded-full text-foreground outline-none enabled:active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    aria-label={`Change shape: ${shapes[index]}`}
    onPointerDown={(e) => {
      onPointerDown?.(e);
      if (e.currentTarget.disabled) {
        return;
      }
      if (!e.isPrimary || e.button !== 0 || e.defaultPrevented) {
        return;
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      pointer.current = { moved: false, x: e.clientX, y: e.clientY };
    }}
    onPointerMove={(e) => {
      onPointerMove?.(e);
      if (e.currentTarget.disabled || e.defaultPrevented) {
        return;
      }
      const b = e.currentTarget.getBoundingClientRect();
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        const p = pointer.current, x = e.clientX - p.x, y = e.clientY - p.y;
        if (!p.moved && Math.hypot(x, y) < 4) {
          return;
        }
        p.moved = true;
        p.x = e.clientX;
        p.y = e.clientY;
        engine.current?.push(-3, -3);
        engine.current?.drag(x * 4 / b.width, y * 4 / b.height);
      } else if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
        engine.current?.push(
          2 * (e.clientX - b.left) / b.width - 1,
          2 * (e.clientY - b.top) / b.height - 1
        );
      }
    }}
    onPointerLeave={(e) => {
      onPointerLeave?.(e);
      engine.current?.push(-3, -3);
    }}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.detail && pointer.current.moved) {
        return;
      }
      clearTimeout(timer.current);
      if (!e.detail || reduced) {
        next();
        return;
      }
      if (e.detail === 1) {
        timer.current = setTimeout(next, 220);
      }
    }}
    onDoubleClick={(e) => {
      onDoubleClick?.(e);
      clearTimeout(timer.current);
      if (!e.defaultPrevented) {
        engine.current?.scatter();
      }
    }}
    onKeyDown={(e) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) {
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        engine.current?.drag(e.key === "ArrowRight" ? 0.4 : -0.4, 0);
      }
      if (e.key.toLowerCase() === "s") {
        engine.current?.scatter();
      }
    }}
  >
      <span aria-hidden="true">
        <canvas
    ref={canvas}
    width="900"
    height="900"
    className="block size-full"
  />
      </span>
    </button>;
}
export {
  ParticleAtlas as default
};
