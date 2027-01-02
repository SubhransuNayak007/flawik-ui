function sampleVideoFrames(video, framesPerSecond, sample) {
  const hz = Number.isFinite(framesPerSecond) ? framesPerSecond : 12;
  const interval = 1e3 / Math.min(60, Math.max(1, hz));
  let lastSample = Number.NEGATIVE_INFINITY;
  let lastTime = Number.NEGATIVE_INFINITY;
  let frame = 0;
  let stopped = false;
  function tick(now, mediaTime) {
    if (!stopped && now - lastSample >= interval - 1 && mediaTime !== lastTime) {
      lastSample = Number.isFinite(lastSample) ? Math.max(lastSample + interval, now - interval) : now;
      lastTime = mediaTime;
      sample();
    }
  }
  if (typeof video.requestVideoFrameCallback === "function" && typeof video.cancelVideoFrameCallback === "function") {
    const next2 = (now, metadata) => {
      tick(now, metadata.mediaTime);
      if (!stopped) {
        frame = video.requestVideoFrameCallback(next2);
      }
    };
    frame = video.requestVideoFrameCallback(next2);
    return () => {
      stopped = true;
      video.cancelVideoFrameCallback(frame);
    };
  }
  const next = (now) => {
    tick(now, video.currentTime);
    if (!stopped) {
      frame = requestAnimationFrame(next);
    }
  };
  frame = requestAnimationFrame(next);
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
  };
}
function videoCover(sourceWidth, sourceHeight, targetWidth, targetHeight) {
  const aspect = targetWidth / Math.max(1, targetHeight);
  const width = Math.min(sourceWidth, sourceHeight * aspect);
  const height = Math.min(sourceHeight, sourceWidth / Math.max(1e-3, aspect));
  return [
    (sourceWidth - width) / 2,
    (sourceHeight - height) / 2,
    width,
    height
  ];
}
export {
  sampleVideoFrames,
  videoCover
};
