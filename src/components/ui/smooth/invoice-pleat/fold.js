const clamp = (value) => Math.min(1, Math.max(0, value));
const ease = (value) => value * value * (3 - 2 * value);
function foldPose(progress) {
  const grow = ease(clamp(progress / 0.41));
  const top = ease(clamp((progress - 0.37) / 0.46));
  const bottom = ease(clamp((progress - 0.48) / 0.52));
  return {
    bottomAngle: -179 * (1 - bottom),
    grow,
    topAngle: 179 * (1 - top)
  };
}
export {
  foldPose
};
