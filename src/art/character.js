// Характер картины: из красок и форм в семь шкал от 0 до 1. От них зависит вся музыка.

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const light = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;

/** Сырые величины. figures: { form, x, y, area, rgb, a }. */
export function measure(figures) {
  const all = figures.reduce((s, f) => s + f.area, 0) || 1, mean = (g) => figures.reduce((s, f) => s + g(f) * f.area, 0) / all;
  const mood = [0, 1, 2].map((k) => mean((f) => f.rgb[k]));
  // Ось: куда вытянуты фигуры. Крест от креста не отличить, поэтому по модулю 90.
  const re = mean((f) => Math.cos((f.a * Math.PI) / 45)), im = mean((f) => Math.sin((f.a * Math.PI) / 45));
  return {
    warm: (mood[0] - mood[2]) / 255,
    light: light(mood),
    contrast: mean((f) => Math.hypot(...f.rgb.map((v, k) => v - mood[k]))) / 255,
    full: all,
    mass: Math.max(0, ...figures.map((f) => f.area)) / all,
    round: mean((f) => (f.form === 'circle' || f.form === 'half' ? 1 : f.form === 'tri' ? 0.3 : 0)) + figures.filter((f) => f.form === 'circle' || f.form === 'half').length * 0.05,
    tilt: Math.abs((Math.atan2(im, re) * 45) / Math.PI),
  };
}

/** Десятая доля, середина и девяностая по 108 картинам из 54 фото. «Тёплая» значит теплее обычной картины, а не теплее серого. */
const SCALE = {
  warm: [-0.01, 0.38, 0.61], light: [0.27, 0.43, 0.59], contrast: [0.21, 0.31, 0.47], full: [0.085, 0.135, 0.205],
  mass: [0.33, 0.41, 0.505], round: [0, 0.12, 0.52], tilt: [12, 19, 34.5],
};

export function character(figures) {
  const raw = measure(figures);
  return Object.fromEntries(Object.entries(raw).map(([k, v]) => { const [lo, mid, hi] = SCALE[k]; return [k, clamp(v < mid ? (0.5 * (v - lo)) / (mid - lo) : 0.5 + (0.5 * (v - mid)) / (hi - mid), 0, 1)]; }));
}
