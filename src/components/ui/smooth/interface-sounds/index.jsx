import React from "react";
"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef
} from "react";
import {
  createSoundPlayer,
  isSoundCue,
  pickSoundVariation,
  SOUND_VARIATION_RATES
} from "./sounds";
import {
  createSoundPlayer as createSoundPlayer2,
  pickSoundVariation as pickSoundVariation2,
  renderSoundWav,
  SOUND_COLLECTIONS,
  SOUND_CUES,
  SOUND_DETAILS,
  SOUND_VARIATION_RATES as SOUND_VARIATION_RATES2
} from "./sounds";
const Context = createContext(() => void 0);
const heard = /* @__PURE__ */ new WeakSet();
const scopeSelector = "[data-sui-sound-scope]";
const silentSelector = '[data-sui-sound="off"], [inert], [aria-disabled="true"], :disabled';
const sliderSelector = 'input[type="range"], [role="slider"]';
const gestureSelector = '[data-sui-sound-gesture="drag"], [data-sui-sound-gesture="slide"]';
const gestureThreshold = 6;
const sliderKeys = /* @__PURE__ */ new Set([
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp"
]);
const actionable = 'button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';
function InterfaceSoundProvider({
  children,
  enabled = false,
  collection = "studio",
  samples,
  volume = 0.55
}) {
  const player = useRef(null);
  const clips = useRef(/* @__PURE__ */ new Map());
  const currentClip = useRef(null);
  const lastSample = useRef(Number.NEGATIVE_INFINITY);
  const lastTakes = useRef(/* @__PURE__ */ new Map());
  useEffect(() => () => player.current?.dispose(), []);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const bank = clips.current;
    const takes = lastTakes.current;
    if (samples && typeof Audio !== "undefined") {
      for (const src of new Set(Object.values(samples))) {
        if (bank.has(src)) {
          continue;
        }
        const clip = new Audio(src);
        clip.preload = "auto";
        bank.set(src, clip);
      }
    }
    return () => {
      currentClip.current?.pause();
      currentClip.current = null;
      bank.clear();
      takes.clear();
      player.current?.stop();
    };
  }, [enabled, samples]);
  const play = useCallback(
    (cue, { preview = false } = {}) => {
      if (!(enabled || preview) || volume <= 0) {
        return;
      }
      const src = samples?.[cue];
      let clip = src ? clips.current.get(src) : void 0;
      if (src && !clip && typeof Audio !== "undefined") {
        clip = new Audio(src);
        clips.current.set(src, clip);
      }
      if (clip) {
        const now = performance.now();
        if (now - lastSample.current < 65) {
          return;
        }
        lastSample.current = now;
        currentClip.current?.pause();
        clip.currentTime = 0;
        const take = pickSoundVariation(
          SOUND_VARIATION_RATES.length,
          lastTakes.current.get(clip.src)
        );
        lastTakes.current.set(clip.src, take);
        clip.preservesPitch = false;
        clip.playbackRate = SOUND_VARIATION_RATES[take] ?? 1;
        clip.volume = Math.min(1, volume);
        currentClip.current = clip;
        clip.play().catch(() => void 0);
        return;
      }
      player.current ??= createSoundPlayer();
      player.current.play(collection, cue, volume);
    },
    [collection, enabled, samples, volume]
  );
  return <Context.Provider value={play}>{children}</Context.Provider>;
}
function useInterfaceSound() {
  return useContext(Context);
}
function clickCue(origin) {
  const explicit = origin.closest("[data-sui-sound]")?.getAttribute("data-sui-sound") ?? null;
  if (origin.closest(silentSelector)) {
    return null;
  }
  if (isSoundCue(explicit)) {
    return explicit;
  }
  const control = origin.closest(actionable);
  if (!control || origin.closest(sliderSelector)) {
    return null;
  }
  if (control.matches("a[href]:not([download]), summary")) {
    return "navigate";
  }
  if (control.matches(
    '[role="switch"], [role="checkbox"], [role="menuitemcheckbox"], [aria-pressed]:not([role="tab"])'
  )) {
    const active = control.getAttribute("aria-checked") ?? control.getAttribute("aria-pressed");
    return active === "true" ? "toggle-off" : "toggle-on";
  }
  if (control.matches(
    '[role="tab"], [role="option"], [role="radio"], [role="menuitem"], [role="menuitemradio"]'
  )) {
    return "select";
  }
  return "press";
}
function SoundScope({ children }) {
  const play = useInterfaceSound();
  const slider = useRef(null);
  const keyStart = useRef(
    null
  );
  const gesture = useRef(null);
  const skipClick = useRef(null);
  const readSliderValue = (node) => node instanceof HTMLInputElement ? node.value : node.getAttribute("aria-valuenow");
  const getSlider = (node) => node.closest(sliderSelector) ?? node.closest('[data-sui-sound-slider], [data-slot="slider"]')?.querySelector(sliderSelector);
  const owns = (node, owner) => node.closest(scopeSelector) === owner;
  const portal = (node, owner) => !(owner.contains(node) || node.closest(scopeSelector));
  const passedThreshold = (start, event) => Math.hypot(event.clientX - start.x, event.clientY - start.y) >= gestureThreshold;
  const hear = (event, cue) => {
    if (cue && !heard.has(event)) {
      heard.add(event);
      play(cue);
    }
  };
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Delegates events; only the descendant controls are interactive.
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: Native controls retain their pointer and keyboard semantics.
    // biome-ignore lint/a11y/useKeyWithClickEvents: Native keyboard activation dispatches a click on the descendant.
    <div
      data-sui-sound-scope=""
      style={{ display: "contents" }}
      onClick={(event) => {
        if (event.target instanceof Element && portal(event.target, event.currentTarget)) {
          hear(event.nativeEvent, clickCue(event.target));
        }
      }}
      onClickCapture={(event) => {
        if (event.target instanceof Element && owns(event.target, event.currentTarget)) {
          if (skipClick.current?.anchor.contains(event.target) && event.timeStamp <= skipClick.current.until) {
            return;
          }
          hear(event.nativeEvent, clickCue(event.target));
        }
      }}
      onChangeCapture={(event) => {
        const node = event.target;
        if (!(node instanceof Element && owns(node, event.currentTarget)) || node.closest(silentSelector)) {
          return;
        }
        if (node instanceof HTMLSelectElement || node instanceof HTMLInputElement && node.type === "radio") {
          hear(event.nativeEvent, "select");
        } else if (node instanceof HTMLInputElement && node.type === "checkbox") {
          hear(event.nativeEvent, node.checked ? "toggle-on" : "toggle-off");
        }
      }}
      onDragStartCapture={(event) => {
        const node = event.target;
        if (node instanceof Element && owns(node, event.currentTarget) && !node.closest(silentSelector) && node.closest('[draggable="true"]')) {
          hear(event.nativeEvent, "drag");
        }
      }}
      onDrop={(event) => {
        const node = event.target;
        if (event.defaultPrevented && node instanceof Element && owns(node, event.currentTarget) && node.closest("[data-sui-sound-drop]") && !node.closest(silentSelector)) {
          hear(event.nativeEvent, "drop");
        }
      }}
      onKeyDownCapture={(event) => {
        const node = event.target;
        if (!event.repeat && sliderKeys.has(event.key) && node instanceof Element && owns(node, event.currentTarget) && !node.closest(silentSelector)) {
          const element = getSlider(node);
          if (element && !element.closest(silentSelector)) {
            keyStart.current = { element, value: readSliderValue(element) };
          }
        }
      }}
      onKeyUpCapture={(event) => {
        if (!sliderKeys.has(event.key)) {
          return;
        }
        const start = keyStart.current;
        keyStart.current = null;
        if (start && event.target instanceof Element && getSlider(event.target) === start.element && readSliderValue(start.element) !== start.value) {
          hear(event.nativeEvent, "slide");
        }
      }}
      onPointerDownCapture={(event) => {
        const node = event.target;
        if (event.button !== 0 || !event.isPrimary || !(node instanceof Element) || !owns(node, event.currentTarget) || node.closest(silentSelector)) {
          return;
        }
        skipClick.current = null;
        const element = getSlider(node);
        if (element && !element.closest(silentSelector)) {
          slider.current = {
            element,
            pointer: event.pointerId,
            value: readSliderValue(element)
          };
          return;
        }
        const anchor = node.closest(gestureSelector);
        if (anchor) {
          gesture.current = {
            anchor,
            id: event.pointerId,
            moved: false,
            x: event.clientX,
            y: event.clientY
          };
        }
      }}
      onPointerMoveCapture={(event) => {
        const start = gesture.current;
        if (start?.id === event.pointerId && !start.moved && passedThreshold(start, event)) {
          start.moved = true;
          if (start.anchor.getAttribute("data-sui-sound-gesture") === "drag") {
            hear(event.nativeEvent, "drag");
          }
        }
      }}
      onPointerUpCapture={(event) => {
        const start = slider.current;
        if (start?.pointer === event.pointerId) {
          slider.current = null;
          if (readSliderValue(start.element) !== start.value) {
            hear(event.nativeEvent, "slide");
          }
        }
        const drag = gesture.current;
        if (drag?.id === event.pointerId) {
          gesture.current = null;
          if (drag.moved || passedThreshold(drag, event)) {
            skipClick.current = {
              anchor: drag.anchor,
              until: event.timeStamp + 90
            };
            if (drag.anchor.getAttribute("data-sui-sound-gesture") === "slide") {
              hear(event.nativeEvent, "slide");
            }
          }
        }
      }}
      onPointerCancelCapture={(event) => {
        if (slider.current?.pointer === event.pointerId) {
          slider.current = null;
        }
        if (gesture.current?.id === event.pointerId) {
          gesture.current = null;
        }
      }}
      onBlurCapture={() => {
        keyStart.current = null;
      }}
    >
      {children}
    </div>
  );
}
export {
  InterfaceSoundProvider,
  SOUND_COLLECTIONS,
  SOUND_CUES,
  SOUND_DETAILS,
  SOUND_VARIATION_RATES2 as SOUND_VARIATION_RATES,
  SoundScope,
  createSoundPlayer2 as createSoundPlayer,
  pickSoundVariation2 as pickSoundVariation,
  renderSoundWav,
  useInterfaceSound
};
