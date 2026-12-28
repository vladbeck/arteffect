// Ход эксперимента: смотрим, замер, картина, ладонь.
import { PAPER, nearestPigment } from './compose.js';
import { Motion, Watch, openCamera, photoEye, sheet, visible } from './eye.js';
import { Hang, lookAt } from './hang.js';
import { Paint } from './paint.js';
import { MAX, Picture } from './picture.js';
import { INK } from './space.js';
import { Sound } from './sound.js';
import { Sound as OldSound } from './old-sound.js';
import { Haptics, Touch } from './touch.js';
import { View3d } from './view3d.js';

const BEAT = 60 / 108, STILL = 9, STILL_FOR = 1.5, PALM = 1.5, TILT = 12, TILT_BACK = 9, REST = 0.35, MORE = 20, LENS = Math.tan(Math.PI / 6);
const SAMPLES = ['pagoda', 'cup', 'rocket', 'cat', 'dahlia', 'x-parrot', 'x-cactus', 'x-guitar', 'x-nest', 'x-poppy', 'x-penguin'];
const query = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);
const stage = $('stage'), video = $('video'), view = $('view'), ctx = view.getContext('2d');
const mac = query.has('photo') || (matchMedia('(hover: hover) and (pointer: fine)').matches && !navigator.maxTouchPoints);

let W = 1, H = 1, dpr = 1;
let state = 'start'; // start, look, measure, picture, done, space
let eye = null, picture = null, frozen = null, hang = null, view3d = null, rest = 0, pulse = 0;
const gaze = { yaw: 0, pitch: 0 }; // куда смотрит мышь на Mac
let since = 0, still = 0, palm = 0, beat = 0, tilting = 0, level = 0, keyLean = 0, keyPalm = false, spent = 0;
const paint2d = new Paint(ctx), motion = new Motion(), watch = new Watch(), haptics = new Haptics($('pads'), MAX), probe = sheet(48, 48, true);

// ---------- Подсказки: каждая живёт, пока жест не сделан ----------

const HINTS = [
  ['tap', 'Коснитесь фигуры'],
  ['move', 'Потяните её'],
  ['double', 'Коснитесь дважды'],
  ['turn', mac ? 'Крутите колесо над фигурой' : 'Держите фигуру и поверните вторым пальцем'],
  ['more', mac ? 'Держите стрелку вправо' : 'Наклоните телефон вправо'],
  ['less', mac ? 'Держите стрелку влево' : 'Наклоните телефон влево'],
  ['fling', 'Смахните фигуру'],
  ['hold', 'Подержите палец на фигуре'],
  ['palm', mac ? 'Готово? Держите клавишу C' : 'Готово? Закройте камеру ладонью'],
];
const KEY = 'suprematism-hints';
const learned = new Set();
try { if (query.has('hints')) localStorage.removeItem(KEY); JSON.parse(localStorage.getItem(KEY) ?? '[]').forEach((k) => learned.add(k)); } catch { /* память закрыта: подсказки начнутся заново */ }
function learn(k) {
  if (learned.has(k)) return;
  learned.add(k);
  hintAt = performance.now() + 700;
  try { localStorage.setItem(KEY, JSON.stringify([...learned])); } catch { /* не страшно */ }
}
let hintAt = 0;
const line = $('line');
function say(text) {
  if (line.dataset.text === text) return;
  line.dataset.text = text;
  if (text) line.textContent = text;
  line.classList.toggle('on', !!text);
}
let failure = '';
function hint() {
  if (state === 'look') return say(failure || (mac ? '' : 'Наведите и замрите'));
  if (state === 'done') return say(view3d ? (mac ? 'Готово. Отпустите клавишу' : 'Готово. Уберите ладонь') : '');
  if (state === 'space') return say(hang.stage !== 'aim' || hang.time < 0.8 ? '' : hang.lost ? 'Поднимите телефон' : mac ? 'Выберите место мышью и нажмите' : 'Выберите место и коснитесь');
  if (state !== 'picture' || !picture.settled) return say('');
  if (picture.gather > 0) return say('');
  if (picture.figures.some((f) => f.window)) return say(mac ? 'Отпустите: фигура возьмёт цвет' : 'Наведите на цвет и отпустите');
  if (performance.now() < hintAt) return say('');
  say(HINTS.find(([k]) => !learned.has(k))?.[1] ?? '');
}

