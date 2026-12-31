// «Зеркальная струя», харьковская беседка-фонтан, из плит, полукругов и брусьев. Рост человека = 1.
// Пропорции сняты с фотографии: большая арка, на ней две, за ними одна. Вода только внизу, в чёрном квадрате цоколя.
import { PAPER, PIGMENTS } from '../compose.js';

const { red, blue, black } = PIGMENTS, GRANITE = [92, 98, 104], ICE = [206, 230, 244], DEEP = [120, 170, 225], RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

/** Когда пошла вода и когда иссякла: первой, до того как сложится остальное. */
export const POUR = 80, DRY = 110;
/** Что звучит, пока она растёт, от начала второго такта: [шестнадцатая, звук, нота]. На 34, 36, 37 и 38 смыкаются арки. */
const RISE = [[0, 'stone', 0], [4, 'stone', 1], [8, 'stone', 2], [12, 'stone', 1], [16, 'stone', 3], [18, 'stone', 3], [20, 'stone', 4], [22, 'stone', 2], [24, 'stone', 5], [26, 'stone', 5], [28, 'stone', 6], [30, 'stone', 6], [32, 'stone', 7], [34, 'join', 6], [36, 'join', 7], [37, 'join', 7], [38, 'join', 8], [39, 'stone', 9]];
/** Стеклянные ноты воды сбегают вниз, под ними журчание. */
const FALL = [10, 8, 7, 5, 9, 7, 6, 4, 8, 6, 5, 3];

export const streamSounds = (grow, fold) => [
  ...RISE.map(([at, kind, k]) => ({ at: grow + at, kind, k })),
  ...FALL.map((k, i) => ({ at: POUR + 1 + i * 2, kind: 'drop', k })),
  ...Array.from({ length: 7 }, (_, i) => ({ at: POUR + i * 4, kind: 'purl' })),
  ...Array.from({ length: 16 }, (_, n) => ({ at: fold + n, kind: 'pebble', k: Math.round(9 - n * 0.6) })),
];

