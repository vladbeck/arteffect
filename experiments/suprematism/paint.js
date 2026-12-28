// Краска из игры для плоского холста: штрихи сухой кисти, мягкие пятна, живое зерно.
// На пластинах то же самое считает шейдер в view3d.js.

const SIDE = 512, UNITS = 8, GRAIN = 256, SHOTS = 4;
/** Единиц краски в единице картины: штрихи той же частоты, что в игре. */
const DENSE = 40;
/** Насколько краска темнеет в среднем: цвет поднимаем на столько же. */
export const LIFT = 1.07;

/** Шум, который повторяется без шва через nx и ny клеток. */
function lattice(nx, ny) {
  const v = Float32Array.from({ length: nx * ny }, Math.random), at = (x, y) => v[(y % ny) * nx + (x % nx)];
  return (u, w) => {
    const x = u * nx, y = w * ny, i = Math.floor(x), j = Math.floor(y), s = (t) => t * t * (3 - 2 * t), a = s(x - i), b = s(y - j);
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
}
function tile(size, alpha) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d'), d = g.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const [tone, a] = alpha(x / size, y / size), i = (y * size + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = tone; d.data[i + 3] = a * 255; }
  g.putImageData(d, 0, 0);
  return c;
}

export class Paint {
  constructor(ctx) {
    const brush = lattice(9, 128), a = lattice(21, 21), b = lattice(45, 45), c = lattice(90, 90);
    this.ctx = ctx;
    this.brush = ctx.createPattern(tile(SIDE, (u, v) => {
      const tooth = brush(u, v) * 0.6 + (a(u, v) * 0.55 + b(u, v) * 0.3 + c(u, v) * 0.15) * 0.8;
      return [0, Math.max(0, 1 - (0.9 + tooth * 0.13) / LIFT)];
    }), 'repeat');
    this.grain = Array.from({ length: SHOTS }, () => ctx.createPattern(tile(GRAIN, () => { const n = Math.random() - 0.5; return [n > 0 ? 255 : 0, Math.abs(n) * 0.13]; }), 'repeat'));
  }

  /** Залить уже начатый контур. at: место, угол штриха и номер фигуры. u: точек экрана в единице картины. */
  fill(rgb, { x, y, a, seed }, u) {
    const g = this.ctx, k = (u * UNITS) / DENSE / SIDE;
    g.fillStyle = `rgb(${rgb.map((v) => Math.min(255, Math.round(v * LIFT))).join()})`;
    g.fill();
    // Контур уже построен, поэтому двигается только рисунок краски.
    g.save();
    g.translate(x, y); g.rotate((a * Math.PI) / 180); g.scale(k, k); g.translate(seed * 131, seed * 197);
    g.fillStyle = this.brush;
    g.fill();
    g.restore();
  }

  /** Зерно на весь лист, 14 раз в секунду новое. dot: размер зерна в точках экрана. */
  dust(W, H, dot, force) {
    const g = this.ctx, shot = Math.floor(performance.now() / 1000 * 14), j = (shot * 97) % GRAIN;
    g.save();
    g.globalAlpha = force; g.fillStyle = this.grain[shot % SHOTS];
    g.scale(dot, dot); g.translate(-j, -((j * 7) % GRAIN));
    g.fillRect(j, (j * 7) % GRAIN, W / dot, H / dot);
    g.restore();
  }
}