// ---------- Поле ----------

function resize() {
  W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2.5);
  view.width = Math.round(W * dpr); view.height = Math.round(H * dpr);
}
// Поле меняется и без события окна: Safari прячет панель, Mac сужает его до телефона.
new ResizeObserver(resize).observe(stage);
resize();

/** Точек экрана в единице картины. */
const unit = () => Math.min(W / Math.sqrt(picture.aspect), H * Math.sqrt(picture.aspect));
const toField = (x, y) => { const r = stage.getBoundingClientRect(), u = unit(); return [(x - r.left - W / 2) / u, (y - r.top - H / 2) / u]; };

// ---------- Замер ----------

const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
let job = 0;
let sound = null;
/** Прямо в нажатии: иначе телефон звук не даст. */
function voice() { if (!sound) { sound = query.get('music') === '1' ? new OldSound() : new Sound(); sound.figures = () => picture?.voices() ?? []; } }
worker.onmessage = ({ data }) => {
  if (data.id !== job || state !== 'measure') return;
  spent = data.ms;
  if (data.error || data.shapes.length < 6) {
    if (data.error) console.error(data.error);
    failure = 'Здесь мало форм. Наведите на другое';
    return look(true);
  }
  picture = new Picture(data);
  state = 'picture'; since = 0; level = motion.lean; tilting = 0; palm = 0; hintAt = 0;
};
worker.onerror = (e) => { console.error(e.message); failure = 'Не получилось. Обновите страницу'; look(true); };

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
  sound?.stop();
  if (!failed) failure = '';
  state = 'look'; since = still = 0; picture = frozen = hang = null;
  // Неудача с фото: само оно не изменится, нужно другое.
  if (failed && mac) { $('start').hidden = false; state = 'start'; $('note').textContent = 'Здесь мало форм. Выберите другое фото.'; }
}

// ---------- Жесты ----------

const homes = new Map(), angles = new Map();
let wheeled = 0;
const touch = new Touch(stage, {
  find: (x, y, min) => (state === 'picture' && picture.settled && !picture.gather ? picture.hit(...toField(x, y), min / unit()) : undefined),
  press(f) { f.kick(f.index % 2 ? -1 : 1); f.held = true; f.tx = f.x; f.ty = f.y; homes.set(f, [f.x, f.y]); haptics.buzz(10); sound.metal.strike(picture.voice(f)); sound.spot?.(f.index); },
  tap(f) { f.held = false; learn('tap'); },
  double(f) { f.held = false; f.next(); haptics.buzz(18); sound.metal.strike(picture.voice(f)); learn('double'); },
  move(f, dx, dy) { const [x, y] = homes.get(f), u = unit(); f.tx = x + dx / u; f.ty = y + dy / u; sound.metal.bow(picture.voice(f)); },
  twist(f, d) {
    if (!angles.has(f)) angles.set(f, f.ta);
    if (picture.twist(f, angles.get(f) + d)) haptics.buzz(8);
    sound.metal.bow(picture.voice(f));
    if (Math.abs(d) > 8) learn('turn');
  },
  // Колесо копит угол, пока крутят без долгих пауз: иначе с оси не сойти.
  wheel(f, d) {
    const now = performance.now();
    if (now - wheeled > 500 || wheel.f !== f) Object.assign(wheel, { f, sum: 0, from: f.ta });
    wheeled = now; wheel.sum += Math.max(-60, Math.min(60, d)) * 0.12;
    if (picture.twist(f, wheel.from + wheel.sum)) haptics.buzz(8);
    learn('turn');
  },
  drop(f) { f.held = false; angles.delete(f); sound.metal.release(f.index); picture.drop(f); learn('move'); },
  cancel(f) { f.held = false; angles.delete(f); sound.metal.release(f.index); picture.drop(f); },
  fling(f, vx, vy) { f.held = false; sound.metal.fling(picture.voice(f), Math.sign(vx)); picture.throw(f, vx / unit(), vy / unit(), homes.get(f)); haptics.buzz(8); learn('fling'); },
  hold(f) { f.window = true; sound.metal.bow(picture.voice(f)); haptics.buzz(25); },
  release(f, taken) {
    f.held = false; f.window = false; sound.metal.release(f.index);
    picture.drop(f);
    if (!taken) return;
    f.dye(sample(f)); f.kick(1); haptics.buzz(18); sound.metal.strike(picture.voice(f), 0.7); learn('hold');
  },
});

