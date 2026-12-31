// Создание артов: смотрим, замер, картина, ладонь, пространство. Камера, датчики и звук уже включены вступлением.
import { grow, thickness } from '../world/monument';
import { SILENT } from '../music';
import { TEXT } from '../texts';
import { clamp, degToRad, forwardOf, pitchOf, radToDeg, yawOf } from '../util';
import { PAPER, mainColor } from './compose.js';
import { Motion, Watch, photoEye, sharedEye, sharpest, sheet, visible } from './eye.js';
import { Hang, lookAt } from './hang.js';
import { Paint } from './paint.js';
import { MAX, MIN, Picture } from './picture.js';
import { INK } from './space.js';
import { Save } from './save/save.js';
import { Sound } from './sound.js';
import { Spirits } from './spirits/spirits.js';
import { Haptics, Touch } from './touch.js';
import { View3d } from './view3d.js';

const BEAT = 60 / 108, STILL = 9, TREMBLE = 16, PALM = 1.5, CLEAR = 1, TILT = 12, TILT_BACK = 9, REST = 0.35, MENU = [12, 20], EDIT = [23, 31], CLOSE = [34, 42], READ = 1000, DOUBLE = 320, HOLD = 450, LENS = Math.tan(Math.PI / 6);
/** Зерно камеры: как в конце вступления. В пространстве сильнее, вместе с пластинами. */
const GRAIN = 0.035, SPACE_GRAIN = 0.075;
/** Воздух, в котором ничего не происходит. */
const CALM = { spot: [0, 0], haze: 0, reach: 1, rings: [] };
/** Окно в темноте: сторона в долях ширины экрана, за сколько секунд открывается. */
const GLASS = { side: 0.64, open: 1.4 };
/** Неподвижность раскрывает его толчками по долям. from: с какой секунды она считается. Без окна: PLAIN секунд. */
const FIRST = { pushes: 5, from: 1 }, AGAIN = { pushes: 3, from: 2 }, PLAIN = 1.5;
/** Первый раз надо осмотреться: секунды движения, сколько ждать без него и сколько стоит строка до следующего шага. */
const AROUND = { moved: 0.8, wait: 8, read: 2.4, aim: 1.4 };
/** Мир сначала проступает из темноты, потом о нём печатают и начинают замер. */
const DAWN = 1.2;
/** Голоса вступления молчат, его движок только щёлкает журналом. */
const QUIET = { pan: 0, facing: 0, hum: 0, lift: 0, noise: 0, under: 0, mass: -1, music: SILENT };
/** Тема страницы ещё доигрывает, пока гаснет. Секунды. */
const FADING = { ...QUIET, music: { ...SILENT, stage: 'page' } }, TAIL = 4;
const $ = (id) => document.getElementById(id);

