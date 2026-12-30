// Красные всадники: выезжают из-за пластины, скачут друг за другом по её краю и скрываются. Рост = 1, шаги в шестнадцатых.
import { PAPER, PIGMENTS } from '../compose.js';
import { TALL, nearest } from './edges.js';

const { red, black, ochre, blue } = PIGMENTS;
const HORSE = { body: [-0.31, 0.34, 0.31, 0.34], neck: [0.26, 0.4, 0.42, 0.66], muzzle: [0.39, 0.69, 0.55, 0.63], man: [-0.02, 0.44, 0.02, 0.76], arm: [0.02, 0.66, 0.3, 0.52], head: [0.03, 0.83] };
const legs = (a, b, c, d) => ({ leg1: [-0.24, 0.28, a, -0.02], leg2: [-0.16, 0.28, b, -0.02], leg3: [0.16, 0.28, c, -0.02], leg4: [0.24, 0.28, d, -0.02] });
/** span: полуширина между копытами, в ростах. Обе пары на ребре, поэтому угол он берёт дугой. main: по этой детали линия, когда уходит боком. */
export const RIDER = {
  title: 'всадник', walk: [0.58, 0.98], span: 0.3, main: 'body', colors: [red, black, PAPER, ochre, blue],
  parts: [...[1, 2, 3, 4].map((n) => ({ name: `leg${n}`, wide: 0.05, color: red, like: 'body' })), { name: 'body', wide: 0.18, color: red, at: 0.34 }, { name: 'neck', wide: 0.1, color: red, like: 'body' }, { name: 'muzzle', wide: 0.09, color: red, like: 'body' }, { name: 'man', wide: 0.16, color: black, at: 0.6, unlike: 'body' }, { name: 'arm', wide: 0.05, color: black, like: 'man' }, { name: 'head', round: 0.1, color: PAPER, at: 0.83 }],
  poses: { pass: { ...HORSE, ...legs(-0.26, -0.14, 0.14, 0.26) }, leap: { ...HORSE, ...legs(-0.4, 0, 0, 0.4) } },
};

const CELL = TALL * 0.1, HOP = TALL * 0.5, FAR = 7, LEAST = 6, LEVEL = (50 * Math.PI) / 180;

/** Самая длинная дорога через верх пластины: { edge, from, to, first: верх, long: ростов }, или ничего. */
export function rides(edge) {
  const n = Math.ceil(edge.long / CELL), step = edge.long / n, at = (i) => ((i % n) + n) % n, list = Array.from({ length: n }, (_, i) => edge.at(i * step));
  const free = list.map((p) => edge.free(p, edge.walk)), top = list.map((p, i) => free[i] && Math.abs(nearest(p.up - Math.PI / 2)) <= LEVEL);
  let best = null;
  for (let i = 0; i < n; i += 3) {
    if (!top[i]) continue;
    // В обе стороны, пока свободно. Кончить лучше там, где лошадь спрячется целиком.
    const [a, b] = [-1, 1].map((k) => {
      let last = 0, hid = 0;
      for (let d = 1; d < Math.min(n / 2 - 6, (FAR * TALL) / step) && free[at(i + k * d)]; d++) { last = d; if (edge.hidden(list[at(i + k * d)])) hid = d; }
      return hid > (1.5 * TALL) / step ? hid : last;
    });
    const long = ((a + b) * step) / TALL;
    if (long >= LEAST && (!best || long > best.long + 0.01 || (long > best.long - 0.01 && Math.abs(a - b) < best.skew))) best = { edge, from: (i - a) * step, to: (i + b) * step, first: list[i], long, skew: Math.abs(a - b) };
  }
  return best ? [best] : [];
}

/** Галоп: две шестнадцатых и восьмая. keys: { at, s, pose, in: 0 спрятан, 1 наполовину, 2 на виду }. */
export function gallop({ from, to }, way) {
  const [a, b] = way > 0 ? [from, to] : [to, from], hops = Math.max(3, Math.ceil(Math.abs(b - a) / HOP)), keys = [{ at: 0, s: a, pose: 'pass', in: 0 }, { at: 2, s: a, pose: 'pass', in: 1 }, { at: 3, s: a, pose: 'pass', in: 2 }];
  for (let k = 1; k <= hops; k++) keys.push({ at: 4 + 4 * Math.floor((k - 1) / 3) + ((k - 1) % 3), s: a + ((b - a) * k) / hops, pose: k % 3 === 2 ? 'pass' : 'leap', in: 2 });
  const end = 4 + 4 * Math.ceil(hops / 3);
  keys.push({ at: end, s: b, pose: 'pass', in: 1 }, { at: end + 2, s: b, pose: 'pass', in: 0 });
  return { keys, end: end + 3 };
}
