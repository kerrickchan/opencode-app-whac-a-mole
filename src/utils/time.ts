export function formatSeconds(ms: number): string {
  return (Math.max(0, ms) / 1000).toFixed(1);
}

export function getCountdownLabel(ms: number): string {
  return String(Math.max(1, Math.ceil(ms / 1000)));
}