export function createArt({ hud, sound: shell, eye: source, orientation, desktop: mac, debug, hints, spirits: guests, photo, pick }) {
  const stage = $('art'), view = $('sheet'), space = $('space'), out = $('art-debug'), ctx = view.getContext('2d');
  /** Нарисованный двор: взгляд поворачивает мышь. */
  const yard = mac && !photo;
  const view3d = new View3d(space);

  /** Сколько ещё доигрывает музыка вступления. */
  let tail = 0;
  let W = 1, H = 1, dpr = 1, running = false, clock = 0;
  let state = 'start'; // start, look, measure, picture, done, space
  let eye = photo ? photoEye(photo) : sharedEye(source), picture = null, frozen = null, hang = null, rest = 0, pulse = 0;
  const save = new Save($('save'), (flat) => ({ shot: { flat, picture, lens: lens(), place: flat ? null : sharpest(eye, W / H), guests: spirits?.on ? { only: guests, seen: spirits.seen } : null }, voices: picture.voices(), form: sound.form }));
  const gaze = { yaw: 0, pitch: 0 }; // куда смотрит мышь, когда вместо камеры фото
  /** Окно: есть ли оно, открылось ли, раскрылось ли, каким должно быть; сколько игрок водил телефоном; когда просили выбрать вид. */
  const glass = { on: false, open: 0, wide: 0, step: 0, moved: 0, asked: Infinity, first: false, through: false };
  let since = 0, still = 0, palm = 0, clear = CLEAR, beat = 0, tilting = 0, level = 0, keyLean = 0, keyPalm = false, spent = 0;
  const paint2d = new Paint(ctx), watch = new Watch(), haptics = new Haptics($('art-pads'), MAX), probe = sheet(48, 48, true);
  const motion = yard ? { ready: true, lean: 0, view: null, get speed() { return orientation.speed; }, update() {} } : new Motion();
  out.hidden = !debug;

  // ---------- Подсказки: каждая живёт, пока жест не сделан ----------

  const say = TEXT.art[mac ? 'desktop' : 'phone'];
  const HINTS = ['more', 'less', 'tap', 'move', 'double', 'turn', 'size', 'pull', 'fling', 'hold', 'palm'];
  const KEY = 'arteffect-hints';
  const learned = new Set();
  try { if (hints) localStorage.removeItem(KEY); JSON.parse(localStorage.getItem(KEY) ?? '[]').forEach((k) => learned.add(k)); } catch { /* память закрыта: подсказки начнутся заново */ }
  /** Жест засчитан, только если о нём сейчас просят: сделанный случайно не прячет свою подсказку. */
  function learn(k, asked = told === say[k]) {
    if (learned.has(k) || !asked) return;
    learned.add(k);
    hintAt = performance.now() + 700;
    keep();
  }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify([...learned])); } catch { /* не страшно */ } }
  let hintAt = 0;
  /** Наклон продолжается сам, пока телефон не вернули: его строку должны ещё успеть прочитать. */
  const learnTilt = (k) => learn(k, told === say[k] && performance.now() - toldAt > READ);
  /** О цвете просили, когда окно открылось. */
  let colorAsked = false;
  /** Прибавлять или убирать нечего: подсказка ждёт следующей картины и не держит остальные. */
  const possible = (k) => (k === 'more' ? picture.count < Math.min(MAX, picture.figures.length) : k === 'pull' ? picture.figures.some((f) => f.visible && f.sides) : k !== 'less' || picture.count > MIN);
  /** Просили подержать, а коснулись коротко. */
  let longer = false;
  let told = '', toldAt = 0;
  /** Запись в журнал визора. alone: без прежней строки. whole: сразу целиком. */
  function tell(text, alone = false, whole = false) {
    if (text === told) return;
    told = text; toldAt = performance.now();
    if (text) hud.log(text, 0, alone ? 1 : 2, whole); else hud.hush();
  }
  let failure = '', placing = false;
  /** О какой правке говорим в этом арте. Одна за арт, о другой в следующем: очередь помнится и после перезагрузки. */
  let lesson = { hang: null, k: null };
  function teach() {
    if (hang.lay || hang.fold || hang.seen < EDIT[0] || hang.seen >= EDIT[1] || save.open || save.busy || edit) return '';
    if (lesson.hang !== hang) {
      const pair = learned.has('shift next') ? ['shift', 'reshape'] : ['reshape', 'shift'], k = pair.find((v) => !learned.has(v)) ?? null;
      lesson = { hang, k };
      if (k) { if (k === 'reshape') learned.add('shift next'); else learned.delete('shift next'); keep(); }
    }
    return lesson.k && !learned.has(lesson.k) ? say[lesson.k] : '';
  }
  function hint() {
    if (state === 'look') return tell(since < 0 ? '' : failure || (eye.still ? '' : glass.through && glass.asked === Infinity ? say.through : say.look));
    if (state === 'done') return tell(say.done, true);
    if (state === 'space') {
      if (hang.stage === 'shut') return tell(say.back, true);
      if (hang.stage === 'hang' && !learned.has('menu') && !hang.fold && hang.hung >= MENU[0] && hang.hung < MENU[1]) return tell(say.menu, true);
      if (hang.stage === 'hang' && hang.seen < CLOSE[0]) return tell(teach(), true);
      if (hang.stage === 'hang') return tell(!learned.has('close') && !hang.fold && !hang.lay && hang.seen < CLOSE[1] ? say.close : '', true);
      if (hang.stage !== 'aim' || hang.time < 0.8) return tell('');
      if (hang.lost) return tell(say.lost, true);
      tell(say.place, true, placing);
      placing = true;
      return;
    }
    if (state !== 'picture' || !picture.settled || picture.gather > 0) return tell('');
    if (picture.figures.some((f) => f.window)) return tell(say.window);
    // Жест освоен: его строка ещё немного стоит и тускнеет, когда придёт следующая.
    if (performance.now() < hintAt) return;
    const next = HINTS.find((k) => !learned.has(k) && possible(k));
    tell(say[next === 'hold' && longer ? 'longer' : next] ?? '');
  }

  // ---------- Поле ----------

  function resize() {
    W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2.5);
    view.width = Math.round(W * dpr); view.height = Math.round(H * dpr);
  }
  // Поле меняется и без события окна: Safari прячет панель.
  new ResizeObserver(resize).observe(stage);

  /** Точек экрана в единице картины. Картины ещё нет: как у кадра во весь экран. */
  const unit = () => { const side = Math.sqrt(picture?.aspect ?? W / H); return Math.min(W / side, H * side); };
  const toField = (x, y) => { const r = stage.getBoundingClientRect(), u = unit(); return [(x - r.left - W / 2) / u, (y - r.top - H / 2) / u]; };

  // ---------- Замер ----------

  const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  let job = 0;
  const sound = new Sound(shell.ctx, true);
  sound.figures = () => picture?.voices() ?? [];
  /** Жители арта. ?spirits=0 выключает, имя или all зовут сразу. */
  const spirits = guests === '0' ? null : new Spirits(sound, guests);
  const ALONE = 'arteffect-alone';
  // Игрок их прятал: и на следующих артах их нет. Имя в адресе зовёт в любом случае.
  try { if (spirits && !guests && localStorage.getItem(ALONE)) spirits.on = false; } catch { /* память закрыта */ }
  save.music = { get on() { return !sound.muted; }, toggle() { sound.muted = !sound.muted; } };
  save.guests = spirits && { get on() { return spirits.on; }, toggle() { spirits.toggle(); try { if (spirits.on) localStorage.removeItem(ALONE); else localStorage.setItem(ALONE, '1'); } catch { /* не страшно */ } } };
  worker.onmessage = ({ data }) => {
    if (data.id !== job || state !== 'measure') return;
    spent = data.ms;
    if (data.error || data.shapes.length < 6) {
      if (data.error) console.error(data.error);
      failure = say.few;
      return look(true);
    }
    picture = new Picture(data);
    learn('look', true);
    state = 'picture'; since = 0; level = motion.lean; tilting = 0; palm = 0; hintAt = 0;
  };
  worker.onerror = (e) => { console.error(e.message); failure = say.broken; look(true); };

  function measure() {
    const v = visible(eye, W / H), k = Math.min(1, 1300 / v.h);
    frozen = sheet(Math.round(v.w * k), Math.round(v.h * k), true);
    frozen.drawImage(eye.image, v.x, v.y, v.w, v.h, 0, 0, frozen.canvas.width, frozen.canvas.height);
    const image = frozen.getImageData(0, 0, frozen.canvas.width, frozen.canvas.height);
    state = 'measure';
    haptics.buzz(12);
    worker.postMessage({ id: ++job, image: { data: image.data, width: image.width, height: image.height } }, [image.data.buffer]);
  }

  function look(failed = false) {
    sound.stop();
    if (!failed) failure = '';
    // Окно учит и связывает с квадратом, следующим артам оно не нужно.
    if (!failed) glass.on = !learned.has('look');
    Object.assign(glass, { step: 0, moved: 0, asked: Infinity, first: !failed && !learned.has('look'), through: false });
    state = 'look'; since = still = 0; picture = frozen = hang = null; save.clear();
    // Неудача с фото: само оно не изменится, нужно другое.
    if (failed && eye.still) { state = 'start'; pick('Здесь мало форм. Выберите другое фото.'); }
  }

  // ---------- Жесты ----------

  const homes = new Map(), angles = new Map(), sizes = new Map(), SMALL = 48;
  /** Когда лёг второй палец. */
  let second = 0;
  const touch = new Touch(stage, {
    find: (x, y, min) => (state === 'picture' && picture.settled && !picture.gather ? picture.hit(...toField(x, y), min / unit()) : undefined),
    press(f) { f.kick(f.index % 2 ? -1 : 1); f.held = true; f.tx = f.x; f.ty = f.y; homes.set(f, [f.x, f.y]); haptics.buzz(10); sound.metal.strike(picture.voice(f)); sound.spot?.(f.index); },
    tap(f) { f.held = false; if (told === say.hold) longer = true; learn('tap'); },
    double(f) { f.held = false; f.next(); haptics.buzz(18); sound.metal.strike(picture.voice(f)); learn('double'); },
    move(f, dx, dy) { const [x, y] = homes.get(f), u = unit(); f.tx = x + dx / u; f.ty = y + dy / u; sound.metal.bow(picture.voice(f)); },
    twist(f, d) {
      if (!angles.has(f)) angles.set(f, f.ta);
      picture.twist(f, angles.get(f) + d);
      sound.metal.bow(picture.voice(f));
      if (Math.abs(d) > 8) learn('turn');
    },
    spread(f) { sizes.set(f, [f.w, f.h]); },
    scale(f, k) {
      picture.resize(f, sizes.get(f), k, null, SMALL / unit());
      sound.metal.bow(picture.voice(f));
      // Строка пришла посреди кручения: нужен новый жест, расстояние между пальцами гуляет само.
      if (Math.abs(Math.log(k)) > 0.18) learn('size', told === say.size && second > toldAt);
    },
    grip(f, x, y, min) {
      second = performance.now();
      const on = !!f.sides && picture.on(f, ...toField(x, y), min / unit());
      if (on) sizes.set(f, [f.w, f.h]);
      return on;
    },
    pull(f, was, now) {
      const u = unit(), r = degToRad(f.ta), c = Math.cos(r), s = Math.sin(r), from = sizes.get(f);
      // Насколько пальцы разошлись вдоль стороны. Дрожь до 8 точек не в счёт.
      const [dw, dh] = [[c, s], [-s, c]].map(([x, y]) => { const d = Math.abs(now[0] * x + now[1] * y) - Math.abs(was[0] * x + was[1] * y); return (Math.sign(d) * Math.max(0, Math.abs(d) - 8)) / u; });
      picture.pull(f, from, dw, dh, SMALL / u);
      if (Math.max(Math.abs(Math.log(f.w / from[0])), Math.abs(Math.log(f.h / from[1]))) > 0.1) learn('pull');
    },
    wheel(f, d, { shiftKey, altKey }) {
      if (shiftKey || altKey) {
        const axis = altKey && f.sides ? 'w' : null;
        picture.resize(f, [f.w, f.h], Math.exp(-clamp(d, -60, 60) * 0.004), axis, SMALL / unit(), true); f.settle();
        return learn(altKey ? 'pull' : 'size');
      }
      picture.twist(f, f.ta + Math.max(-60, Math.min(60, d)) * 0.12); learn('turn');
    },
    drop(f) { f.held = false; angles.delete(f); sizes.delete(f); sound.metal.release(f.index); f.settle(); picture.drop(f); learn('move'); },
    cancel(f) { f.held = false; angles.delete(f); sizes.delete(f); sound.metal.release(f.index); f.settle(); picture.drop(f); },
    fling(f, vx, vy) { f.held = false; sound.metal.fling(picture.voice(f), Math.sign(vx)); picture.throw(f, vx / unit(), vy / unit(), homes.get(f)); haptics.buzz(8); learn('fling'); },
    // Пока учат второму пальцу, удержание окна не открывает.
    mayHold: () => told !== say.turn && told !== say.size && told !== say.pull,
    hold(f) { colorAsked = told === say.hold || told === say.longer; f.window = true; sound.metal.bow(picture.voice(f)); haptics.buzz(25); },
    release(f, taken) {
      f.held = false; f.window = false; sound.metal.release(f.index);
      picture.drop(f);
      if (!taken) return;
      f.dye(sample(f)); f.kick(1); haptics.buzz(18); sound.metal.strike(picture.voice(f), 0.7); learn('hold', colorAsked);
    },
  });

  /** Главный цвет окна, ровно как в камере. */
  function sample(f) {
    const poly = f.outline(), u = unit(), xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys), k = 48 / Math.max(Math.max(...xs) - x, Math.max(...ys) - y);
    probe.save();
    probe.clearRect(0, 0, 48, 48);
    probe.beginPath();
    for (const [px, py] of poly) probe.lineTo((px - x) * k, (py - y) * k);
    probe.clip();
    const v = visible(eye, W / H), s = k / u;
    probe.drawImage(eye.image, v.x, v.y, v.w, v.h, (-W / 2 / u - x) * k, (-H / 2 / u - y) * k, W * s, H * s);
    probe.restore();
    return mainColor(probe.getImageData(0, 0, 48, 48).data, 48) ?? f.color;
  }

  // ---------- Кадр ----------

  /** Под ладонью всё сходится тремя толчками: 0..1. */
  function pushes() {
    const pull = clamp((palm - 0.15) / (PALM - 0.15), 0, 1) * 3, k = pull % 1;
    return pull >= 3 ? 1 : (Math.floor(pull) + k * k * (3 - 2 * k)) / 3;
  }
  /** Низкий удар: собрано. */
  const thump = () => sound.metal.strike({ id: -1, form: 'circle', x: 0.5, y: 0 }, 1);
  /** Квадрат улетел: следующий арт. */
  function next() {
    if (!eye.still) return look();
    sound.stop(); state = 'start'; picture = hang = null; pick();
  }

  /** Окно раскрывается, пока игрок неподвижен. Раскрылось целиком: true. */
  function unveil(calm, dt) {
    if (eye.still) { glass.wide = 1; still = since > 0.8 ? still + dt : 0; return still >= 1.5; }
    const { pushes, from } = glass.first ? FIRST : AGAIN;
    if (since > -DAWN / 2) glass.open = Math.min(1, glass.open + dt / GLASS.open);
    if (!calm && since > 0) glass.moved += dt;
    // Мало форм: ждём, пока наведут на другое.
    if (failure && glass.moved > 0.5) { failure = ''; since = 0; }
    if (failure || since < 0) return false;
    const around = glass.moved > AROUND.moved && since > AROUND.read;
    if (glass.asked === Infinity && (!glass.first || around || since > AROUND.wait)) glass.asked = since;
    const ready = calm && since > Math.max(from, glass.asked + (glass.first ? AROUND.aim : 0));
    // Рука дрогнула: рост ждёт. Повели телефоном: окно сжимается.
    const tremble = !ready && still > 0 && motion.ready && motion.speed < TREMBLE;
    if (!tremble) still = ready ? Math.min(still + dt, pushes * BEAT) : Math.max(0, still - dt * 3);
    if (!glass.on) { glass.wide = 1; return still >= PLAIN; }
    const t = still / BEAT, step = Math.min(Math.floor(t), pushes - 1), k = t - step, now = still > 0 ? step + 1 : 0;
    if (ready && now > glass.step) { sound.metal.strike({ id: -1, form: 'circle', x: 0.5, y: 0 }, 0.12 + 0.07 * step); haptics.buzz(6); }
    glass.step = now;
    const to = (step + k * k * (3 - 2 * k)) / pushes;
    glass.wide += (to - glass.wide) * (1 - Math.exp(-dt / (to < glass.wide ? 0.3 : 0.05)));
    return to >= 1 && glass.wide > 0.985;
  }
  /** Половины сторон окна в долях высоты экрана. */
  function hole() {
    if (glass.wide >= 1) return [9, 9];
    const base = GLASS.side * Math.min(W, H * 0.8), k = glass.open, half = (base * (Math.max(W, H) / base) ** glass.wide * k * k * (3 - 2 * k)) / 2 / H;
    return [half, half];
  }

  function think(dt) {
    since += dt;
    clock += dt;
    tail -= dt;
    shell.update(tail > 0 ? FADING : QUIET, dt);
    if (yard) { orientation.update(dt); source.update(orientation.q, clock); }
    motion.update(dt);
    if (state === 'look' || state === 'picture' || state === 'space') watch.update(eye, dt);
    const shut = mac ? keyPalm : watch.closed;

    if (state === 'look') {
      // Без датчиков о неподвижности говорит сам кадр.
      const calm = eye.still || (motion.ready ? motion.speed < STILL : watch.change < 0.012);
      if (unveil(calm && !shut, dt)) measure();
    }

    if (state === 'picture') {
      picture.step(dt);
      if (!picture.settled) return;
      if (!sound.playing) sound.start();
      sing();
      touch.update();
      // Наклон: по одному элементу на долю.
      const lean = mac ? keyLean : motion.lean - level;
      const want = Math.abs(lean) > (tilting ? TILT_BACK : TILT) ? Math.sign(lean) : 0;
      if (touch.active || shut || want !== tilting) beat = 0;
      tilting = touch.active || shut ? 0 : want;
      if (tilting && (beat -= dt) <= 0) {
        beat = BEAT;
        const changed = tilting > 0 ? picture.add() : picture.remove();
        if (changed) {
          if (tilting > 0) sound.enter(changed.index);
          haptics.buzz(8); learnTilt(tilting > 0 ? 'more' : 'less');
        }
      }
      palm = shut && !touch.active ? palm + dt : 0;
      // Убрали раньше: расходятся обратно.
      picture.gather = palm > 0 ? Math.max(pushes(), picture.gather - dt * 2.5) : Math.max(0, picture.gather - dt * 2.5);
      if (palm >= PALM) {
        state = 'done'; tilting = rest = 0;
        sound.calm(true); learn('palm', true); haptics.buzz([20, 60, 20]);
        picture.gather = 1;
        thump();
      }
    } else if (state === 'done') {
      picture.step(dt);
      if (!mac) watch.update(eye, dt);
      // Ладонь убрали: квадрат остаётся в воздухе.
      rest = shut ? 0 : rest + dt;
      sound.heard(); pulse = beatNow();
      if (rest >= REST) leave();
    } else if (state === 'space') {
      for (const { id, vel } of sound.heard()) hang.sing(id, vel);
      hang.step(dt, beatNow(), facing());
      spirits?.step(dt, { hang, lens: lens(), busy: save.open || !!save.busy || !!edit, fps });
      if (hang.stage === 'hang') {
        // Та же ладонь, что собирала картину: арт складывается в чёрный квадрат.
        // На листе ладонь не считается: телефон могли положить на стол.
        // И после листа не сразу: подняли со стола, а объектив ещё под пальцем или видит тёмный стол.
        // Сначала камера должна секунду подряд быть открыта.
        if (hang.lay) clear = 0; else if (clear < CLEAR) clear = shut ? 0 : clear + dt;
        palm = shut && clear >= CLEAR && !finger && !edit ? palm + dt : 0;
        if (hang.shutter(pushes(), palm > 0, dt)) { rest = 0; save.clear(); learn('close', true); haptics.buzz([20, 60, 20]); thump(); }
      } else if (hang.stage === 'shut') {
        rest = shut ? 0 : rest + dt;
        if (rest >= REST) { hang.leave(); sound.leave(); }
      } else if (hang.stage === 'away' && hang.flown >= 1) return next();
      pace(dt);
      // Подержал: пластина снялась с места, её можно тянуть.
      if (finger?.id != null && !finger.moved && !finger.held && !edit && performance.now() - finger.at > HOLD && hang.stage === 'hang' && !hang.fold && hang.hung > 1.5) {
        finger.held = true; hang.body.sing(finger.id, 1); haptics.buzz(18);
      }
      mend(dt);
      if (finger?.id != null && !edit && hang.stage === 'hang') { const l = lens(), at = hang.find(finger.x, finger.y, l, finger.id); if (at) hang.body.hold(at.id, at.x, at.y); }
    }
  }

  // ---------- Пространство ----------

  /** Фокус и размеры в точках экрана. Длинная сторона кадра камеры: 60 градусов, как в игре. */
  function lens() {
    const v = visible(eye, W / H), tall = eye.still ? 1 : v.h / Math.max(eye.w, eye.h);
    return { f: H / 2 / (LENS * tall), W, H, u: unit() };
  }
  /** Поворот камеры. Без датчиков объект просто стоит перед экраном. */
  function facing() {
    if (yard) { const f = forwardOf(orientation.q); return lookAt(degToRad(yawOf(f)), degToRad(pitchOf(f))); }
    return motion.view ?? lookAt(gaze.yaw, gaze.pitch);
  }
  /** Мышь поворачивает взгляд: во дворе весь мир, у фото только объект. */
  function steer(dx, dy) {
    if (yard) return orientation.lookBy(-radToDeg(dx), radToDeg(dy));
    gaze.yaw = clamp(gaze.yaw - dx, -0.7, 0.7); gaze.pitch = clamp(gaze.pitch + dy, -0.45, 0.45);
  }

  /** Пульс музыки. У прежней его нет: дышим по доле. */
  const beatNow = () => sound.breath?.() ?? 0.5 - 0.5 * Math.cos((Math.PI * performance.now()) / 1000 / BEAT);

  function leave() {
    gaze.yaw = gaze.pitch = 0;
    const l = lens();
    hang = new Hang(picture.plates(), l, picture.side * l.u, facing());
    hang.onLand = (p, last) => { sound.metal.strike(picture.voice(picture.figures[p.id]), last ? 0.9 : 0.55); haptics.buzz(last ? 25 : 8); };
    finger = edit = lastTap = null; placing = false; palm = 0; clear = CLEAR;
    state = 'space';
  }
  /** Раскрытие по долям музыки: сначала не меньше полудоли тишины. */
  function release() {
    const now = sound.ctx.currentTime - (sound.ctx.outputLatency || 0), at = Math.ceil((now + BEAT / 2 - sound.timeOf(0)) / BEAT) * BEAT + sound.timeOf(0);
    hang.open(sound.playing ? at - now : BEAT, picture.count > 8 ? BEAT / 2 : BEAT);
    haptics.buzz(20);
  }

  // ---------- Правка висящего арта, проба ----------

  /** Что правят: { f, plate, move, grab: за какое место взяли, at: где палец, began, done }. */
  let edit = null, lastTap = null;
  function change(id, move) {
    if (edit || !hang.edit()) return false;
    const f = picture.figures[id];
    f.held = false; f.bump = f.vbump = f.turn = f.vturn = f.breath = 0; f.x = f.tx; f.y = f.ty; f.a = f.ta;
    edit = { f, plate: hang.body.plates.find((p) => p.id === id), move, grab: null, at: null, began: false, done: false };
    if (move) { const [x, y] = hang.point(id, finger.x0, finger.y0, lens()); edit.grab = [x - f.tx, y - f.ty]; }
    spirits?.scare(edit.plate);
    learn(move ? 'shift' : 'reshape', true);
    return true;
  }
  /** Каждый кадр. Сначала пластины расходятся по слоям и прячутся жители, потом меняется контур, потом всё садится. */
  function mend(dt) {
    if (!edit) return;
    const { f, plate, move } = edit, id = plate.id;
    if (hang.stage !== 'hang') { edit = null; hang.editing = false; return; }
    if (finger?.edits) edit.at = [finger.x, finger.y];
    if (!hang.loosened || (spirits && !spirits.clear(plate))) return;
    if (!edit.began) {
      edit.began = true;
      if (!move) { f.next(); hang.ring(...plate.c, 0.012); haptics.buzz(18); sound.metal.strike(picture.voice(f)); }
    }
    if (move) {
      const [x, y] = hang.point(id, ...edit.at, lens()), was = [f.tx, f.ty], k = 1 - Math.exp(-dt / 0.05);
      f.tx += (clamp(x - edit.grab[0], -picture.half[0], picture.half[0]) - f.tx) * k; f.ty += (clamp(y - edit.grab[1], -picture.half[1], picture.half[1]) - f.ty) * k;
      f.x = f.tx; f.y = f.ty;
      sound.metal.bow(picture.voice(f));
      // Палец подняли: доехала и встала.
      edit.done = !finger?.edits && Math.hypot(f.tx - was[0], f.ty - was[1]) < 0.0015;
    } else { f.step(dt); f.bump = f.turn = 0; edit.done = !f.morph; }
    hang.body.mould(edit.done ? picture.plates().find((p) => p.id === id) : { id, form: f.family, rgb: f.color, a: f.ta + f.grainwise, poly: f.outline() });
    spirits?.scare(plate, plate.poly);
    if (!edit.done) return;
    if (move) { sound.metal.release(id); sound.metal.strike(picture.voice(f), 0.8); hang.ring(...plate.c, 0.012); haptics.buzz(12); }
    hang.body.restack(); hang.editing = false; edit = null;
    save.edits++; spirits?.renew();
  }

  // Палец в пространстве: выбрать место, нажать пластину и держать, потянуть весь объект.
  let finger = null, lifted = 0;
  stage.addEventListener('pointerdown', (e) => {
    if (!(state === 'space' || (yard && state === 'look')) || finger) return;
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, hit = state === 'space' ? hang.find(x, y, lens()) : null;
    finger = { pointer: e.pointerId, x, y, x0: x, y0: y, id: hit?.id ?? null, plate: !!hit, free: !hit && hang?.stage === 'hang', moved: false, held: false, edits: false, at: performance.now() };
    if (!hit) return;
    hang.body.press(hit.id, hit.x, hit.y);
    spirits?.press(hit.id);
    hang.ring(hit.x, hit.y, 0.007);
    haptics.buzz(12);
    sound.metal.strike(picture.voice(picture.figures[hit.id]), 0.8);
  });
  const lift = (e) => {
    if (!finger || e.pointerId !== finger.pointer) return;
    if (finger.id !== null) hang?.body.release(finger.id);
    spirits?.lift();
    if (state === 'space' && hang.stage === 'aim' && !finger.moved && hang.time > 0.6 && e.type === 'pointerup') release();
    // Касание мимо фигур: меню открылось или закрылось.
    if (state === 'space' && finger.free && hang.stage === 'hang' && !hang.fold && !finger.moved && e.type === 'pointerup') { save.tap(); learn('menu', true); }
    // Два касания одной пластины подряд: следующая форма.
    if (state === 'space' && finger.id !== null && !finger.moved && !finger.held && e.type === 'pointerup') {
      const now = performance.now(), twice = lastTap?.id === finger.id && finger.at - lastTap.at < DOUBLE;
      lastTap = twice ? null : { id: finger.id, at: now };
      if (twice) change(finger.id, false);
    }
    finger = null; lifted = performance.now();
  };
  addEventListener('pointerup', lift);
  addEventListener('pointercancel', lift);
  addEventListener('pointermove', (e) => {
    if (!finger || e.pointerId !== finger.pointer || !(state === 'space' || (yard && state === 'look'))) return;
    const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, { f } = lens();
    if (!finger.moved && Math.hypot(x - finger.x0, y - finger.y0) > 14) {
      finger.moved = true;
      if (finger.held && change(finger.id, true)) finger.edits = true;
      if (finger.id !== null) { hang.body.release(finger.id); finger.id = null; spirits?.lift(); }
      finger.x = x; finger.y = y;
    }
    if (finger.moved && !finger.edits) {
      const dx = (x - finger.x) / f, dy = (y - finger.y) / f;
      // На Mac мимо пластин мышь поворачивает взгляд.
      if (mac && (!finger.plate || hang?.lay)) steer(dx, dy); else if (hang?.stage === 'hang' && !hang.fold && !hang.lay) { hang.drag(dx, -dy); spirits?.drag(dx, -dy); }
    }
    finger.x = x; finger.y = y;
  });

  /** Плотность в пространстве. Телефон не успевает: снижаем ступенями, как в игре. */
  let quality = 1, slow = 0;
  function pace(dt) {
    slow = fps < 34 && (hang?.time ?? since) > 2 ? slow + dt : 0;
    if (slow > 3 && quality > 0.5) { quality *= 0.8; slow = 0; }
  }

  /** Мир с тем же видом камеры, что во вступлении. */
  function world(extra) {
    const v = visible(eye, W / H), sharp = Math.min(dpr, 2) * quality;
    view3d.size(Math.round(W * sharp), Math.round(H * sharp));
    view3d.look(eye);
    return { crop: [v.x / eye.w, v.y / eye.h, v.w / eye.w, v.h / eye.h], shift: [0, 0], paper: PAPER.map((c) => c / 255), white: 0, grain: GRAIN, hole: [9, 9], time: clock, px: Math.max(1, sharp), air: CALM, ...extra };
  }
  function paintSpace() {
    const l = lens();
    hang.pose(facing(), l);
    const scene = world({
      // У фото вместо мира едет за взглядом сам снимок.
      shift: eye.still ? [(Math.tan(gaze.yaw) * l.f) / W, (Math.tan(gaze.pitch) * l.f) / H] : [0, 0],
      white: hang.white, grain: SPACE_GRAIN + (GRAIN - SPACE_GRAIN) * hang.flown, time: hang.time, air: hang.air(l),
    });
    view3d.draw(hang.plates, hang.view, scene);
    if (spirits) view3d.spirits(spirits.build(), hang.view, scene);
  }
  /** Переключатели iPhone по квадрату и пластинам. Под пальцем и сразу после него стоят: отклик приходит с отрывом. */
  function spacePads() {
    if (!haptics.follows || finger || performance.now() - lifted < 300) return;
    const l = lens(), aim = hang.stage === 'aim' && hang.time > 0.6;
    if (!hang.view || !(aim || (hang.stage === 'hang' && !hang.fold))) return haptics.place([]);
    haptics.place(hang.plates.filter((p) => (p.id < 0) === aim).sort((a, b) => a.layer - b.layer).map((p) => {
      const area = p.front.map((v) => hang.screen(v, l));
      return grow(area, Math.max(0, (48 - thickness(area)) / 2));
    }));
  }
  function sing() { picture.breathe(sound.breath?.() ?? 0); for (const { id, vel } of sound.heard()) picture.figures[id].sing(vel); }

  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, view.width, view.height);
    const wide = state === 'space' || state === 'look';
    space.hidden = !wide;
    view.hidden = wide;
    if (state === 'space') spacePads(); else if (wide || state === 'start') haptics.place([]);
    if (state === 'start') return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state === 'space') return paintSpace();
    if (state === 'look') return view3d.world(world({ hole: hole() }));
    const white = picture?.white ?? 0;
    if (white < 1) { ctx.drawImage(frozen.canvas, 0, 0, W, H); paint2d.edges(W, H, 1); }
    if (white > 0) { ctx.globalAlpha = white; ctx.fillStyle = `rgb(${PAPER.join()})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    if (!picture) return paint2d.dust(W, H, 1, 0.5);
    const u = unit(), pads = [];
    for (const { figure, poly, rgb, at } of picture.scene()) {
      const px = poly.map(([x, y]) => [x * u + W / 2, y * u + H / 2]);
      ctx.beginPath();
      for (const [x, y] of px) ctx.lineTo(x, y);
      ctx.closePath();
      if (figure.window) {
        ctx.save(); ctx.clip(); live(); ctx.restore();
        ctx.lineWidth = 1.5; ctx.strokeStyle = '#121110'; ctx.stroke();
      } else paint2d.fill(rgb, { ...at, x: at.x * u + W / 2, y: at.y * u + H / 2 }, u);
      if (figure.visible) pads.push(px);
    }
    if (picture.gather > 0) {
      const s = picture.square * u * (state === 'done' ? 1 + 0.05 * pulse : 1);
      ctx.fillStyle = `rgb(${INK.join()})`; ctx.fillRect((W - s) / 2, (H - s) / 2, s, s);
    }
    paint2d.dust(W, H, 1, 0.5 + white / 2);
    // Пока палец на экране, переключатели стоят: иначе iPhone теряет касание.
    if (!touch.active) haptics.place(state === 'picture' && picture.settled && !picture.gather ? pads : []);
  }
  function live() { const v = visible(eye, W / H); ctx.drawImage(eye.image, v.x, v.y, v.w, v.h, 0, 0, W, H); }

  let last = performance.now(), fps = 60;
  function frame(now) {
    requestAnimationFrame(frame);
    const real = (now - last) / 1000, dt = Math.min(real, 0.05);
    last = now;
    if (real > 0) fps += (1 / real - fps) * 0.05;
    think(dt);
    paint();
    hint();
    save.update(state === 'space' && hang.stage === 'hang' && !hang.fold, hang?.lay > 0.5);
    hud.paper((hang?.white ?? picture?.white ?? 0) > 0.5);
    hud.update(dt);
    if (debug) out.textContent = `${state} ${fps.toFixed(0)} к/с, расчёт ${spent.toFixed(0)} мс\nскорость ${motion.speed.toFixed(1)}, крен ${(motion.lean - level).toFixed(0)}, датчики ${motion.ready ? 'да' : 'нет'}\n${shell.health}\nсвет ${watch.luma.toFixed(2)}, детали ${watch.detail.toFixed(3)}, закрыта ${watch.closed ? 'да' : 'нет'}\nфигур ${picture?.count ?? 0}${sound.now ? `, такт ${sound.now.bar} из ${sound.form.bars}, ${sound.now.way.part}, сила ${sound.now.way.e.toFixed(2)}` : ''}${spirits && state === 'space' ? `\nспириты: ${spirits.note}` : ''}`;
  }

  // ---------- Вход ----------

  if (mac) {
    stage.classList.add('desktop');
    const lean = { ArrowRight: 20, ArrowLeft: -20 };
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey) return; if (lean[e.code]) { keyLean = lean[e.code]; e.preventDefault(); } if (e.code === 'KeyC') keyPalm = true; });
    addEventListener('keyup', (e) => { if (lean[e.code] === keyLean) keyLean = 0; if (e.code === 'KeyC') keyPalm = false; });
    addEventListener('blur', () => { keyLean = 0; keyPalm = false; });
  } else motion.listen();

  const api = {
    get state() { return state; },
    /** Первый раз запускает всё, потом только меняет фото. dark: пришли через чёрный квадрат. */
    start(image, dark = false) {
      if (image) eye = photoEye(image);
      stage.hidden = false;
      hud.art(mac);
      resize();
      look();
      glass.open = glass.wide = 0;
      if (dark) { glass.on = true; since = -DAWN; glass.through = glass.first; if (shell.music.stage === 'page') tail = TAIL; }
      if (running) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    },
  };
  if (debug || mac) window.sup = Object.assign(api, { sound, spirits, save, motion, watch, learned, gaze, lens, glass, tilt: (v) => (keyLean = v) });
  if (debug || mac) for (const [k, get] of Object.entries({ picture: () => picture, hang: () => hang, fps: () => fps })) Object.defineProperty(api, k, { get });
  return api;
}