const wheel = {};

/** Средний цвет окна, притянутый к пигменту. */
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
  const d = probe.getImageData(0, 0, 48, 48).data, sum = [0, 0, 0];
  let n = 0;
  for (let i = 0; i < d.length; i += 4) { const a = d[i + 3]; n += a; for (let c = 0; c < 3; c++) sum[c] += d[i + c] * a; }
  return n ? nearestPigment(...sum.map((c) => c / n)) : f.pigment;
}

// ---------- Кадр ----------

function think(dt) {
  since += dt;
  motion.update(dt);
  if (!eye) return;
  if (state === 'look' || state === 'picture') watch.update(eye, dt);
  const shut = mac ? keyPalm : watch.closed;

  if (state === 'look') {
    // Без датчиков о неподвижности говорит сам кадр.
    const calm = eye.still || (motion.ready ? motion.speed < STILL : watch.change < 0.012);
    still = calm && !shut && since > 0.8 ? still + dt : Math.max(0, still - dt * 3);
    if (failure && still === 0) failure = '';
    if (still >= STILL_FOR) measure();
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
        haptics.buzz(8); learn(tilting > 0 ? 'more' : 'less');
      }
    }
    palm = shut && !touch.active ? palm + dt : 0;
    // Стягиваются тремя толчками. Убрали раньше: расходятся обратно.
    const pull = Math.max(0, Math.min(1, (palm - 0.15) / (PALM - 0.15))) * 3, held = pull >= 3 ? 1 : (Math.floor(pull) + (pull % 1) ** 2 * (3 - 2 * (pull % 1))) / 3;
    picture.gather = palm > 0 ? Math.max(held, picture.gather - dt * 2.5) : Math.max(0, picture.gather - dt * 2.5);
    if (palm >= PALM) {
      state = 'done'; tilting = rest = 0;
      try { view3d ??= new View3d($('space')); } catch (e) { console.warn(e); } // нет WebGL: картина останется на белом
      sound.calm(true); learn('palm'); haptics.buzz([20, 60, 20]);
      picture.gather = 1;
      // Низкий удар: собрано.
      sound.metal.strike({ id: -1, form: 'circle', x: 0.5, y: 0 }, 1);
    }
  } else if (state === 'done') {
    picture.step(dt);
    if (!mac) watch.update(eye, dt);
    // Ладонь убрали: квадрат остаётся в воздухе.
    rest = shut || !view3d ? 0 : rest + dt;
    sound.heard(); pulse = beatNow();
    if (rest >= REST) leave();
  } else if (state === 'space') {
    for (const { id, vel } of sound.heard()) hang.sing(id, vel);
    hang.step(dt, beatNow(), facing());
    pace(dt);
    if (finger?.id != null && hang.stage === 'hang') { const l = lens(), at = hang.find(finger.x, finger.y, l, finger.id); if (at) hang.body.hold(at.id, at.x, at.y); }
  }
}

// ---------- Пространство ----------

/** Фокус и размеры в точках экрана. Длинная сторона кадра камеры: 60 градусов, как в игре. */
function lens() {
  const v = visible(eye, W / H), tall = eye.still ? 1 : v.h / Math.max(eye.w, eye.h);
  return { f: H / 2 / (LENS * tall), W, H, u: unit() };
}
/** Поворот камеры. Без датчиков объект просто стоит перед экраном. */
const facing = () => (!mac && motion.view) || lookAt(gaze.yaw, gaze.pitch);

/** Пульс музыки. У прежней его нет: дышим по доле. */
const beatNow = () => sound.breath?.() ?? 0.5 - 0.5 * Math.cos((Math.PI * performance.now()) / 1000 / BEAT);

