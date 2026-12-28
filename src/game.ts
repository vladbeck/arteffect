import { PerspectiveCamera, Scene, Vector2, Vector3, WebGLRenderer } from 'three';
import type { Sound, SoundState } from './audio';
import { CFG } from './config';
import type { Hud } from './hud';
import { Haptics } from './haptics';
import { SLAB } from './metal';
import type { MusicState, Stage } from './music';
import type { Eye } from './input/camera';
import type { Orientation } from './input/orientation';
import { Touch, type Touchable } from './input/touch';
import { Prize } from './prize';
import { TEXT } from './texts';
import { clamp, degToRad, dirFrom, ease, forwardOf, lerp, pitchOf, radToDeg, smoothstep, wrapDeg, yawOf } from './util';
import { enrich, Vision } from './vision';
import { Backdrop } from './world/backdrop';
import { Gaze } from './world/gaze';
import { Monument } from './world/monument';
import { Planes } from './world/planes';
import { Square } from './world/square';

export const SCENES = ['вход', 'калибровка', 'сигнал', 'объект', 'цвета', 'темнота', 'квадрат', 'конец'];
type Phase = 'seek' | 'drain' | 'return' | 'fill' | 'axis';
const COLORS = CFG.color.ranges.length;
/** Такт тишины после третьего касания и начало полёта, в секундах. */
const BAR_TIME = 240 / CFG.music.tempo;
const FREEZE = CFG.square.freezeBars * BAR_TIME;
const BACK = FREEZE + CFG.square.spread + CFG.square.worldTime;
const FLIGHT = BACK + CFG.square.returnTime;
/** Скорость вращения до первого цвета и после каждого следующего. */
const SPIN = [1, 0.7, 0.45, 0.22, 0];

export class Game implements Touchable {
  scene = 0;
  /** Время в текущей сцене. */
  t = 0;
  /** Который цвет ищем: 0..3. */
  step = 0;
  phase: Phase = 'seek';
  hold = 0;
  /** Сцена 2: насколько объект найден, мелькнувший силуэт, проходы мимо. */
  shown = 0;
  private glimpse = 0;
  private passes = 0;
  private wasNear = false;
  /** Сцена 4: касания бесцветной детали, сколько ответов дано и когда. */
  private taps = 0;
  private told = 0;
  private toldAt = 0;
  private toldHere = 0;
  darkCount = 0;
  darkDone = false;
  /** Сколько касаний квадрата засчитано: 0..3. */
  rung = 0;
  /** Время с последнего засчитанного касания. */
  rungT = 0;
  timeScale = 1;
  fps = 60;

  readonly vision = new Vision();
  readonly gaze = new Gaze();
  readonly monument = new Monument();
  readonly square = new Square();
  readonly planes = new Planes();
  /** Переключатели фигур и чёрного квадрата. */
  readonly haptics = new Haptics(COLORS + 1);
  /** Вызывается при переходе между сценами. */
  onScene = (_n: number) => {};
  /** Открылась страница о супрематизме: вступление пройдено. */
  onPassed = () => {};
  /** Игрок идёт дальше, к созданию артов. */
  onNext = (_square: DOMRect | null, _poke: [number, number]) => {};

  private readonly gl: WebGLRenderer;
  private readonly world = new Scene();
  private readonly cam = new PerspectiveCamera(60, 1, 0.1, 400);
  private readonly backdrop = new Backdrop();

