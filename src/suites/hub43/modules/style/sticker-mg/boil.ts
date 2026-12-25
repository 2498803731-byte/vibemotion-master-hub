/**
 * 6fps 确定性定格微抖动算法（30fps 下每 5 帧跳变一次）
 */
export function getBoilTransform(frame: number, seed = 1) {
  const step = Math.floor(frame / 5);
  const s1 = Math.sin(step * 12.9898 + seed * 78.233) * 43758.5453;
  const r1 = s1 - Math.floor(s1) - 0.5;
  const s2 = Math.sin(step * 41.23 + seed * 19.11) * 19283.12;
  const r2 = s2 - Math.floor(s2) - 0.5;
  return {
    dx: r1 * 4.5,
    dy: r2 * 4.5,
    dr: r1 * 1.1,
  };
}