function leave() {
  gaze.yaw = gaze.pitch = 0;
  const l = lens();
  hang = new Hang(picture.plates(), l, picture.side * l.u, facing());
  hang.onLand = (p, last) => { sound.metal.strike(picture.voice(picture.figures[p.id]), last ? 0.9 : 0.55); haptics.buzz(last ? 25 : 8); };
  finger = null;
  state = 'space';
}
/** Раскрытие по долям музыки: сначала не меньше полудоли тишины. */
function release() {
  const now = sound.ctx.currentTime - (sound.ctx.outputLatency || 0), at = Math.ceil((now + BEAT / 2 - sound.timeOf(0)) / BEAT) * BEAT + sound.timeOf(0);
  hang.open(sound.playing ? at - now : BEAT, picture.count > 8 ? BEAT / 2 : BEAT);
  haptics.buzz(20);
}

// Палец в пространстве: выбрать место, нажать пластину и держать, потянуть весь объект.
let finger = null;
stage.addEventListener('pointerdown', (e) => {
  if (state !== 'space' || finger || e.target === $('again')) return;
  const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, hit = hang.find(x, y, lens());
  finger = { pointer: e.pointerId, x, y, x0: x, y0: y, id: hit?.id ?? null, plate: !!hit, moved: false };
  if (!hit) return;
  hang.body.press(hit.id, hit.x, hit.y);
  hang.ring(hit.x, hit.y, 0.007);
  haptics.buzz(12);
  sound.metal.strike(picture.voice(picture.figures[hit.id]), 0.8);
});
const lift = (e) => {
  if (!finger || e.pointerId !== finger.pointer) return;
  if (finger.id !== null) hang?.body.release(finger.id);
  if (state === 'space' && hang.stage === 'aim' && !finger.moved && hang.time > 0.6 && e.type === 'pointerup') release();
  finger = null;
};
addEventListener('pointerup', lift);
addEventListener('pointercancel', lift);
addEventListener('pointermove', (e) => {
  if (!finger || e.pointerId !== finger.pointer || state !== 'space') return;
  const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, { f } = lens();
  if (!finger.moved && Math.hypot(x - finger.x0, y - finger.y0) > 14) {
    finger.moved = true;
    if (finger.id !== null) { hang.body.release(finger.id); finger.id = null; }
    finger.x = x; finger.y = y;
  }
  if (finger.moved) {
    const dx = (x - finger.x) / f, dy = (y - finger.y) / f;
    // На Mac мимо пластин мышь поворачивает взгляд.
    if (mac && !finger.plate) { gaze.yaw = Math.max(-0.7, Math.min(0.7, gaze.yaw - dx)); gaze.pitch = Math.max(-0.45, Math.min(0.45, gaze.pitch + dy)); } else if (hang.stage === 'hang') hang.drag(dx, -dy);
  }
  finger.x = x; finger.y = y;
});

/** Плотность в пространстве. Телефон не успевает: снижаем ступенями, как в игре. */
let quality = 1, slow = 0;
function pace(dt) {
  slow = fps < 34 && hang.time > 2 ? slow + dt : 0;
  if (slow > 3 && quality > 0.5) { quality *= 0.8; slow = 0; }
}

function paintSpace() {
  const l = lens(), v = visible(eye, W / H), sharp = Math.min(dpr, 2) * quality;
  haptics.place([]);
  view3d.size(Math.round(W * sharp), Math.round(H * sharp));
  hang.pose(facing(), l);
  view3d.look(eye);
  view3d.draw(hang.plates, hang.view, {
    crop: [v.x / eye.w, v.y / eye.h, v.w / eye.w, v.h / eye.h],
    // На Mac фото вместо мира едет за взглядом.
    shift: mac ? [(Math.tan(gaze.yaw) * l.f) / W, (Math.tan(gaze.pitch) * l.f) / H] : [0, 0],
    paper: PAPER.map((c) => c / 255), white: hang.white, time: hang.time, px: Math.max(1, sharp), air: hang.air(l),
  });
}
function sing() { picture.breathe(sound.breath?.() ?? 0); for (const { id, vel } of sound.heard()) picture.figures[id].sing(vel); }