  private time = 0;
  private phaseT = 0;
  private hints = 0;
  private side = 1;
  private yaw = CFG.object.side;
  private calibrated = '';
  private forced = false;
  private doneT = 0;
  private black = 0;
  private world01 = 0;
  private humMute = 0;
  private hum = 0;
  /** Сколько квадрат ждёт касания на глазах у игрока. */
  private waited = 0;
  private breath = 0;
  private hide = 0;
  private spread = false;
  private sampled = 0;
  private popped = false;
  private prized = false;
  private readonly prize = new Prize();
  private readonly touch: Touch;
  /** Чья нота тянется под пальцем: -1 ничья. */
  private singing = -1;
  private lost = 0;
  private slow = 0;
  private ratio: number;
  private last = 0;
  private stopped = false;
  private leaving = false;
  private readonly look = new Vector3();
  private readonly tmp = new Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    private readonly eye: Eye,
    private readonly orient: Orientation,
    readonly sound: Sound,
    readonly hud: Hud,
  ) {
    this.gl = new WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
    this.ratio = Math.min(devicePixelRatio, CFG.maxPixelRatio);
    this.world.add(this.backdrop.mesh, this.monument.group, this.square.group);
    this.square.group.add(this.planes.group);
    this.touch = new Touch(this, canvas, orient.byMouse);
    this.resize();
    addEventListener('resize', () => this.resize());
  }

  private resize() {
    if (this.stopped) return;
    const w = innerWidth;
    const h = innerHeight;
    this.gl.setPixelRatio(this.ratio);
    this.gl.setSize(w, h, false);
    this.cam.aspect = w / h;
  }

  start() {
    this.hud.show(true);
    this.sound.power();
    this.go(1);
    this.last = performance.now();
    this.gl.setAnimationLoop((now) => {
      const real = Math.min(Math.max((now - this.last) / 1000, 0), 0.1);
      this.last = now;
      this.measure(real);
      this.frame(real * this.timeScale);
    });
  }

  /** Вступление кончилось: освобождает экран и видеопамять. Камера, датчики и звук остаются. */
  stop() {
    this.stopped = true;
    this.gl.setAnimationLoop(null);
    this.touch.clear();
    this.haptics.on = false;
    this.prize.hide();
    this.gl.domElement.hidden = true;
    this.gl.dispose();
    this.gl.forceContextLoss();
  }

  /** Если телефон не успевает, снижаем плотность, а не частоту. */
  private measure(dt: number) {
    if (dt <= 0) return;
    this.fps += (1 / dt - this.fps) * 0.05;
    this.slow = this.fps < 34 ? this.slow + dt : 0;
    if (this.slow > 3 && this.ratio > 1.1) {
      this.ratio = Math.max(1, this.ratio - 0.4);
      this.slow = 0;
      this.resize();
    }
  }

  // ---------- переходы ----------

  go(n: number, step = 0) {
    this.prepare(n);
    this.prized = false;
    this.prize.hide();
    this.scene = n;
    this.t = 0;
    this.hints = 0;
    this.hud.arc(null);
    this.hud.ring(null);
    this.hud.center('');
    this.hud.skip(null);
    this.hide = 0;
    switch (n) {
      case 1:
        this.reset();
        this.orient.setForward();
        this.orient.update(0);
        this.hud.log(TEXT.calibration, 1.2);
        break;
      case 2:
        this.hud.log(TEXT.signal);
        break;
      case 3:
        this.hud.log(TEXT.object, 0.6);
        break;
      case 4:
        this.beginColor(step);
        break;
      case 5:
        this.darkCount = this.doneT = 0;
        this.darkDone = this.forced = false;
        this.monument.waiting = -1;
        this.hud.log(TEXT.dark[0], 1.2);
        break;
      case 6:
        this.rung = this.rungT = this.waited = this.breath = this.lost = 0;
        this.popped = this.spread = false;
        this.monument.waiting = -1;
        this.square.place(this.yaw, CFG.square.elevation);
        this.monument.place(this.yaw, CFG.square.elevation);
        this.square.reset();
        this.planes.clear();
        this.planes.palette(this.found());
        this.hud.clear();
        // Отладка: сразу к касанию.
        if (step) {
          this.t = CFG.square.foldTime + CFG.square.rest;
          for (let i = 0; i < step; i++) this.advance();
        }
        break;
      case 7:
        // Остаётся один чёрный пиксель в центре экрана.
        this.square.reset();
        this.square.alpha = this.square.lock = 1;
        this.square.size = 0;
        this.square.field = false;
        this.planes.clear();
        this.monument.reveal = 0;
        this.hud.log(TEXT.endPlace, 1.2, 4);
        this.hud.log(TEXT.endTime(this.calibrated), 2.6, 4);
        this.hud.log(TEXT.endObjects, 4, 4);
        this.hud.log(TEXT.endWatchers, 5.4, 4);
        break;
    }
    this.onScene(n);
  }

  /** Приводит мир в состояние, с которого может начаться сцена n (для отладочных переходов). */
  private prepare(n: number) {
    if (n >= 2 && !this.calibrated) this.finishCalibration();
    if (n >= 2) this.square.group.visible = false;
    if (n === 2) {
      this.monument.reveal = this.shown = this.glimpse = this.passes = 0;
      this.wasNear = false;
      this.toldHere = -CFG.signal.passedEvery;
    }
    if (n >= 3 && n < 7) {
      this.monument.reveal = 1;
      this.monument.fold = 0;
    }
    if (n >= 5) {
      for (let i = 0; i < COLORS; i++) {
        const p = this.monument.parts[i];
        if (p.u.fill.value < 1) {
          this.monument.paint(i, CFG.color.ranges[i].fallback);
          this.monument.setFill(i, 1);
        }
      }
      this.step = COLORS;
      this.monument.spin = 0;
    }
    this.monument.ink = n >= 5 ? 1 : 0;
    if (n === 6 && !this.darkDone) this.finishDark();
    if (n !== 5) this.vision.target = -1;
    this.backdrop.u.drain.value = 0;
  }

  private reset() {
    this.gaze.clear();
    this.planes.clear();
    this.monument.reset();
    this.calibrated = '';
    this.step = 0;
    this.hold = 0;
    this.darkDone = false;
    this.square.group.visible = false;
    this.hud.clear();
  }

  private finishCalibration() {
    this.gaze.offer(this.orient.q, 0, true);
    const now = new Date();
    this.calibrated = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    // Объект встаёт с той стороны, которую игрок осмотрел лучше.
    const s = CFG.object.side;
    this.side = this.gaze.coverage(-s, 30) > this.gaze.coverage(s, 30) ? -1 : 1;
    this.yaw = s * this.side;
    this.monument.place(this.yaw, CFG.object.elevation);
  }

  private beginColor(i: number) {
    this.step = i;
    this.phase = 'seek';
    this.phaseT = 0;
    this.hold = 0;
    this.hints = this.taps = this.told = 0;
    this.toldAt = 0;
    this.monument.waiting = i;
    this.monument.spin = SPIN[i];
    for (let k = i; k < COLORS; k++) this.monument.setFill(k, 0);
    this.backdrop.setHue(CFG.color.ranges[i].hue);
    this.hud.log(TEXT.pieces[i][0], 0.8);
  }

  private take(rgb: [number, number, number]) {
    this.phase = 'drain';
    this.phaseT = 0;
    this.vision.target = -1;
    this.monument.paint(this.step, rgb);
    this.hud.ring(null);
    this.hud.skip(null);
    this.sound.click();
    this.sound.music.answer(this.step);
    this.sound.drain(this.pan());
  }

  private finishDark() {
    this.darkDone = true;
    this.doneT = 0;
  }

  // ---------- касание ----------

  /** Фигуры отвечают, пока объект виден и цел. */
  private get touchable() {
    return this.scene < 6 && this.monument.reveal > 0.5 && this.monument.fold === 0 && this.black < 0.5;
  }
  /** Деталь уже красится или окрашена: звучит в полную силу. */
  private voiced(piece: number) {
    return this.monument.parts[piece].u.fill.value > 0;
  }

  press(x: number, y: number) {
    if (this.prized || this.black >= 0.5) return -1;
    if (this.scene === 6 && this.pressSquare(x, y)) return -1;
    const hit = this.touchable ? this.monument.hit(x, y, this.cam, innerWidth, innerHeight) : null;
    if (!hit) {
      this.backdrop.ripple(x / innerWidth, y / innerHeight);
      return -1;
    }
    this.monument.push(hit);
    this.monument.lean(hit.piece, hit);
    this.haptics.tap(hit.piece);
    this.sound.metal.strike(hit.piece, hit.along, this.voiced(hit.piece));
    if (!this.voiced(hit.piece)) this.explain();
    return hit.piece;
  }
  /** Касаются бесцветной детали: значит, непонятно, откуда берётся цвет. */
  private explain() {
    const h = CFG.hints;
    if (this.scene !== 4 || this.phase !== 'seek' || ++this.taps < h.taps) return;
    // У первой детали эту строку могло напечатать и время.
    if (this.step === 0) this.told = Math.max(this.told, this.hints);
    if (this.told >= 2 || this.hints >= 2 || this.phaseT < this.toldAt + h.gap) return;
    this.toldAt = this.phaseT;
    this.told++;
    this.hints = this.told;
    this.hud.log(this.told === 1 ? TEXT.around : TEXT.pieces[this.step][2]);
  }
  /** Чёрный квадрат: засчитанное касание, слабый толчок или мимо (false). */
  private pressSquare(x: number, y: number) {
    if (this.square.world > 0) return true;
    if (!this.solid) return false;
    const at = this.square.at(x, y, this.cam, innerWidth, innerHeight);
    if (!at) return false;
    const counts = this.ready;
    this.square.poke(at, counts ? 1 : CFG.square.weak);
    this.haptics.tap(SLAB);
    this.sound.metal.strike(SLAB, at[0] + 0.5, counts);
    if (counts) this.advance();
    return true;
  }
  /** Квадрат сложился и ещё не улетает. */
  private get solid() {
    return this.scene === 6 && this.t > CFG.square.foldTime && this.square.field;
  }
  /** Прежняя реакция закончилась, касание засчитается. */
  get ready() {
    const c = CFG.square;
    if (this.scene !== 6 || this.rung > 2) return false;
    return this.rung ? this.rungT >= c.settle : this.t >= c.foldTime + c.rest;
  }
  /** Следующее из трёх касаний. */
  private advance() {
    this.rung++;
    this.rungT = this.waited = this.hints = this.breath = this.lost = 0;
    if (this.rung === 2) {
      this.planes.group.visible = true;
      this.planes.four();
    }
    if (this.rung === 3) {
      this.planes.gather();
      this.hud.clear();
    } else this.hud.log(TEXT.squareTouched[this.rung - 1], 1.4);
  }

  under(piece: number, x: number, y: number) {
    return this.touchable && this.monument.covers(piece, x, y, this.cam, innerWidth, innerHeight, CFG.touch.stray);
  }
  linger(piece: number, x: number, y: number) {
    if (this.singing >= 0 || !this.voiced(piece)) return false;
    const { along } = this.monument.where(piece, x, y, this.cam, innerWidth, innerHeight);
    if (this.sound.metal.hold(piece, along)) this.singing = piece;
    return this.singing === piece;
  }
  lift(piece: number, held: boolean) {
    this.monument.lean(piece, null);
    if (!held) return;
    this.sound.metal.release();
    this.singing = -1;
  }

  /** Переключатели вибрации идут за фигурами. Под пальцем стоят на месте. */
  private followPads() {
    if (!this.haptics.follows || this.touch.active) return;
    for (let i = 0; i < COLORS; i++)
      this.haptics.place(i, this.touchable ? this.monument.area(i, this.cam, innerWidth, innerHeight) : null);
    const open = this.solid && this.rung < 3;
    this.haptics.place(SLAB, open ? this.square.area(this.cam, innerWidth, innerHeight) : null);
  }

  // ---------- каждый кадр ----------

  private frame(dt: number) {
    this.time += dt;
    this.t += dt;
    this.orient.update(dt);
    this.eye.update(this.orient.q, this.time);
    this.cam.quaternion.copy(this.orient.q);
    const part = this.backdrop.fit(this.eye, this.cam.aspect);
    this.cam.fov = 2 * radToDeg(Math.atan(Math.tan(degToRad(CFG.fov / 2)) * part));
    this.cam.updateProjectionMatrix();
    this.cam.updateMatrixWorld();
    forwardOf(this.orient.q, this.look);

    this.vision.update(this.eye, this.cam.aspect, dt);
    if (!this.vision.closed) this.monument.setTone(this.vision.average, dt);

    let blackTo = 0;
    if (this.scene === 1) this.calibration();
    else if (this.scene === 2) this.signal(dt);
    else if (this.scene === 3) {
      if (this.t > CFG.objectScene.duration) this.go(4);
    } else if (this.scene === 4) this.colors(dt);
    else if (this.scene === 5) blackTo = this.dark(dt);
    else if (this.scene === 6) this.touches(dt);
    else if (this.scene === 7) this.end(dt);

    this.black += (blackTo - this.black) * ease(dt, blackTo > this.black ? 0.12 : 0.45);
    if (Math.abs(this.black - blackTo) < 0.004) this.black = blackTo;
    this.hud.black(this.black, this.hide);

    this.touch.update();
    this.draw(dt);
    this.followPads();
    this.listen(dt);
    this.hud.update(dt);
  }

  /** Цвета четырёх деталей. Пропущенный: запасной. */
  private found() {
    return this.monument.parts.map((p) => p.u.color.value.toArray() as [number, number, number]);
  }

  private hFov() {
    return 2 * radToDeg(Math.atan(Math.tan(degToRad(this.cam.fov / 2)) * this.cam.aspect));
  }
  private delta() {
    return wrapDeg(this.yaw - yawOf(this.look));
  }
  /** Угол между взглядом и объектом. */
  private offAngle() {
    // Пока ищут, важна сторона, а не высота.
    const e = this.scene >= 6 ? CFG.square.elevation
      : this.scene === 2 ? clamp(pitchOf(this.look), CFG.signal.pitch[0], CFG.signal.pitch[1])
      : CFG.object.elevation;
    return radToDeg(this.look.angleTo(dirFrom(this.yaw, e, this.tmp)));
  }
  private pan() {
    return Math.sin(degToRad(this.delta()));
  }
  private facing() {
    return clamp((1 + Math.cos(degToRad(this.offAngle()))) / 2, 0, 1) ** 3;
  }

  private calibration() {
    const c = CFG.calibration;
    if (this.t > 0.6) this.gaze.offer(this.orient.q, this.orient.speed);
    const seen = this.gaze.seen.length / c.targetLooks;
    this.hud.arc(Math.max(Math.min(seen, this.t / c.minTime), (this.t - c.maxTime + 6) / 6));
    if ((seen >= 1 && this.t >= c.minTime) || this.t >= c.maxTime) {
      this.finishCalibration();
      this.go(2);
    }
  }

  private signal(dt: number) {
    const c = CFG.signal;
    const relax = this.t > c.relaxAt ? 1.8 : 1;
    const near = this.offAngle() < c.lookDeg * relax;
    const { speed } = this.orient;
    if (speed > c.meltSpeed) this.shown -= dt * 1.4;
    else if (near && speed < c.stillSpeed * relax) this.shown += dt / c.revealTime;
    else this.shown -= dt * (near ? 0.1 : 0.35);
    this.shown = clamp(this.shown, 0, 1);
    // Взгляд проходит мимо: силуэт проступает сразу и тает, если не остановиться.
    const seen = near ? c.glimpse.level * (1 - smoothstep(speed, c.glimpse.speed[0], c.glimpse.speed[1])) : 0;
    this.glimpse += (seen - this.glimpse) * ease(dt, seen > this.glimpse ? 0.12 : 0.45);
    this.monument.reveal = Math.max(this.shown, this.glimpse);

    if (near && !this.wasNear && this.passes >= c.passes && this.t > this.toldHere + c.passedEvery) {
      this.toldHere = this.t;
      this.hud.log(TEXT.signalHints.passed);
    }
    if (!near && this.wasNear) this.passes++;
    this.wasNear = near;

    const next = c.hintAt[this.hints] ?? c.hintAt[1] + (this.hints - 1) * c.hintEvery;
    if (this.t > next) {
      const lines = TEXT.signalHints;
      const d = this.delta();
      const pitch = pitchOf(this.look);
      const beside = Math.abs(d) < c.lookDeg * relax;
      if (beside && !near) this.hud.log(pitch < c.pitch[0] ? lines.low : lines.high);
      else this.hud.log(lines[near ? 'here' : d > 0 ? 'right' : 'left'][this.hints % 2]);
      this.hints++;
    }
    if (this.shown >= 1) this.go(3);
  }

  /** Подсказки каждые 40 секунд, через две минуты строка «Пропустить». */
  private guide(lines: string[], piece: number, time: number, skip: () => void) {
    const first = this.scene === 4 && piece === 0;
    if (this.hints < 2 && time > (first ? CFG.hints.first[this.hints] : CFG.hints.every * (this.hints + 1))) {
      this.hints++;
      this.toldAt = time;
      this.hud.log(lines[this.hints]);
    } else if (this.hints === 2 && time > CFG.hints.skipAt) {
      this.hints++;
      this.hud.skip(TEXT.skip, skip);
    }
    if (this.hints < 3) return;
    const p = this.monument.piecePosition(piece, this.tmp).project(this.cam);
    if (p.z > 1) this.hud.skipAt(this.delta() > 0 ? innerWidth : 0, innerHeight * 0.5);
    else this.hud.skipAt((p.x * 0.5 + 0.5) * innerWidth, (0.5 - p.y * 0.5) * innerHeight);
  }

  private colors(dt: number) {
    const c = CFG.color;
    const u = this.backdrop.u;
    this.phaseT += dt;
    const i = this.step;

    if (this.phase === 'seek') {
      const armed = this.phaseT > c.armAfter;
      this.vision.target = armed ? i : -1;
      const ok = armed && !this.vision.closed && this.vision.fraction >= c.minFraction;
      this.hold = clamp(this.hold + (ok ? dt / c.holdTime : -dt / 1.2), 0, 1);
      const css = (rgb: number[]) => `rgb(${rgb.map((v) => Math.round(v * 255)).join(' ')})`;
      // Искатель чуть светлее краски: тонкая линия иначе темнеет на фоне.
      const want = c.ranges[i].fallback.map((v) => lerp(v, 1, 0.22));
      this.hud.ring(armed ? this.hold : null, css(enrich(this.vision.color)), css(want));
      this.guide(TEXT.pieces[i], i, this.phaseT, () => this.take(c.ranges[i].fallback));
      if (this.hold >= 1) this.take(enrich(this.vision.color));
    } else if (this.phase === 'drain') {
      this.hold = Math.max(0, this.hold - dt * 1.5);
      const k = this.phaseT / c.drainTime;
      u.drain.value = smoothstep(k, 0, 0.3) * (1 - smoothstep(k, 0.86, 1));
      u.drainPull.value = clamp(k * 1.15, 0, 1);
      if (k >= 1) {
        u.drain.value = u.drainPull.value = 0;
        this.phase = 'return';
        this.phaseT = 0;
        if (this.offAngle() > 24) this.hud.log(TEXT.taken);
      }
    } else if (this.phase === 'return') {
      if (this.offAngle() < 24 || this.phaseT > c.returnTimeout) {
        this.phase = 'fill';
        this.phaseT = 0;
        this.sound.fill();
      }
    } else if (this.phase === 'fill') {
      const k = this.phaseT / c.fillTime;
      this.monument.setFill(i, smoothstep(k, 0, 1));
      this.monument.spin = lerp(SPIN[i], SPIN[i + 1], clamp(k, 0, 1));
      if (k >= 1.35) {
        if (i === COLORS - 1) {
          this.phase = 'axis';
          this.phaseT = 0;
          this.monument.waiting = -1;
          this.sound.fill();
        } else this.beginColor(i + 1);
      }
    } else {
      const k = this.phaseT / c.axisTime;
      this.monument.ink = smoothstep(k, 0, 1);
      if (k >= 1.35) {
        this.humMute = 1.2;
        this.go(5);
      }
    }
  }

  private dark(dt: number): number {
    const c = CFG.dark;
    const covered = this.forced || (this.vision.closed && this.t > c.armAfter);
    if (!this.darkDone) {
      if (covered) {
        this.hud.skip(null);
        this.darkCount += dt;
        if (this.darkCount >= c.holdTime) this.finishDark();
      } else {
        this.darkCount = 0;
        this.guide(TEXT.dark, 3, this.t, () => (this.forced = true));
      }
      return covered ? 1 : 0;
    }
    this.doneT += dt;
    if (this.doneT > c.silence) this.hud.center(TEXT.allowed);
    const wait = this.doneT - c.silence;
    const opened = !this.vision.closed && !this.forced;
    if ((opened && wait > 0.9) || (this.forced && wait > 2.5) || wait > c.openTimeout) this.go(6);
    return 1;
  }

  /** Чёрный квадрат: сцену ведут три касания. */
  private touches(dt: number) {
    const c = CFG.square;
    const s = this.square;
    this.monument.fold = clamp(this.t / c.foldTime, 0, 1);
    if (this.monument.fold >= 1) this.monument.reveal = 0;
    s.alpha = smoothstep(this.t, 0.1, 1.5);
    this.rungT += this.rung ? dt : 0;

    if (this.rung === 3) this.finale();
    else {
      s.size = lerp(0.35, 1, smoothstep(this.t, 0.1, c.foldTime));
      this.await(dt);
      if (this.rung === 1) {
        s.open = smoothstep(this.rungT, 0.1, 2.4);
        const fresh = !this.planes.group.visible;
        if (this.rungT > 0.9) {
          this.planes.group.visible = true;
          this.planes.look(this.eye, this.cam.aspect, 1, yawOf(this.look), dt, 0, fresh, 1.4);
        }
      } else if (this.rung === 2) s.open = 1;
    }
  }

  /** Квадрат ждёт: дыхание и подсказки. */
  private await(dt: number) {
    const c = CFG.square;
    const inView = this.offAngle() < c.viewDeg;
    this.lost = inView ? 0 : this.lost + dt;
    if (this.lost > c.hintAfter) {
      this.lost = -20;
      this.hud.log(this.delta() > 0 ? TEXT.squareRight : TEXT.squareLeft);
    }
    if (this.ready && inView) this.waited += dt;
    if (this.hints < 2 && this.waited > c.waitAt[this.hints + 1]) this.hud.log(TEXT.squareWaits[this.hints++]);
    const deep = this.ready ? (this.waited > c.waitAt[0] ? c.breathStrong : c.breath) : 0;
    this.breath += (deep - this.breath) * ease(dt, deep ? 1.5 : 0.2);
    this.square.breath = this.breath * Math.sin(this.sound.music.phase(c.breathBars[this.rung]) * Math.PI * 2);
  }

  /** После третьего касания: такт тишины, весь экран, возвращение, полёт. */
  private finale() {
    const c = CFG.square;
    const s = this.square;
    const t = this.rungT;
    s.breath = 0;
    if (t < FREEZE) {
      s.open = 1 - smoothstep(t, 0.2, 0.75);
      if (t > 0.6 && !this.popped) {
        this.popped = true;
        this.sound.pop();
      }
      return;
    }
    if (t < FLIGHT) {
      s.open = 2;
      s.world = smoothstep(t, FREEZE, FREEZE + c.spread) * (1 - smoothstep(t, BACK, FLIGHT));
      this.hide = clamp(s.world * 3, 0, 1);
      this.planes.group.visible = true;
      if (t < BACK) this.planes.look(this.eye, this.cam.aspect, this.cam.aspect, yawOf(this.look), t - this.sampled, s.core / 2, !this.spread, 0.15);
      this.sampled = t;
      this.spread = true;
      return;
    }
    if (s.field) {
      s.world = this.hide = 0;
      s.field = false;
      this.planes.clear();
    }
    // Размер убывает в одно и то же число раз за секунду: так удаляется тяжёлый предмет.
    const k = clamp((t - FLIGHT) / c.flyTime, 0, 1);
    s.size = Math.exp(-5.2 * k ** 1.25);
    s.lock = smoothstep(k, 0.45, 1);
    if (k >= 1) this.go(7);
  }

  private end(dt: number) {
    if (this.prized) return this.prize.update(dt, this.sound.music.phase(CFG.square.breathBars[0]));
    if (this.t < CFG.prizeAfter) return;
    this.prized = true;
    const css = this.monument.parts.map((p) => {
      const c = p.u.color.value;
      return `rgb(${[c.r, c.g, c.b].map((v) => Math.round(v * 255)).join(' ')})`;
    });
    this.onPassed();
    this.prize.show(css, (poke) => {
      this.haptics.tap(SLAB);
      this.sound.metal.strike(SLAB, poke[0] + 0.5, true);
    }, (square, poke) => {
      // Звук третьего касания: металл, потом глухой удар.
      setTimeout(() => this.sound.pop(), 600);
      this.leave(square, poke);
    }, () => this.sound.tick());
  }

  /** К созданию артов: музыка гаснет. Без квадрата: из отладки. */
  leave(square: DOMRect | null = null, poke: [number, number] = [0, 0]) {
    if (this.leaving) return;
    this.leaving = true;
    this.sound.music.override = null;
    this.sound.music.solo.clear();
    this.sound.farewell();
    this.onNext(square, poke);
  }

  private draw(dt: number) {
    const u = this.backdrop.u;
    const target = this.scene === 7 || this.scene < 4 ? 0 : Math.min(this.step, COLORS) / COLORS;
    this.world01 += (target - this.world01) * ease(dt, 1.6);
    this.backdrop.age(dt);
    u.time.value = this.time;
    u.px.value = this.ratio;
    u.cool.value = this.world01 * 0.6;
    u.grit.value = this.world01;

    const facing = this.offAngle() < 80;
    const p = dirFrom(this.yaw, CFG.object.elevation, this.tmp).multiplyScalar(60).project(this.cam);
    const spot = u.spot.value as Vector2;
    if (facing) spot.set((p.x * this.cam.aspect) / 2, p.y / 2);
    const air = this.scene === 2 ? 1 - this.shown * 0.8 + this.glimpse * 1.6 : this.scene >= 3 && this.scene < 6 ? 0.2 : 0;
    u.haze.value += ((facing ? air : 0) - u.haze.value) * ease(dt, this.scene === 2 ? 0.25 : 0.6);
    if (facing) u.drainDir.value.copy(spot).normalize();
    else u.drainDir.value.set(this.delta() > 0 ? 0.95 : -0.95, 0.3);

    this.monument.update(dt, this.time, this.ratio, this.world01);
    this.square.update(dt, this.time, this.ratio, this.cam, this.hFov(), innerHeight);
    this.planes.update(dt, Math.sqrt(this.square.box.x * this.square.box.y), this.time);
    // Под плоскостями на весь экран камеры не видно.
    this.backdrop.mesh.visible = this.square.world < 1;
    // Под последней страницей рисовать нечего.
    if (!this.prized || this.t < CFG.prizeAfter + 4) this.gl.render(this.world, this.cam);

    const level = this.scene >= 2 && this.scene < 7 ? this.facing() * this.hum : null;
    this.hud.ruler(yawOf(this.look), level);
  }

  /** Что сейчас должна играть музыка. */
  private music(counting: boolean): MusicState {
    const { scene, phase } = this;
    const painted = phase === 'fill' || phase === 'axis';
    let stage: Stage = 'off';
    // Тема доигрывает под темноту. Из отладки, без страницы, играть нечего.
    if (this.leaving) stage = this.prized ? 'page' : 'off';
    else if (scene === 1) stage = 'calib';
    else if (scene === 2) stage = 'signal';
    else if (scene === 3) stage = 'object';
    else if (scene === 4) stage = 'color';
    else if (scene === 5) stage = counting ? 'under' : this.darkDone ? 'hush' : 'color';
    else if (scene === 6) stage = !this.rung ? 'hush' : this.rung === 3 && this.rungT > FLIGHT + CFG.square.flyTime - CFG.square.leaveBefore ? 'leave' : 'finale';
    else if (scene === 7) stage = this.prized ? 'page' : this.t > CFG.prizeAfter - CFG.music.dawn ? 'dawn' : 'leave';
    return {
      stage,
      // Голос вступает, когда деталь начинает краситься.
      colors: scene === 4 ? this.step + (painted ? 1 : 0) : 4,
      seek: scene === 4 && !painted ? this.step : -1,
      fill: phase === 'seek' ? this.hold : 1,
      still: this.orient.speed < CFG.signal.stillSpeed,
      jerk: this.orient.speed > CFG.signal.meltSpeed,
      slide: this.darkCount / CFG.dark.holdTime,
      // Аккорд растёт с настоящим появлением, а не с мелькнувшим силуэтом.
      reveal: this.scene === 2 ? this.shown : this.monument.reveal,
      rung: this.rung,
    };
  }

  private listen(dt: number) {
    this.humMute = Math.max(0, this.humMute - dt);
    const quiet = this.scene === 5 && this.darkDone;
    let hum = 0;
    if (this.scene >= 2 && this.scene <= 5) hum = quiet || this.humMute > 0 ? 0 : 1;
    // Чёрный квадрат сначала молчит, потом тихо гудит. С полётом гул уходит.
    if (this.scene === 6) {
      if (!this.rung) hum = this.ready ? 0.55 * CFG.music.hushHum : 0;
      else if (this.rung < 3 || this.rungT > FREEZE) hum = 0.55 * this.square.size;
    }
    if (this.scene === 2) hum *= clamp(this.t / 4, 0, 1);
    this.hum += (hum - this.hum) * ease(dt, hum ? 0.8 : 0.1);
    const counting = this.scene === 5 && this.darkCount > 0 && !this.darkDone;
    const s: SoundState = {
      pan: this.pan(),
      facing: this.facing(),
      hum: this.hum,
      lift: this.scene === 6 && this.rung ? CFG.music.lift[this.rung - 1] : 0,
      noise: this.scene < 3 ? 1 : 0,
      under: counting || quiet ? 1 : 0,
      mass: counting ? this.darkCount / CFG.dark.holdTime : -1,
      music: this.music(counting),
    };
    this.sound.update(s, dt);
    if (this.sound.music.turned(yawOf(this.look))) this.sound.click();
  }
}
