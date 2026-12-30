// Звуки спиритов: тише касания, в ряду текущей музыки, не больше трёх сразу. Заводятся заранее, поэтому попадают точно в долю.
const MOST = 3;
/** Нижняя ступень металла у каждой формы, как в metal.js. */
const BASE = { tri: 10, rect: -5, strip: 5, line: 5, circle: -2, half: -2 };
/** Тихая подкладка уступает последнее место ударам в долю. */
const UNDER = new Set(['hush', 'tone', 'grind', 'swell', 'hum', 'run', 'gallop']);

export class Voice {
  onPlay = null;
  #busy = [];

  constructor(sound) {
    this.sound = sound;
    this.out = sound.ctx.createGain();
    this.out.connect(sound.touch);
  }

  /**
   * kind: hush шорох перед долей, blade металл косы, tone полёт квадрата, touch его посадка, wood удар топора, split раскол,
   * grind лезвие на колесе, note своя нота пластины { form, k }, swell корень набухает,
   * hum самолёт, слева направо, lift спортсмен поднял руки, chord их аккорд, k человек, run бег, gallop галоп, string прыжок на мосту. long: секунды.
   */
  play(kind, t, k = 0, long = 0) {
    this.#busy = this.#busy.filter((v) => v.to > t);
    const { metal } = this.sound;
    if (this.#busy.length >= MOST - (UNDER.has(kind) ? 1 : 0) || !metal.tune) return;
    const note = { hush: 0.2, blade: 0.5, touch: 0.35, wood: 0.12, split: 0.4, note: 1, lift: 0.4, chord: 1.2, string: 0.9 }[kind] ?? long;
    this.#busy.push({ to: t + note });
    if (kind === 'hush') this.#hush(t);
    else if (kind === 'blade') this.#ring(metal.tune(5, k), t, 0.022, 0.42);
    else if (kind === 'touch') this.#ring(metal.tune(10, 1), t, 0.021, 0.3);
    else if (kind === 'wood') this.#wood(metal.tune(-5, 0), t, 0.03);
    else if (kind === 'split') { this.#wood(metal.tune(-5, 0), t, 0.014); this.#ring(metal.tune(-5, 0), t, 0.0085, 0.35); this.#ring(metal.tune(-5, 0) * 1.5, t, 0.0085, 0.4); }
    else if (kind === 'grind') this.#grind(metal.tune(10, k), t, long);
    else if (kind === 'note') this.#ring(metal.tune(BASE[k.form], k.k), t, 0.022, 0.95);
    else if (kind === 'swell') for (const [up, level] of [[0.5, 0.014], [1, 0.01]]) this.#osc(metal.tune(-5, 0) * up, t, long + 0.25, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + long); g.exponentialRampToValueAtTime(0.0001, end); });
    else if (kind === 'lift') this.#ring(metal.tune(5, k), t, 0.018, 0.5);
    else if (kind === 'chord') for (let i = 0; i < k; i++) this.#ring(metal.tune(5, i), t, 0.026 / k, 1.2);
    else if (kind === 'run') this.#run(t, long);
    else if (kind === 'string') for (const [ratio, level, sec] of [[1, 0.024, 0.9], [2, 0.009, 0.5], [3, 0.004, 0.25]]) this.#osc(metal.tune(-5, 0) * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.004); g.exponentialRampToValueAtTime(0.0001, end); });
    else if (kind === 'gallop') this.#gallop(metal.tune(-5, 0), t, long);
    else if (kind === 'hum') this.#hum(metal.tune(-5, 0), t, long);
    else this.#tone(metal.tune(5, 1), t, long);
    this.onPlay?.({ kind, t, k });
  }
  /** Ушли сразу: недозвучавшее стихает. */
  hush() { this.out.gain.setTargetAtTime(0, this.sound.ctx.currentTime, 0.04); }
  wake() { const g = this.out.gain, t = this.sound.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(1, t, 0.01); }

  /** Шшх: поднимается к доле и обрывается на ней. */
  #hush(t) {
    const c = this.sound.ctx, n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), from = Math.max(c.currentTime, t - 0.17);
    b.type = 'bandpass'; b.Q.value = 1.1;
    b.frequency.setValueAtTime(2400, from); b.frequency.exponentialRampToValueAtTime(6200, t);
    g.gain.setValueAtTime(0, from); g.gain.linearRampToValueAtTime(0.042, t - 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    n.buffer = this.sound.white; n.connect(b).connect(g).connect(this.out);
    n.start(from, 1.3, t - from + 0.06);
  }
  /** Тонкий металл: доли не целые, как у полосы под пальцем. */
  #ring(f, t, level, time) {
    for (const [ratio, power, part] of [[1, 1, 1], [2.83, 0.4, 0.5], [5.13, 0.18, 0.25]]) this.#osc(Math.min(f * ratio, 12000), t, time * part, (g, end) => {
      g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * power, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end);
    });
  }
  /** Сухое дерево: короткий низкий стук. */
  #wood(f, t, level) {
    this.#osc(f, t, 0.09, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.04, 700, 1.4, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * 1.6, t + 0.001); g.exponentialRampToValueAtTime(0.0001, t + 0.035); });
  }
  /** Металл тянется, искры шестнадцатыми еле щёлкают. */
  #grind(f, t, long) {
    for (const [ratio, level] of [[1, 0.007], [1.007, 0.006], [2.83, 0.003]]) this.#osc(Math.min(f * ratio, 12000), t, long + 0.12, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.06); g.setValueAtTime(level, t + long); g.exponentialRampToValueAtTime(0.0001, end); });
    const n = Math.round(long / 0.139);
    this.#noise(t, long + 0.05, 7200, 1.5, (g) => { for (let i = 0; i < n; i++) { const at = t + (i * long) / n; g.setValueAtTime(0.012, at); g.exponentialRampToValueAtTime(0.0015, at + 0.03); } g.linearRampToValueAtTime(0, t + long); });
  }
  /** Самолёт: ровная низкая квинта, проходит слева направо. */
  #hum(f, t, long) {
    const pan = this.sound.ctx.createStereoPanner();
    pan.pan.setValueAtTime(-0.8, t); pan.pan.linearRampToValueAtTime(0.8, t + long); pan.connect(this.out);
    for (const [ratio, level] of [[1, 0.012], [1.5, 0.009]]) this.#osc(f * ratio, t, long, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + long * 0.4); g.setValueAtTime(level, t + long * 0.6); g.linearRampToValueAtTime(0, end); }, pan);
  }
  /** Галоп: две шестнадцатых и восьмая. Приближается и удаляется. */
  #gallop(f, t, long) {
    const six = 60 / 108 / 4, hits = [];
    for (let i = 0; i * six < long; i++) if (i % 4 < 3) hits.push([t + i * six, Math.sin(Math.PI * Math.min(1, (i * six + six) / (long + six))) * (i % 4 === 2 ? 1 : 0.65)]);
    const beat = (g, level, end) => { g.setValueAtTime(0, t); for (const [at, v] of hits) { g.setValueAtTime(0.0001, at); g.linearRampToValueAtTime(level * v + 0.0001, at + 0.002); g.exponentialRampToValueAtTime(0.0001, at + 0.06); } g.linearRampToValueAtTime(0, end); };
    this.#osc(f, t, long + 0.1, (g, end) => beat(g, 0.024, end));
    this.#noise(t, long + 0.1, 900, 1.3, (g) => beat(g, 0.045, t + long + 0.1));
  }
  /** Бег: тихие шестнадцатые, дальше и дальше. */
  #run(t, long) {
    const n = Math.round(long / 0.139);
    this.#noise(t, long + 0.05, 1500, 1.2, (g) => { g.setValueAtTime(0, t); for (let i = 0; i < n; i++) { const at = t + (i * long) / n, v = 0.04 * (1 - (0.7 * i) / n); g.setValueAtTime(v, at); g.exponentialRampToValueAtTime(0.0008, at + 0.04); } });
  }
  #noise(t, long, freq, q, shape) {
    const c = this.sound.ctx, n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
    b.type = 'bandpass'; b.Q.value = q; b.frequency.value = freq; g.gain.value = 0; shape(g.gain);
    n.buffer = this.sound.white; n.connect(b).connect(g).connect(this.out); n.start(t, 2.1, long);
  }
  #tone(f, t, long) {
    this.#osc(f, t, long + 0.4, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.022, t + long * 0.8); g.setValueAtTime(0.022, t + long); g.exponentialRampToValueAtTime(0.0001, end); });
  }
  #osc(f, t, long, shape, out = this.out) {
    const c = this.sound.ctx, o = c.createOscillator(), g = c.createGain(), end = t + long;
    o.frequency.value = f; shape(g.gain, end);
    o.connect(g).connect(out); o.start(t); o.stop(end + 0.01);
  }
}