function paint() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, view.width, view.height);
  $('space').hidden = state !== 'space';
  view.hidden = state === 'space';
  if (state === 'start') return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (state === 'space') return paintSpace();
  if (state === 'look') { if (eye.still) live(); return; }
  const white = picture?.white ?? 0;
  if (white < 1) ctx.drawImage(frozen.canvas, 0, 0, W, H);
  if (white > 0) { ctx.globalAlpha = white; ctx.fillStyle = `rgb(${PAPER.join()})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (!picture) return;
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
  if (white > 0) paint2d.dust(W, H, 1, white);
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
  document.body.dataset.state = state;
  document.body.classList.toggle('white', (hang?.white ?? picture?.white ?? 0) > 0.5);
  $('again').hidden = !(state === 'space' ? hang.hung >= MORE : state === 'done' && !view3d);
  if (query.has('debug')) $('debug').textContent = `${state} ${fps.toFixed(0)} к/с, расчёт ${spent.toFixed(0)} мс\nскорость ${motion.speed.toFixed(1)}, крен ${(motion.lean - level).toFixed(0)}, датчики ${motion.ready ? 'да' : 'нет'}\nсвет ${watch.luma.toFixed(2)}, детали ${watch.detail.toFixed(3)}, закрыта ${watch.closed ? 'да' : 'нет'}\nфигур ${picture?.count ?? 0}${sound?.now ? `, такт ${sound.now.bar} из ${sound.form.bars}, ${sound.now.way.part}, сила ${sound.now.way.e.toFixed(2)}` : ''}`;
}
requestAnimationFrame(frame);

// ---------- Вход ----------

$('again').onclick = () => { if (mac) { sound.stop(); state = 'start'; picture = hang = null; $('start').hidden = false; $('note').textContent = ''; } else look(); };

if (mac) {
  document.body.classList.add('mac');
  const begin = (bitmap) => { voice(); eye = photoEye(bitmap); $('start').hidden = true; look(); };
  $('tap').hidden = true; $('pick').hidden = false;
  $('file').onchange = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try { begin(await createImageBitmap(f)); } catch { $('note').textContent = 'Этот файл открыть не удалось.'; }
  };
  // Примеры лежат только на компьютере автора. Нет файла: нет и примера.
  for (const name of SAMPLES) {
    const r = await fetch(`photos/${name}.jpg`).catch(() => null);
    if (!r?.ok || !r.headers.get('content-type')?.startsWith('image/')) { if (name === SAMPLES[0]) break; continue; }
    const bitmap = await createImageBitmap(await r.blob()), b = document.createElement('button'), g = sheet(120, 120);
    const s = Math.min(bitmap.width, bitmap.height);
    g.drawImage(bitmap, (bitmap.width - s) / 2, (bitmap.height - s) / 2, s, s, 0, 0, 120, 120);
    b.append(g.canvas); b.ariaLabel = name.replace('x-', ''); b.onclick = () => begin(bitmap);
    $('samples').append(b);
  }
  const lean = { ArrowRight: 20, ArrowLeft: -20 };
  addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey) return; if (lean[e.code]) { keyLean = lean[e.code]; e.preventDefault(); } if (e.code === 'KeyC') keyPalm = true; });
  addEventListener('keyup', (e) => { if (lean[e.code] === keyLean) keyLean = 0; if (e.code === 'KeyC') keyPalm = false; });
  addEventListener('blur', () => { keyLean = 0; keyPalm = false; });
} else {
  const WHY = {
    denied: 'Нет доступа к камере. Разрешите её для этого сайта в настройках браузера и обновите страницу.',
    missing: 'Камера не отвечает. Закройте другие приложения с камерой и коснитесь ещё раз.',
    insecure: 'Камера работает только по адресу https.',
  };
  let busy = false;
  $('start').onclick = async () => {
    if (busy) return;
    busy = true;
    // Оба запроса до первого await: iOS требует, чтобы они шли прямо из нажатия.
    voice();
    const sensors = motion.ask(), camera = openCamera(video);
    try {
      eye = await camera;
      // Отказали в датчиках: событий не будет, замер пойдёт по самому кадру.
      await sensors;
      motion.listen();
      $('start').hidden = true;
      look();
    } catch (why) { $('note').textContent = WHY[why] ?? WHY.missing; }
    busy = false;
  };
}
if (query.has('debug')) { $('debug').hidden = false; window.sup = { get sound() { return sound; }, motion, watch, learned, get state() { return state; }, get picture() { return picture; }, get hang() { return hang; }, gaze, lens, get fps() { return fps; }, tilt: (v) => (keyLean = v) }; }
