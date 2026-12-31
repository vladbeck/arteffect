// Дорога белого квадрата: точка вдали видна в просвет между пластинами, по этому лучу он выходит вперёд, к зрителю, и опускается на ребро.
import { DEPTH, apart } from '../space.js';
import { TALL, inside } from './edges.js';

/** Половина стороны. */
export const HALF = 0.0375;
const FAR = 17, FRONT = DEPTH / 2 + 0.15, POINT = 0.25;
const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

/** ray: { o, d } из Hang.ray. t: 0 вдали, 1 на ребре. land: середина квадрата на ребре сейчас. */
export function fly(ray, t, land) {
  const near = (FRONT - ray.o[2]) / ray.d[2], k = 1 / mix(1 / FAR, 1 / near, smooth(t / 0.6)), p = ray.o.map((v, i) => v + ray.d[i] * k);
  const over = smooth((t - 0.45) / 0.45), down = smooth((t - 0.8) / 0.2);
  return { at: [mix(p[0], land[0], over), mix(p[1], land[1], over), mix(p[2], land[2], down)], size: mix(POINT, 1, smooth(t / 0.6)), over };
}

/** Луч, по которому квадрат никого не задевает, или null. Точка начала всегда на экране. known: луч, который попробовать первым. */
export function clearRay(hang, lens, place, dice, known = null) {
  const { body } = hang, { plate } = place.edge, spots = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 8; j++) spots.push([lens.W * (0.1 + 0.2 * i), lens.H * (0.1 + 0.11 * j), dice()]);
  spots.sort((a, b) => a[2] - b[2]);
  const { x, y, up } = place.first, z = plate.depth, k = 1 - z / body.far, c = HALF / k, land = [(x + Math.cos(up) * c) * k, (y + Math.sin(up) * c) * k, z];
  for (const ray of (function* () { if (known) yield known; for (const [sx, sy] of spots) yield hang.ray(sx, sy, lens); })()) {
    let ok = true;
    for (let i = 0; ok && i <= 60; i++) {
      const { at, size } = fly(ray, i / 60, land), zoom = 1 - at[2] / body.far, u = at[0] / zoom, v = at[1] / zoom;
      ok = body.plates.every((q) => {
        if (Math.abs(at[2] - q.depth) > body.slot / 2 + 0.03) return true;
        if (q === plate) return i > 54 || !inside(q.poly, u, v, -0.03);
        const r = ((HALF * 1.42 * size) / zoom) * (i > 54 ? 0.9 : 1), ring = Array.from({ length: 8 }, (_, n) => [u + r * Math.cos((n * Math.PI) / 4), v + r * Math.sin((n * Math.PI) / 4)]);
        // Нижние у самого ребра не мешают: квадрат садится перед ними.
        return (i > 54 && q.layer < plate.layer) || apart(ring, q.poly, 0.01);
      });
    }
    if (ok) return ray;
  }
  return null;
}
export const landing = (stand) => stand.foot.map((v, i) => v + (stand.U[i] * HALF) / TALL);
