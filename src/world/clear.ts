import { Vector3, type Matrix4 } from 'three';

/** Выпуклая пластина в пространстве: вершины и нормали граней. */
export interface Solid {
  points: Vector3[];
  normals: Vector3[];
}

/** outline: очертание в плоскости детали, half: половина толщины. */
export function solid(outline: readonly { x: number; y: number }[], half: number, at: Matrix4): Solid {
  const n = outline.length;
  const points = [-half, half].flatMap((z) => outline.map((p) => new Vector3(p.x, p.y, z).applyMatrix4(at)));
  const face = points[n].clone().sub(points[0]).normalize();
  const sides = outline.map((_, i) => points[(i + 1) % n].clone().sub(points[i]).cross(face).normalize());
  return { points, normals: [face, ...sides] };
}

/** Есть ли плоскость между ними. Проверяем только грани: изредка скажет «нет» зря, но никогда не пропустит пересечения. */
export function apart(a: Solid, b: Solid) {
  const split = (one: Solid, other: Solid) =>
    one.normals.some((n) => {
      let [low, high, low2, high2] = [Infinity, -Infinity, Infinity, -Infinity];
      for (const p of one.points) {
        const d = p.dot(n);
        low = Math.min(low, d);
        high = Math.max(high, d);
      }
      for (const p of other.points) {
        const d = p.dot(n);
        low2 = Math.min(low2, d);
        high2 = Math.max(high2, d);
      }
      return low2 > high || low > high2;
    });
  return split(a, b) || split(b, a);
}
