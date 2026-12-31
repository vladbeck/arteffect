// Динамик телефона почти не играет ниже 450 Гц, поэтому у низких звуков есть призвуки выше.
// Звуки спиритов: тише касания, в ряду текущей музыки, не больше трёх сразу. Заводятся заранее, поэтому попадают точно в долю.
const MOST = 3, mix = (a, b, t) => a + (b - a) * t;
/** Нижняя ступень металла у каждой формы, как в metal.js. */
const BASE = { tri: 10, rect: -5, strip: 5, line: 5, circle: -2, half: -2 };
/** Тихая подкладка уступает последнее место ударам в долю. */
const UNDER = new Set(['hush', 'tone', 'grind', 'swell', 'hum', 'run', 'motor', 'patter', 'stroll', 'soar', 'flake']);
/** Поезд, всадники, ствол архитектона и восход звучат целиком: в счёт трёх голосов не идут и никому не уступают. */
const GRAND = new Set(['rail', 'clank', 'express', 'gallop', 'trunk', 'dawn', 'sunrise']);

export class Voice {
  onPlay = null;
  #busy = [];

  constructor(sound) {
    this.sound = sound;
    this.out = sound.ctx.createGain();
    this.out.connect(sound.touch);
  }

  /**
   * kind: hush шорох перед долей, blade металл косы, tone полёт квадрата, touch его посадка, wood стук дерева, axe удар топора, split последний удар: треск и две половинки,
   * grind лезвие на колесе, note своя нота пластины { form, k }, swell корень набухает,
   * hum самолёт, слева направо, lift спортсмен поднял руки, chord их аккорд, k человек, run бег, gallop галоп, string прыжок на мосту,
   * patter шаг малыша, stroll шаг папы, both шаг вдвоём, swing качели, k 1 другой конец, выше, slam папа сел, bell колокольчик коровы, bow она упёрлась, низко и тягуче, k 1 пошла, выше и короче, sickle срез серпом, stook вязанка встала, thud глухой стук, sheaf вязанка ушла { form, k }, motor трактор на каждой восьмой, k 1 стоит, turn его разворот, seed сеялка положила бугорок, sprout он подпрыгнул в волне, grain комбайн его собрал, rail колёса поезда по стыку, clank молот по рельсу, express аккорд поезда, такт { bar: который, from, to: откуда и куда едет, last: уходит за край }, soar тон змея по ступеням, snap лопнула нитка, away тон уходит вверх, flake снежинка легла, shovel лопата, flop прыжок в сугроб. long: секунды.
   */
  play(kind, t, k = 0, long = 0) {
    this.#busy = this.#busy.filter((v) => v.to > t);
    const { metal } = this.sound;
    if (!metal.tune || (!GRAND.has(kind) && this.#busy.length >= MOST - (UNDER.has(kind) ? 1 : 0))) return;
    const note = { hush: 0.2, blade: 0.5, touch: 0.35, wood: 0.12, axe: 0.18, split: 0.5, note: 1, lift: 0.4, chord: 1.2, string: 0.9, motor: 0.08, turn: 0.4, patter: 0.08, stroll: 0.12, both: 0.12, swing: 0.3, slam: 0.35, bell: 0.2, sickle: 0.3, stook: 0.25, thud: 0.12, sheaf: 0.24, stone: 0.12, span: 0.16, join: 0.2, drop: 0.12, purl: 0.6, shove: 0.25, crash: 0.5, pebble: 0.1, facade: 0.13, seed: 0.12, sprout: 0.12, grain: 0.22, snap: 0.1, flake: 0.3, shovel: 0.24, flop: 0.3 }[kind] ?? long;
    if (!GRAND.has(kind)) this.#busy.push({ to: t + note });
    if (kind === 'hush') this.#hush(t);
    else if (kind === 'blade') this.#ring(metal.tune(5, k), t, 0.022, 0.42);
    else if (kind === 'touch') this.#ring(metal.tune(10, 1), t, 0.021, 0.3);
    else if (kind === 'wood') this.#wood(metal.tune(-5, 0), t, 0.03);
    else if (kind === 'axe') this.#chop(metal.tune(10, k), t, 0.94);
    else if (kind === 'split') this.#crack(metal.tune(10, 0), t);
    else if (kind === 'grind') this.#grind(metal.tune(10, k), t, long);
    else if (kind === 'note') { const f = metal.tune(BASE[k.form], k.k); this.#ring(f, t, 0.012, 0.95); this.#ring(f * (f < 220 ? 4 : 2), t, 0.0155, 0.6); }
    else if (kind === 'swell') for (const [up, level] of [[0.5, 0.01], [1, 0.008], [4, 0.014], [6, 0.007]]) this.#osc(metal.tune(-5, 0) * up, t, long + 0.25, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + long); g.exponentialRampToValueAtTime(0.0001, end); });
    else if (kind === 'lift') this.#ring(metal.tune(5, k) * 2, t, 0.024, 0.5);
    else if (kind === 'chord') for (let i = 0; i < k; i++) this.#ring(metal.tune(5, i) * 2, t, 0.028 / k, 1.2);
    else if (kind === 'run') this.#run(t, long);
    else if (kind === 'string') for (const [ratio, level, sec] of [[1, 0.018, 0.9], [4, 0.014, 0.6], [6, 0.007, 0.35]]) this.#osc(metal.tune(-5, 0) * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.004); g.exponentialRampToValueAtTime(0.0001, end); });
    else if (kind === 'gallop') this.#gallop(metal.tune(-5, 0), t, long);
    else if (kind === 'motor') this.#wood(metal.tune(-5, 0), t, k ? 0.016 : 0.024);
    else if (kind === 'turn') this.#ring(metal.tune(5, k), t, 0.018, 0.4);
    else if (kind === 'sickle') this.#sickle(metal.tune(10, k + 2), t);
    else if (kind === 'stook') this.#stook(metal.tune(5, k + 1), t);
    else if (kind === 'thud') { this.#pluck(metal.tune(-5, 0), t, 0.028); this.#pluck(metal.tune(-5, 0) * 4, t, 0.017); }
    else if (kind === 'sheaf') { const f = metal.tune(BASE[k.form], k.k); this.#ring(f, t, 0.013, 0.9); this.#ring(f * (f < 220 ? 4 : 2), t, 0.017, 0.8); }
    else if (kind === 'patter') this.#trip(metal.tune(10, k), t);
    else if (kind === 'stroll') this.#step(metal.tune(-5, 0), t);
    else if (kind === 'both') { this.#step(metal.tune(-5, 0), t, 0.62); this.#trip(metal.tune(10, k), t); }
    else if (kind === 'swing') this.#ring(metal.tune(5, k ? 3 : 0) * 2, t, 0.02, 0.5);
    else if (kind === 'slam') { for (const n of [0, 3]) this.#ring(metal.tune(5, n) * 2, t, 0.009, 0.6); this.#step(metal.tune(-5, 0), t, 0.6); }
    else if (kind === 'bell') this.#ring(metal.tune(10, k + 1), t, 0.022, 0.35);
    else if (kind === 'bow') this.#bow(metal.tune(-5, k ? 2 : 0) * 2, t, long);
    else if (kind === 'soar') this.#soar(metal.tune(5, k) * 2, t, long);
    else if (kind === 'snap') { this.#pluck(metal.tune(10, 4) * 2, t, 0.019); this.#noise(t, 0.04, 4200, 1.2, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.058, t + 0.001); g.exponentialRampToValueAtTime(0.0001, t + 0.03); }); }
    else if (kind === 'away') this.#soar(metal.tune(5, k) * 2, t, long, 2.6);
    else if (kind === 'flake') this.#ring(metal.tune(10, k) * 2, t, 0.013, 0.3);
    else if (kind === 'shovel') this.#noise(t, 0.24, k ? 2500 : 2100, 0.9, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.055, t + 0.05); g.exponentialRampToValueAtTime(0.0001, t + 0.23); });
    else if (kind === 'flop') { for (const [ratio, level, sec] of [[1, 0.02, 0.3], [2, 0.015, 0.22], [4, 0.0095, 0.12]]) this.#osc(metal.tune(-5, 0) * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.006); g.exponentialRampToValueAtTime(0.0001, end); }); this.#noise(t, 0.2, 700, 0.8, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.05, t + 0.006); g.exponentialRampToValueAtTime(0.0001, t + 0.18); }); }
    else if (kind === 'stone') this.#stone(metal.tune(-5, k) * 2, t);
    else if (kind === 'span') this.#span(metal.tune(-5, k) * 2, metal.tune(-5, k + 2) * 2, t);
    else if (kind === 'join') this.#join([0, 1, 3].map((n) => metal.tune(-5, k + n) * 2), t);
    else if (kind === 'drop') this.#drop(metal.tune(5, k), t);
    else if (kind === 'purl') this.#purl(t, 0.62);
    else if (kind === 'shove') this.#shove(metal.tune(-5, k) * 2, t);
    else if (kind === 'poise') this.#poise(metal.tune(10, 4) * 2, t, long);
    else if (kind === 'crash') this.#crash(metal.tune(-5, 0), t);
    else if (kind === 'dawn') this.#dawn(metal.tune(5, k) * 2, t, long);
    else if (kind === 'sunrise') for (const n of [0, 2, 4, 7]) for (const [ratio, level, sec] of [[1, 0.0066, 2.2], [2, 0.0047, 1.5], [4, 0.0018, 0.8]]) this.#hit(metal.tune(5, n) * 2 * ratio, t, sec, level);
    else if (kind === 'pebble') this.#stone(metal.tune(-5, k) * 2, t, 0.6);
    else if (kind === 'facade') this.#facade(metal.tune(-5, k) * 2, t);
    else if (kind === 'trunk') this.#trunk((n) => metal.tune(-5, n), t);
    else if (kind === 'seed') this.#pluck(metal.tune(5, k), t, 0.03);
    else if (kind === 'sprout') this.#pluck(metal.tune(5, k), t, 0.02);
    else if (kind === 'grain') this.#ring(metal.tune(5, k) * 2, t, 0.024, 0.5);
    else if (kind === 'rail') this.#rail(metal.tune(5, 0), t);
    else if (kind === 'clank') this.#clank(metal.tune(5, 0), t);
    else if (kind === 'express') this.#express((n) => metal.tune(5, n), t, long, k);
    else if (kind === 'hum') this.#hum(metal.tune(-5, 0), t, long);
    else this.#tone(metal.tune(5, 1), t, long);
    this.onPlay?.({ kind, t, k });
  }
  /** Ушли сразу: недозвучавшее стихает. */
  hush() { this.out.gain.setTargetAtTime(0, this.sound.time, 0.04); }
  wake() { const g = this.out.gain, t = this.sound.time; g.cancelScheduledValues(t); g.setTargetAtTime(1, t, 0.01); }

  /** Шшх: поднимается к доле и обрывается на ней. */
  #hush(t) {
    const c = this.sound.ctx, n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), from = Math.max(c.currentTime, t - 0.17);
    b.type = 'bandpass'; b.Q.value = 1.1;
    b.frequency.setValueAtTime(2400, from); b.frequency.exponentialRampToValueAtTime(6200, t);
    g.gain.setValueAtTime(0, from); g.gain.linearRampToValueAtTime(0.042, t - 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    n.buffer = this.sound.white; n.connect(b).connect(g).connect(this.out);
    n.start(from, 1.3, t - from + 0.06);
  }
  /** Змей в небе: чистый тон без атаки. up: во сколько раз уходит вверх и гаснет. */
  #soar(f, t, long, up = 1) {
    const c = this.sound.ctx, end = t + long + (up > 1 ? 0 : 0.12);
    for (const [ratio, level] of [[1, 0.024], [2, 0.0075]]) {
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.setValueAtTime(f * ratio, t); if (up > 1) o.frequency.exponentialRampToValueAtTime(f * ratio * up, end);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + 0.09); if (up === 1) g.gain.setValueAtTime(level, t + long * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, end);
      o.connect(g).connect(this.out); o.start(t); o.stop(end + 0.01);
    }
  }
  /** Тонкий металл: доли не целые, как у полосы под пальцем. */
  #ring(f, t, level, time) {
    for (const [ratio, power, part] of [[1, 1, 1], [2.83, 0.4, 0.5], [5.13, 0.18, 0.25]]) this.#osc(Math.min(f * ratio, 12000), t, time * part, (g, end) => {
      g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * power, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end);
    });
  }
  /** Сухое дерево: короткий низкий стук. */
  #wood(f, t, level) {
    this.#osc(f, t, 0.09, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * 0.6, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end); });
    // Сам стук: его слышно и на динамике телефона. Длиннее, а не громче.
    for (const [ratio, k] of [[4, 0.55], [6, 0.3]]) this.#osc(f * ratio, t, 0.14, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * k, t + 0.003); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.09, 1700, 1.1, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * 1.7, t + 0.003); g.exponentialRampToValueAtTime(0.0001, t + 0.085); });
  }
  /** Мягкий шаг взрослого: низ, середина и шорох подошвы. Шорох лежит выше музыки, по нему шаг и слышно с телефона. */
  #step(f, t, force = 1) {
    for (const [ratio, level, sec] of [[1, 0.006, 0.16], [4, 0.007, 0.17]]) this.#osc(f * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * force, t + 0.008); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.09, 3200, 1.4, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.075 * force, t + 0.012); g.exponentialRampToValueAtTime(0.0001, t + 0.085); });
  }
  /** Лёгкий шаг малыша: высокая нота и сухой щелчок ещё выше, над шорохом папиной подошвы. Когда он замер, слышно, что щелчки пропали. */
  #trip(f, t) {
    this.#pluck(f, t, 0.014);
    this.#noise(t, 0.04, 6000, 1.4, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.05, t + 0.002); g.exponentialRampToValueAtTime(0.0001, t + 0.035); });
  }
  /** Глухой щипок: нота короткая, без звона. */
  #pluck(f, t, level) {
    for (const [ratio, k, sec] of [[1, 1, 0.24], [2, 0.45, 0.14], [3, 0.16, 0.07]]) this.#osc(f * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * k, t + 0.004); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.03, 1500, 1.2, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level * 0.8, t + 0.002); g.exponentialRampToValueAtTime(0.0001, t + 0.025); });
  }
  /**
   * Корова смычком, «му-у»: рот открывается и закрывается, это полоса частот едет вверх и обратно.
   * Набирает силу после доли, а не на ней: там её накрыла бы музыка. Главное лежит выше 450 Гц, его слышно с телефона.
   */
  #bow(f, t, long) {
    const c = this.sound.ctx, end = t + long + 0.12, open = t + long * 0.45, g = c.createGain(), sway = c.createOscillator(), deep = c.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.6, t + 0.07); g.gain.linearRampToValueAtTime(1, open); g.gain.setValueAtTime(1, t + long * 0.75); g.gain.exponentialRampToValueAtTime(0.001, end);
    g.connect(this.out);
    sway.frequency.value = 5.5; deep.gain.setValueAtTime(0, t); deep.gain.linearRampToValueAtTime(14, open); sway.connect(deep); sway.start(t); sway.stop(end);
    const o = c.createOscillator();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.84, t); o.frequency.exponentialRampToValueAtTime(f, open); o.frequency.setValueAtTime(f, t + long * 0.7); o.frequency.exponentialRampToValueAtTime(f * 0.8, end); deep.connect(o.detune);
    for (const [shut, wide, q, level] of [[480, 1000, 2, 0.043], [1300, 2000, 2, 0.048]]) {
      const mouth = c.createBiquadFilter(), v = c.createGain();
      mouth.type = 'bandpass'; mouth.Q.value = q; v.gain.value = level;
      mouth.frequency.setValueAtTime(shut, t); mouth.frequency.exponentialRampToValueAtTime(wide, open); mouth.frequency.setValueAtTime(wide, t + long * 0.7); mouth.frequency.exponentialRampToValueAtTime(shut, end);
      o.connect(mouth).connect(v).connect(g);
    }
    o.start(t); o.stop(end + 0.01);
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
    for (const [ratio, level] of [[1, 0.01], [1.5, 0.007], [4, 0.006], [6, 0.004]]) this.#osc(f * ratio, t, long, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + long * 0.4); g.setValueAtTime(level, t + long * 0.6); g.linearRampToValueAtTime(0, end); }, pan);
  }
  /** Колёса по стыку, «та-дам»: два металлических удара шестнадцатыми, за ними два тихих шороха. Доля за долей выходит мотор без остановки. */
  #rail(f, t) {
    const six = 60 / 108 / 4;
    for (const [at, k] of [[t, 0.7], [t + six, 1]]) {
      for (const [ratio, level, sec] of [[1, 0.022, 0.09], [2.76, 0.014, 0.07], [5.4, 0.009, 0.05]]) this.#hit(f * ratio, at, sec, level * k);
      this.#tick(at, 0.05, 3600, 1.6, 0.095 * k);
    }
    for (const at of [t + 2 * six, t + 3 * six]) this.#tick(at, 0.03, 7800, 2, 0.045);
  }
  /** Молот по рельсу: доли не целые, звенит дольше колёс. */
  #clank(f, t) {
    for (const [ratio, level, sec] of [[1.5, 0.016, 0.35], [2.2, 0.0134, 0.5], [3.17, 0.0107, 0.4], [4.41, 0.008, 0.3], [6.3, 0.0054, 0.2]]) this.#hit(f * ratio, t, sec, level);
    this.#tick(t, 0.06, 5200, 1, 0.06);
  }
  #hit(f, t, sec, level) { this.#osc(Math.min(f, 12000), t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end); }); }
  #tick(t, sec, freq, q, level) { this.#noise(t, sec + 0.02, freq, q, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.002); g.exponentialRampToValueAtTime(0.0001, t + sec); }); }
  /** Холодный струнный синтезатор: каждый такт новый аккорд, едет вместе с поездом. Уходит за край: сползает вниз, глохнет и гаснет. */
  #express(note, t, long, { bar = 0, from = 0, to = 0, last = false }) {
    const c = this.sound.ctx, end = t + long, low = c.createBiquadFilter(), force = 0.0105;
    low.type = 'lowpass'; low.Q.value = 0.9; low.frequency.setValueAtTime(1100, t); low.frequency.linearRampToValueAtTime(3000, t + long / 2); low.frequency.exponentialRampToValueAtTime(last ? 240 : 1500, end);
    for (const side of [-0.2, 0.2]) { const p = c.createStereoPanner(); p.pan.setValueAtTime(from + side, t); p.pan.linearRampToValueAtTime(to + side, end); low.connect(p).connect(this.out); }
    for (const n of last ? [0, 3, 4] : [[0, 2, 4], [1, 3, 5], [2, 4, 5]][bar % 3]) for (const bend of [-9, 0, 9]) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sawtooth'; o.frequency.value = note(n); o.detune.setValueAtTime(bend, t);
      if (last) { o.detune.setValueAtTime(bend, t + long * 0.56); o.detune.linearRampToValueAtTime(bend - 90, end); }
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(force, t + Math.min(0.12, long / 4)); g.gain.setValueAtTime(force, end - long * (last ? 0.38 : 0.02)); g.gain.linearRampToValueAtTime(0, end + 0.12);
      o.connect(g).connect(low); o.start(t); o.stop(end + 0.14);
    }
  }
  /** Галоп: две шестнадцатых и восьмая. Приближается и удаляется. */
  #gallop(f, t, long) {
    const six = 60 / 108 / 4, hits = [];
    // Приближаются и удаляются, но слышны с первого шага.
    for (let i = 0; i * six < long; i++) if (i % 4 < 3) hits.push([t + i * six, (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, (i * six + six) / (long + six)))) * (i % 4 === 2 ? 1 : 0.7), i % 4]);
    const beat = (list, level, fall) => (g) => { g.setValueAtTime(0, t); for (const [at, v] of list) { g.setValueAtTime(0.0001, at); g.linearRampToValueAtTime(level * v + 0.0001, at + 0.002); g.exponentialRampToValueAtTime(0.0001, at + fall); } g.linearRampToValueAtTime(0, t + long + 0.1); };
    // Копыто: пустой деревянный «цок», третий удар ниже и сильнее.
    const third = hits.filter((h) => h[2] === 2), light = hits.filter((h) => h[2] < 2);
    this.#osc(f * 4, t, long + 0.1, beat(hits, 0.0095, 0.06));
    this.#osc(1960, t, long + 0.1, beat(light, 0.0095, 0.055)); this.#osc(1480, t, long + 0.1, beat(third, 0.0105, 0.075));
    this.#noise(t, long + 0.1, 3600, 1.1, beat(hits, 0.047, 0.085));
    // Сбруя звенит на каждый скачок. Выше 5 кГц музыки почти нет, поэтому её и слышно.
    for (const [hz, level] of [[5230, 0.0085], [6890, 0.0065], [8370, 0.005]]) this.#osc(hz, t, long + 0.1, beat(third, level, 0.27));
  }
  /** Серп: зубчатое «ззык» перед долей, на доле срез звенит. Выше и короче косы. */
  #sickle(f, t) {
    const from = Math.max(this.sound.ctx.currentTime, t - 0.12), teeth = 7, gap = (t - from) / teeth;
    this.#noise(from, t - from + 0.16, 6200, 0.9, (g) => {
      g.setValueAtTime(0, from);
      for (let i = 0; i < teeth; i++) { const at = from + i * gap, v = 0.012 + (0.02 * i) / teeth; g.linearRampToValueAtTime(v, at + gap * 0.35); g.linearRampToValueAtTime(v * 0.25, at + gap * 0.95); }
      g.linearRampToValueAtTime(0.034, t + 0.003); g.exponentialRampToValueAtTime(0.0001, t + 0.13);
    });
    this.#ring(f, t, 0.0125, 0.3);
    for (const [hz, level] of [[4.1, 0.005], [5.6, 0.0037]]) this.#osc(Math.min(f * hz, 11000), t, 0.32, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.002); g.exponentialRampToValueAtTime(0.0001, end); });
  }
  /** Топор вошёл в полено: сухой деревянный «тюк», высокий и короткий. Замах молчит, металла нет: так его не спутать с косой. */
  #chop(f, t, force = 1) {
    // Держится выше 2 кГц: ниже музыка его закрывает.
    for (const [ratio, level, sec] of [[1, 0.012, 0.17], [1.62, 0.0105, 0.15], [2.47, 0.0085, 0.12]]) this.#hit(f * 2 * ratio, t, sec, level * force);
    // Лезвие вошло и встало: два щелчка почти слитно, глухая полоса без шипения.
    this.#tick(t, 0.07, 3300, 2.6, 0.07 * force); this.#tick(t + 0.017, 0.12, 5000, 2.4, 0.082 * force);
  }
  /** Полено раскололось: сухой треск, потом половинки по очереди стукают о ребро, когда на него легли. */
  #crack(f, t) {
    const six = 60 / 108 / 4;
    this.#chop(f * 1.12, t, 0.42);
    // Волокна рвутся неровно, каждое короче и тише.
    for (const [at, level, hz] of [[0.014, 0.075, 3400], [0.031, 0.085, 4300], [0.055, 0.06, 3000], [0.072, 0.065, 5000], [0.104, 0.045, 3700], [0.128, 0.03, 4600]]) this.#tick(t + at, 0.022, hz, 1.2, level * 0.85);
    this.#chop(f * 0.84, t + 2 * six, 0.62); this.#chop(f * 0.71, t + 3 * six, 0.5);
  }
  /** Брус встал: короткий сухой камень со своей нотой. Слышен призвуками выше 2 кГц, ниже его закрывает музыка. */
  #stone(f, t, force = 1) {
    for (const [ratio, level, sec] of [[1, 0.0085, 0.13], [4, 0.0125, 0.15], [6.1, 0.0065, 0.1]]) this.#hit(f * ratio, t, sec, level * force);
    this.#tick(t, 0.05, 3700, 2.2, 0.055 * force); this.#tick(t + 0.012, 0.11, 5600, 2.2, 0.066 * force);
  }
  /** Мост лёг между корпусами: один конец, за ним другой, и балка звенит. */
  #span(f, high, t) {
    this.#stone(f, t, 0.75); this.#stone(high, t + 0.07, 0.75);
    for (const [ratio, level] of [[4, 0.007], [6.3, 0.004]]) this.#hit(high * ratio, t + 0.07, 0.5, level);
  }
  /** Арка сомкнулась: две половины с двух сторон, и замок запел. */
  #join([low, mid, high], t) {
    this.#stone(low, t, 0.6); this.#stone(mid, t + 0.05, 0.6);
    for (const [ratio, level, sec] of [[2, 0.0085, 0.45], [4, 0.009, 0.4], [6.02, 0.004, 0.25]]) this.#hit(high * ratio, t + 0.1, sec, level);
  }
  /** Капля о стекло: высокая, чистая, короткая. */
  #drop(f, t) {
    for (const [ratio, level, sec] of [[2, 0.0105, 0.3], [4.02, 0.0095, 0.24], [6.9, 0.004, 0.1]]) this.#hit(f * ratio, t, sec, level);
  }
  /** Журчание: тихая неровная струя, четыре шестнадцатых. */
  #purl(t, long) {
    const n = 11;
    this.#noise(t, long + 0.05, 5200, 1.6, (g) => { g.setValueAtTime(0.0001, t); for (let i = 1; i <= n; i++) g.linearRampToValueAtTime(i === n ? 0.0001 : 0.014 + 0.013 * ((i * 7) % 5) / 4, t + (i * long) / n); });
  }
  /** Толкнули тяжёлый круг: мягкий низкий удар. На телефоне его слышно призвуками. */
  #shove(f, t) {
    for (const [ratio, level, sec] of [[1, 0.017, 0.3], [2, 0.014, 0.26], [4, 0.0095, 0.18]]) this.#osc(f * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.012); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.16, 1500, 0.8, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.034, t + 0.02); g.exponentialRampToValueAtTime(0.0001, t + 0.15); });
  }
  /** Круг замер на углу: тихая высокая нота дрожит всё чаще и обрывается. */
  #poise(f, t, long) {
    this.#osc(f, t, long, (g, end) => {
      g.setValueAtTime(0, t);
      for (let at = t + 0.09, up = true; at < end - 0.03; at += mix(0.11, 0.045, (at - t) / long), up = !up) g.linearRampToValueAtTime(up ? 0.0145 : 0.004, at);
      g.linearRampToValueAtTime(0, end);
    });
  }
  /** Упал далеко внизу: глухо, без звона. */
  #crash(f, t) {
    for (const [ratio, level, sec] of [[1, 0.0155, 0.5], [2, 0.0117, 0.4], [4.1, 0.0098, 0.26]]) this.#osc(f * ratio, t, sec, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + 0.008); g.exponentialRampToValueAtTime(0.0001, end); });
    this.#noise(t, 0.4, 620, 0.7, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.047, t + 0.01); g.exponentialRampToValueAtTime(0.0001, t + 0.38); });
  }
  /** Восход: чистый тон из тишины, без удара. Полный к первой доле, там его подхватит аккорд. */
  #dawn(f, t, long) {
    for (const [ratio, level] of [[1, 0.0085], [2, 0.005]]) this.#osc(f * ratio, t, long + 0.5, (g, end) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(level, t + long); g.exponentialRampToValueAtTime(0.0001, end); });
  }
  /** Свет коснулся бруса: та же нота чище и дольше, камень запел. */
  #facade(f, t) {
    for (const [ratio, level, sec] of [[1, 0.0105, 0.42], [2, 0.0085, 0.4], [4, 0.0125, 0.42], [8, 0.0035, 0.25]]) this.#hit(f * ratio, t, sec, level);
    this.#tick(t, 0.05, 5600, 2, 0.045);
  }
  /** Ствол: после паузы низкий корень и аккорд сразу. */
  #trunk(note, t) {
    for (const [ratio, level, sec] of [[1, 0.0135, 1.1], [2, 0.007, 0.9]]) this.#hit(note(0) * ratio, t, sec, level);
    for (const [n, level] of [[2, 0.0066], [4, 0.0066], [6, 0.006], [8, 0.0052]]) for (const [ratio, part] of [[2, 1], [4.01, 0.45]]) this.#hit(note(n) * ratio, t, 1.5 * (part + 0.3), level * part);
    this.#tick(t, 0.09, 2600, 0.8, 0.038); this.#tick(t, 0.3, 5600, 0.9, 0.028);
  }
  /** Вязанка встала: солома шуршит, под ней короткая нота. Каждая ступенью выше. */
  #stook(f, t) {
    this.#noise(t, 0.26, 4300, 0.8, (g) => { g.setValueAtTime(0, t); g.linearRampToValueAtTime(0.04, t + 0.008); g.exponentialRampToValueAtTime(0.01, t + 0.07); g.linearRampToValueAtTime(0.03, t + 0.1); g.exponentialRampToValueAtTime(0.0001, t + 0.25); });
    this.#pluck(f * 2, t, 0.0112);
  }
  /** Бег: тихие шестнадцатые, дальше и дальше. */
  #run(t, long) {
    const n = Math.round(long / 0.139);
    this.#noise(t, long + 0.05, 2800, 1.2, (g) => { g.setValueAtTime(0, t); for (let i = 0; i < n; i++) { const at = t + (i * long) / n, v = 0.075 * (1 - (0.7 * i) / n); g.setValueAtTime(v, at); g.exponentialRampToValueAtTime(0.0008, at + 0.04); } });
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
