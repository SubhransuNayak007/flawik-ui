"use client";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createFilm } from "./blood-film";
import { createFluid, EDGE_SELECTOR } from "./blood-fluid";
const BLOOD = [0.7, 0.015, 0.03];
const STEP = 1 / 60;
const FADE_SECONDS = 2.6;
const start = (canvas, paint, { body = 0.6, linger = 3 }, onLost) => {
  const film = createFilm(canvas);
  if (!film) {
    return null;
  }
  const fluid = createFluid({ grip: 0.35 });
  let frame = 0;
  let last = 0;
  let now = 1;
  let latest = 1;
  let lost = false;
  let placed = false;
  let edges = [];
  let place = { x: 0, y: 0 };
  let runs = [];
  const fit = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!(width && height)) {
      return false;
    }
    const scale = Math.min(
      window.devicePixelRatio,
      2,
      2560 / Math.max(width, height)
    );
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));
    const box = canvas.getBoundingClientRect();
    const x = box.left + window.scrollX;
    const y = box.top + window.scrollY;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const shift = placed ? { x: place.x - x, y: place.y - y } : void 0;
    if (film.resize(shift)) {
      if (shift) {
        fluid.shift(shift.x, shift.y);
        runs = runs.map((run) => ({
          at: run.at,
          x: run.x + shift.x,
          y: run.y + shift.y
        }));
      } else {
        fluid.clear();
        film.clear();
        runs = [];
      }
      fluid.resize(width, height, height - 14);
    }
    placed = true;
    place = { x, y };
    return true;
  };
  const look = () => {
    const box = canvas.getBoundingClientRect();
    const host = canvas.parentElement?.parentElement;
    edges = [];
    for (const element of document.querySelectorAll(EDGE_SELECTOR)) {
      if (host?.contains(element) || element.contains(canvas)) {
        continue;
      }
      const rect = element.getBoundingClientRect();
      const top = rect.top - box.top;
      if (rect.width > 0 && top > 0 && top < box.height && rect.right > box.left && rect.left < box.right) {
        edges.push({
          bottom: rect.bottom - box.top,
          left: rect.left - box.left,
          right: rect.right - box.left,
          top
        });
      }
    }
  };
  const feed = (x, y, strength) => {
    fluid.open({
      radius: 3.4 + strength,
      rate: 24 * strength,
      seconds: 0.4 * strength,
      spread: 1,
      x,
      y
    });
  };
  const tick = (time) => {
    frame = 0;
    if (lost || !fit()) {
      last = 0;
      return;
    }
    const dt = last ? Math.min(0.034, (time - last) / 1e3) : STEP;
    last = time;
    now += dt;
    const shape = [];
    const changing = paint()({
      bar: (fromX, fromY, toX, toY, radius) => {
        shape.push(fromX, fromY, toX, toY, radius, radius, 1.2, now);
      },
      drip: (x, y, strength = 1) => {
        let best = x;
        for (let offset = -14; offset <= 14; offset += 4) {
          if (fluid.slick(x + offset, y) > fluid.slick(best, y)) {
            best = x + offset;
          }
        }
        look();
        runs.push({ at: now, x: best, y });
        feed(best, y, strength);
      },
      height: canvas.clientHeight,
      surge: (strength, within) => {
        for (const run of runs) {
          if (now - run.at < within) {
            feed(run.x, run.y, strength);
            fluid.spray(run.x, run.y, 54, 2, now);
          }
        }
        runs = [];
      },
      width: canvas.clientWidth
    });
    if (changing || !fluid.idle) {
      latest = now;
    }
    const layers = fluid.step(dt, now, edges, linger * 0.8);
    for (const value of shape) {
      layers.live.push(value);
    }
    film.draw(layers, {
      body,
      fill: 0,
      fillTime: 1,
      linger,
      now,
      tint: BLOOD
    });
    if (now - latest < linger + FADE_SECONDS) {
      frame = requestAnimationFrame(tick);
      return;
    }
    last = 0;
    film.clear();
  };
  const wake = () => {
    latest = now;
    if (!(frame || lost)) {
      frame = requestAnimationFrame(tick);
    }
  };
  const lose = () => {
    lost = true;
    canvas.style.visibility = "hidden";
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lose);
  const resize = new ResizeObserver(wake);
  resize.observe(canvas);
  return {
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lose);
      film.dispose();
    },
    wake
  };
};
const useBloodOverlay = (painter, options = {}) => {
  const canvas = useRef(null);
  const engine = useRef(null);
  const failed = useRef(false);
  const latest = useRef(painter);
  const settings = useRef(options);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    latest.current = painter;
  }, [painter]);
  const wake = useCallback(() => {
    if (reduced || failed.current || !canvas.current) {
      return false;
    }
    if (!engine.current) {
      engine.current = start(
        canvas.current,
        () => latest.current,
        settings.current,
        () => {
          failed.current = true;
          setReady(false);
        }
      );
      failed.current = !engine.current;
      setReady(!failed.current);
    }
    engine.current?.wake();
    return !failed.current;
  }, [reduced]);
  useEffect(
    () => () => {
      engine.current?.dispose();
      engine.current = null;
      setReady(false);
    },
    []
  );
  useEffect(() => {
    if (reduced) {
      engine.current?.dispose();
      engine.current = null;
      setReady(false);
    }
  }, [reduced]);
  return { canvas, ready, wake };
};
export {
  BLOOD,
  useBloodOverlay
};
