const MINOR = [0, 3, 5, 7, 10], MAJOR = [0, 2, 4, 7, 9], ROOT = 62;

/** Ступень пентатоники от ре. */
export function degree(d, major) {
  const o = Math.floor(d / 5);
  return ROOT + 12 * o + (major ? MAJOR : MINOR)[d - o * 5];
}
