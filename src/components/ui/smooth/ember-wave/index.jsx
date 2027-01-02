import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  useEffect,
  useRef,
  useState
} from "react";
import { dust, haze, screen, sparks } from "./field";
function pass(gl, vertex, fragment) {
  const program = gl.createProgram();
  if (!program) {
    return null;
  }
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment]
  ]) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const location = (name) => gl.getUniformLocation(program, name);
  return {
    blendWithPage: location("blendWithPage"),
    brand: location("brand"),
    count: location("count"),
    cursor: location("cursor"),
    lamp: location("lamp"),
    program,
    pulses: location("pulses[0]"),
    size: location("size"),
    surface: location("surface"),
    time: location("time")
  };
}
function mount(canvas, initial, blendWithPage, interactionTarget, rotation) {
  let settings = initial;
  const gl = canvas.getContext("webgl2", {
    alpha: blendWithPage,
    antialias: false,
    depth: false,
    powerPreference: "low-power"
  });
  const host = canvas.parentElement;
  if (!(host && gl)) {
    return;
  }
  const fog = pass(gl, screen, haze);
  const dustPass = pass(gl, sparks, dust);
  if (!(fog && dustPass)) {
    gl.deleteProgram(fog?.program ?? null);
    gl.deleteProgram(dustPass?.program ?? null);
    return;
  }
  const events = new AbortController();
  const swatch = document.createElement("canvas");
  swatch.width = 1;
  swatch.height = 1;
  const paint = swatch.getContext("2d");
  const brand = new Float32Array(3);
  const surface = new Float32Array(3);
  const updateBrand = () => {
    if (!paint) {
      return;
    }
    const tokens = getComputedStyle(canvas);
    const resolve = (color, out) => {
      paint.clearRect(0, 0, 1, 1);
      paint.fillStyle = color;
      paint.fillRect(0, 0, 1, 1);
      const [r, g, b] = paint.getImageData(0, 0, 1, 1).data;
      out.set([r / 255, g / 255, b / 255]);
    };
    resolve(tokens.color, brand);
    if (blendWithPage) {
      resolve(tokens.getPropertyValue("--color-background").trim(), surface);
    }
  };
  updateBrand();
  const options = { signal: events.signal };
  const waves = new Float32Array(24);
  let count = 0;
  let time = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  let lamp = 0;
  let target = 0;
  let x = -5;
  let y = -5;
  const bounds = canvas.getBoundingClientRect();
  const ratioAtMount = bounds.width && bounds.height ? bounds.width / bounds.height : 1;
  let aspect = Math.abs(rotation) === 90 ? 1 / ratioAtMount : ratioAtMount;
  function pulse(u, v) {
    if (settings.paused || !settings.interactive) {
      return;
    }
    if (count === 8) {
      waves.copyWithin(0, 3);
      count--;
    }
    waves.set([u, v, time], 3 * count);
    count++;
  }
  const draw = (now) => {
    const dt = last ? Math.min(0.08, (now - last) / 1e3) : 0;
    last = now;
    time += dt * settings.speed;
    lamp += (target - lamp) * (1 - Math.exp(-dt * 3));
    while (count && time - waves[2] > 5) {
      waves.copyWithin(0, 3);
      count--;
    }
    for (const layer of [fog, dustPass]) {
      gl.useProgram(layer.program);
      gl.uniform3fv(layer.brand, brand);
      gl.uniform3fv(layer.surface, surface);
      gl.uniform1i(layer.blendWithPage, blendWithPage ? 1 : 0);
      gl.uniform2f(layer.size, canvas.width, canvas.height);
      gl.uniform2f(layer.cursor, x, y);
      gl.uniform1f(layer.time, time);
      gl.uniform1f(layer.lamp, lamp);
      gl.uniform1i(layer.count, count);
      gl.uniform3fv(layer.pulses, waves);
      if (layer === fog) {
        gl.disable(gl.BLEND);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, blendWithPage ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
        gl.drawArraysInstanced(
          gl.TRIANGLE_STRIP,
          0,
          4,
          Math.round(32e3 * settings.density * Math.min(1, aspect))
        );
      }
    }
    canvas.style.opacity = "1";
    if (!settings.paused) {
      frame = requestAnimationFrame(draw);
    }
  };
  const restart = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  };
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!(w && h)) {
      return;
    }
    aspect = w / h;
    const ratio = Math.min(
      2,
      Math.max(devicePixelRatio, 1200 / h),
      Math.sqrt(425e4 / (w * h)),
      4096 / Math.max(w, h)
    );
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    restart();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    restart();
  });
  const targetElement = interactionTarget ?? host;
  const point = (e) => {
    const rect = canvas.getBoundingClientRect();
    const u = (e.clientX - rect.left) / rect.width;
    const v = (e.clientY - rect.top) / rect.height;
    if (!(u >= 0 && u <= 1 && v >= 0 && v <= 1)) {
      return null;
    }
    if (rotation === 90) {
      return [(v - 0.5) * aspect, 1 - u];
    }
    if (rotation === -90) {
      return [(0.5 - v) * aspect, u];
    }
    return [(u - 0.5) * aspect, v];
  };
  const leave = () => {
    x = -5;
    y = -5;
    target = 0;
  };
  const hit = (e) => {
    if (e.button === 0 && e.type === (e.pointerType === "touch" ? "pointerup" : "pointerdown")) {
      const location = point(e);
      if (location) {
        pulse(...location);
      }
    }
  };
  pulse(0, 0);
  targetElement.addEventListener(
    "pointermove",
    (e) => {
      if (settings.paused || !settings.interactive || e.pointerType === "touch") {
        return;
      }
      const location = point(e);
      if (!location) {
        leave();
        return;
      }
      [x, y] = location;
      target = x / aspect * 0.17;
    },
    options
  );
  targetElement.addEventListener("pointerleave", leave, options);
  targetElement.addEventListener("pointercancel", leave, options);
  let press = null;
  if (interactionTarget) {
    interactionTarget.addEventListener(
      "pointerdown",
      (e) => {
        press = [e.clientX, e.clientY];
      },
      options
    );
  }
  if (!interactionTarget) {
    host.addEventListener("pointerdown", hit, options);
    host.addEventListener("pointerup", hit, options);
  }
  targetElement.addEventListener(
    "click",
    (e) => {
      if (e.detail === 0) {
        if (!interactionTarget) {
          pulse(0, 0.5);
        }
      } else if (interactionTarget && (!press || Math.hypot(e.clientX - press[0], e.clientY - press[1]) < 8)) {
        const location = point(e);
        if (location) {
          pulse(...location);
        }
      }
    },
    options
  );
  window.addEventListener("blur", leave, options);
  document.addEventListener("visibilitychange", restart, options);
  const theme = new MutationObserver(() => {
    updateBrand();
    if (settings.paused) {
      restart();
    }
  });
  theme.observe(document.documentElement, {
    attributeFilter: ["class", "style", "data-theme"]
  });
  if (host.parentElement) {
    theme.observe(host.parentElement, { attributeFilter: ["class", "style"] });
  }
  resize.observe(canvas);
  visibility.observe(canvas);
  return {
    dispose() {
      events.abort();
      theme.disconnect();
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      gl.deleteProgram(fog.program);
      gl.deleteProgram(dustPass.program);
      canvas.style.opacity = "0";
    },
    update(next) {
      if (settings.interactive && !next.interactive) {
        leave();
      }
      settings = next;
      updateBrand();
      restart();
    }
  };
}
function EmberWave({
  blendWithPage = false,
  className,
  children,
  density = 1,
  speed = 1,
  interactive = true,
  interactionRef,
  rotation = 0,
  paused = false,
  waveLabel = "Send a wave through the particles",
  ...props
}) {
  const ref = useRef(null);
  const scene = useRef(void 0);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const still = paused || Boolean(reduced);
  const enabled = ready && interactive && !still && !interactionRef;
  const config = useRef({
    density: 1,
    interactive: false,
    paused: true,
    speed: 1
  });
  useEffect(() => {
    config.current = {
      density: Math.max(0, Math.min(2, density)),
      interactive,
      paused: still,
      speed: Math.max(0.1, Math.min(3, speed))
    };
    scene.current?.update(config.current);
  }, [density, speed, interactive, still]);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) {
      return;
    }
    const lost = (event) => {
      event.preventDefault();
      setReady(false);
      scene.current?.dispose();
      scene.current = void 0;
    };
    const restore = () => {
      scene.current = mount(
        canvas,
        config.current,
        blendWithPage,
        interactionRef?.current ?? null,
        rotation
      );
      setReady(Boolean(scene.current));
    };
    restore();
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restore);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restore);
      scene.current?.dispose();
      scene.current = void 0;
    };
  }, [blendWithPage, interactionRef, rotation]);
  return <div
    {...props}
    className={cn("relative isolate overflow-hidden", className)}
  >
      <button
    aria-label={waveLabel}
    aria-hidden={!enabled || void 0}
    disabled={!enabled}
    className="focus-ring absolute inset-0 -z-10 size-full touch-manipulation overflow-hidden border-0 p-0 text-brand outline-none focus-visible:ring-inset"
    style={{
      background: blendWithPage ? "radial-gradient(ellipse 48% 58% at 50% 0%, color-mix(in srgb, currentColor 28%, transparent), transparent 86%)" : "radial-gradient(ellipse 42% 52% at 50% 0%, currentColor, color-mix(in srgb, currentColor 36%, black) 31%, black 90%)"
    }}
    type="button"
  >
        <canvas
    className="pointer-events-none block size-full opacity-0"
    ref={ref}
  />
      </button>
      {children}
    </div>;
}
export {
  EmberWave as default
};
