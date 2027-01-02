const POSES = [
  "idle",
  "listening",
  "thinking",
  "speaking",
  "paused",
  "review",
  "done",
  "blocked"
];
const EYES = {
  blocked: [17, 17, -1, 5, 11.5],
  done: [29, 29, 0, -4, 12.5],
  idle: [30, 30, -1.5, -3, 11.5],
  listening: [36, 36, 0, -10, 14],
  paused: [30, 30, -1.5, -3, 11.5],
  review: [29, 31, 4, -3, 11.5],
  speaking: [30, 30, 0, -3, 11.5],
  thinking: [21, 26, 4, -8, 11.5]
};
const FOLLOWS_POINTER = /* @__PURE__ */ new Set([
  "idle",
  "listening",
  "speaking"
]);
const DEFAULT_SIZE = 168;
const MIN_SIZE = 96;
const MAX_SIZE = 220;
const TURN = [
  { ms: 1400, pose: "listening" },
  { ms: 1300, pose: "thinking" },
  { ms: 2600, pose: "speaking" }
];
const OUTCOME_MS = 2200;
const OUTCOMES = ["done", "review", "blocked"];
export {
  DEFAULT_SIZE,
  EYES,
  FOLLOWS_POINTER,
  MAX_SIZE,
  MIN_SIZE,
  OUTCOMES,
  OUTCOME_MS,
  POSES,
  TURN
};
