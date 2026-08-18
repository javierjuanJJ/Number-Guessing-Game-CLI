export function startTimer() {
  return Date.now();
}

export function getElapsedMs(start) {
  return Date.now() - start;
}

export function formatDuration(ms) {
  const totalSeconds = ms / 1000;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) {
    return `${seconds.toFixed(1)}s`;
  }
  return `${minutes}m ${String(Math.floor(seconds)).padStart(2, '0')}s`;
}