/** Рисует в осях башни. rise(at, long): сколько выросло часть, начатая на этой шестнадцатой. Отдаёт высоту для тени. */
export function stream({ put, quad, tint, rise, pos, left, k, thin, line, N, T, U, L }) {
  const back = N.map((m) => -m);
  // Плита: лицо с тёмной гранью справа, верх и борта. Стоячая растёт вверх.
  const slab = (x, wide, y0, y1, z0, z1, paint, tone, g, dark = 0.2, id = 201) => {
    if (g <= 0.01) return;
    const a = x - wide / 2, b = x + wide / 2, e = clamp(wide * dark, line / k, wide * 0.4), Y = y0 + (y1 - y0) * g, h = Y - y0, d = z1 - z0;
    quad([put(a, y0, z1), put(b - e, y0, z1), put(b - e, Y, z1), put(a, Y, z1)], N, tint(paint, tone), wide, h, id);
    quad([put(b - e, y0, z1), put(b, y0, z1), put(b, Y, z1), put(b - e, Y, z1)], N, tint(paint, tone * 0.5), e, h, id);
    quad([put(a, Y, z1), put(b, Y, z1), put(b, Y, z0), put(a, Y, z0)], U, tint(paint, 1.04), wide, d, id);
    quad([put(b, y0, z1), put(b, y0, z0), put(b, Y, z0), put(b, Y, z1)], T, tint(paint, 0.5), d, h, id);
    quad([put(a, y0, z0), put(a, y0, z1), put(a, Y, z1), put(a, Y, z0)], L, tint(paint, tone * 0.8), d, h, id);
  };
  // Половина полукруга от a0 до a1 градусов: лицо, тёмная кромка проёма, внешний и внутренний борта.
  const bow = (cx, cy, inner, outer, z0, z1, tone, a0, a1) => {
    for (let q = 0; q < 8; q++) {
      const A = (a0 + ((a1 - a0) * q) / 8) * RAD, B = (a0 + ((a1 - a0) * (q + 1)) / 8) * RAD, m = (A + B) / 2, rim = inner + (outer - inner) * 0.26, P = (r, a, z) => put(cx + r * Math.cos(a), cy + r * Math.sin(a), z);
      const out = N.map((_, e) => T[e] * Math.cos(m) + U[e] * Math.sin(m)), arc = (B - A) * outer;
      quad([P(rim, A, z1), P(outer, A, z1), P(outer, B, z1), P(rim, B, z1)], N, tint(PAPER, tone), outer - rim, arc, 202);
      quad([P(inner, A, z1), P(rim, A, z1), P(rim, B, z1), P(inner, B, z1)], N, tint(PAPER, tone * 0.55), rim - inner, arc, 202);
      quad([P(outer, A, z1), P(outer, A, z0), P(outer, B, z0), P(outer, B, z1)], out, tint(PAPER, Math.cos(m) > 0.3 ? 0.55 : 1.04), z1 - z0, arc, 202);
      quad([P(inner, B, z1), P(inner, B, z0), P(inner, A, z0), P(inner, A, z1)], out.map((e) => -e), tint(PAPER, 0.45), z1 - z0, arc, 202);
    }
  };
  // Арка: слева свет, справа тень. Половины растут от пят и смыкаются наверху.
  const arch = (cx, cy, inner, outer, z0, z1, light, shade, g) => { if (g > 0.02) { bow(cx, cy, inner, outer, z0, z1, shade, 0, 90 * g); bow(cx, cy, inner, outer, z0, z1, light, 180 - 90 * g, 180); } };
  const face = (a, b, y0, y1, z, tone, id = 203) => { if (y1 > y0) quad([put(a, y0, z), put(b, y0, z), put(b, y1, z), put(a, y1, z)], N, tint(PAPER, tone), b - a, y1 - y0, id); };

  // Цоколь: длинная плита, крылья, середина, в ней чёрный квадрат.
  slab(-0.06, 4.1, 0, 0.1, -0.3, 0.62, GRANITE, 1.25, rise(0), 0.02);
  for (const s of [-1, 1]) slab(s * 1.42, 1.2, 0.1, 0.5, -0.2, 0.35, GRANITE, 0.9, rise(4), 0.05);
  slab(0, 1.75, 0.1, 0.62, -0.5, 0.5, GRANITE, 1.08, rise(8), 0.05);
  const e = 0.29 * rise(12);
  if (e > 0.01) quad([put(-e, 0.35 - e, 0.53), put(e, 0.35 - e, 0.53), put(e, 0.35 + e, 0.53), put(-e, 0.35 + e, 0.53)], N, black, 0.5, 0.5, 204);
  // Ограда: глухая плита у пилона, столбы, ровный ритм брусков под перекладиной.
  for (const s of [-1, 1]) {
    slab(s * 1.08, 0.3, 0.5, 0.9, 0, 0.22, PAPER, 0.88, rise(16), 0.1);
    for (const x of [1.29, 1.96]) slab(s * x, 0.14, 0.5, 1.08, 0, 0.34, PAPER, 1.02, rise(18), 0.3);
    for (let q = 0; q < 4; q++) slab(s * (1.44 + q * 0.13), 0.06, 0.5, 0.88, 0.05, 0.2, PAPER, 0.86, rise(20 + q * 0.4), 0.35);
    slab(s * 1.64, 0.56, 0.88, 0.98, 0, 0.28, PAPER, 1.03, rise(22), 0.03);
    // Пилоны: задний виден сквозь проём.
    slab(s * 0.42, 0.12, 0.62, 2.4, -0.55, -0.35, PAPER, 0.6, rise(24));
    slab(s * 0.67, 0.48, 0.62, 2.34, 0.1, 0.5, PAPER, 1.02, rise(26), 0.16);
    slab(s * 0.7, 0.62, 2.32, 2.42, 0, 0.56, PAPER, 1.04, rise(28), 0.06);
  }
  arch(0, 2.4, 0.33, 0.5, -0.55, -0.35, 0.6, 0.5, rise(30));
  // Первый ярус: плита с вырезом, на ней большой полукруг.
  const wall = rise(32), Y = 2.42 + 0.82 * wall, z = 0.32, r = 0.44;
  if (wall > 0.02) {
    face(-0.82, -r, 2.42, Y, z, 0.8); face(r, 0.82, 2.42, Y, z, 0.64);
    for (let q = 0; q < 12; q++) {
      const a = -r + (2 * r * q) / 12, b = a + (2 * r) / 12, low = (x) => Math.min(Y, 2.46 + Math.sqrt(Math.max(0, r * r - x * x)));
      quad([put(a, low(a), z), put(b, low(b), z), put(b, Y, z), put(a, Y, z)], N, tint(PAPER, q < 6 ? 0.8 : 0.64), 0.07, 0.4, 203);
    }
    quad([put(0.82, 2.42, z), put(0.82, 2.42, -0.08), put(0.82, Y, -0.08), put(0.82, Y, z)], T, tint(PAPER, 0.5), 0.4, 0.8, 203);
    quad([put(-0.82, 2.42, -0.08), put(-0.82, 2.42, z), put(-0.82, Y, z), put(-0.82, Y, -0.08)], L, tint(PAPER, 0.64), 0.4, 0.8, 203);
    quad([put(-0.82, Y, z), put(0.82, Y, z), put(0.82, Y, -0.08), put(-0.82, Y, -0.08)], U, tint(PAPER, 1.04), 1.64, 0.4, 203);
  }
  arch(0, 2.46, r, 0.82, 0.1, 0.5, 1.04, 0.76, rise(32, 2));
  // Второй: две арки встык. Третий: одна за ними, в ложбине.
  arch(-0.42, 3.24, 0.21, 0.41, -0.05, 0.42, 1, 0.84, rise(35)); arch(0.42, 3.24, 0.21, 0.41, -0.05, 0.42, 0.86, 0.7, rise(36));
  const nest = rise(37);
  if (nest > 0.02) {
    const top = mix(3.2, 3.6, nest);
    for (const s of [-1, 1]) { const tone = s < 0 ? 0.94 : 0.68; face(Math.min(s * 0.2, s * 0.45), Math.max(s * 0.2, s * 0.45), Math.min(3.45, top), top, 0.23, tone); face(Math.min(0, s * 0.2), Math.max(0, s * 0.2), 3.2, Math.min(3.47, top), 0.22, tone - 0.07); }
  }
  arch(0, 3.6, 0.2, 0.45, -0.25, 0.24, 0.94, 0.68, nest);
  // Карниз, плоский купол, на первую долю красный шпиль.
  const lid = rise(38);
  slab(0, 0.9, 3.98, 4.06, -0.1, 0.44, PAPER, 1.04, lid, 0.06);
  if (lid > 0.05) for (let q = 0; q < 12; q++) {
    const [a, b] = [q, q + 1].map((n) => (n * 15) * RAD), P = (t) => put(0.4 * lid * Math.cos(t), 4.06 + 0.27 * lid * Math.sin(t), 0.3), tone = q < 5 ? 0.62 : 1;
    quad([put(0, 4.06, 0.3), P(a), P(b), put(0, 4.06, 0.3)], N, tint(GRANITE, tone), 0.2, 0.2, 205);
  }
  slab(0, 0.22, 4.3, 4.4, 0, 0.22, PAPER, 1.03, rise(39), 0.3);
  slab(0, Math.max(0.15, thin), 4.4, 5.05, 0, 0.18, red, 1.05, rise(48), 0.3, 206);
  // Вода: три струи в чёрном квадрате и синяя плита под ними. Время замерло, замерла и она.
  const water = smooth((pos - POUR) / 3) * (1 - smooth((pos - DRY) / 2)) * left;
  if (water > 0.01) {
    [[-0.17, 0.1, blue], [0, 0.17, ICE], [0.17, 0.1, blue]].forEach(([x, wide, paint], q) => {
      const top = 0.6, low = mix(top, 0.12, smooth(water * 1.6 - q * 0.25)), a = x - wide / 2, b = x + wide / 2, strip = (y0, y1, z, c) => { if (y1 > y0) quad([put(a, y0, z), put(b, y0, z), put(b, y1, z), put(a, y1, z)], N, c, wide, y1 - y0, 207); };
      strip(low, top, 0.56, paint);
      const drop = top - ((pos * 0.07 + q * 0.4) % 1) * 0.55;
      strip(Math.max(low, drop - 0.15), Math.min(top, drop), 0.59, q === 1 ? DEEP : ICE);
    });
    const g = smooth(water * 2 - 1);
    if (g > 0.01) quad([put(-0.7 * g, 0, 0.66), put(0.7 * g, 0, 0.66), put(0.7 * g, 0.12, 0.66), put(-0.7 * g, 0.12, 0.66)], N, blue, 1.4, 0.12, 208);
  }
  return [[48, 5.05], [38, 4.3], [35, 3.65], [32, 3.24], [26, 2.4], [8, 0.62]].reduce((top, [at, high]) => Math.max(top, high * rise(at)), 0);
}
