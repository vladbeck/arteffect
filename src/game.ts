import { PerspectiveCamera, Quaternion, Scene, Vector2, Vector3, WebGLRenderer } from 'three';
import type { Sound, SoundState } from './audio';
import { CFG } from './config';
import { Hud } from './hud';
import { Haptics } from './haptics';
import type { MusicState, Stage } from './music';
import type { Eye } from './input/camera';
import type { Orientation } from './input/orientation';
import { Touch, type Touchable } from './input/touch';
import { Prize } from './prize';
import { TEXT } from './texts';
import { clamp, degToRad, dirFrom, ease, forwardOf, lerp, radToDeg, smoothstep, wrapDeg, yawOf } from './util';
import { enrich, Vision } from './vision';
import { Backdrop } from './world/backdrop';
import { Memory } from './world/memory';
import { Monument } from './world/monument';
import { Figure, Square } from './world/square';

export const SCENES = ['вход', 'калибровка', 'сигнал', 'объект', 'цвета', 'темнота', 'квадрат', 'конец'];
type Phase = 'seek' | 'drain' | 'return' | 'fill';
const COLORS = CFG.color.ranges.length;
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
  darkCount = 0;
  darkDone = false;
  timeScale = 1;
  fps = 60;

  readonly hud = new Hud();
  readonly vision = new Vision();
  readonly memory = new Memory();
  readonly monument = new Monument();
  readonly square = new Square();
  readonly figure = new Figure();
  readonly haptics = new Haptics(COLORS);
  /** Вызывается при переходе между сценами. */
  onScene = (_n: number) => {};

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
  private spot = { yaw: 0, elevation: 0 };
  private forced = false;
  private doneT = 0;
  private black = 0;
  private world01 = 0;
  private humMute = 0;
  private hum = 0;
  private watched = 0;
  private away = 0;
  private seen = 0;
  private closing = -1;
  private popped = false;
  private prized = false;
  private readonly prize = new Prize();
  private readonly touch: Touch;
  /** Чья нота тянется под пальцем: -1 ничья. */
  private singing = -1;
  private lost = 0;
  private slow = 0;
  private ratio: number;
  /** Видео отстаёт от датчиков, поэтому снимку нужен чуть более старый поворот. */
  private trail: { t: number; q: Quaternion }[] = [];
  private last = 0;
  private readonly look = new Vector3();
  private readonly tmp = new Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    private readonly eye: Eye & { past?: boolean },
    private readonly orient: Orientation,
    readonly sound: Sound,
  ) {
    this.gl = new WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
    this.ratio = Math.min(devicePixelRatio, CFG.maxPixelRatio);
    this.world.add(this.backdrop.mesh, this.monument.group, this.memory.group, this.square.group, this.figure.group);
    this.touch = new Touch(this, canvas, orient.byMouse);
    this.hud.onTick = () => this.sound.tick();
    this.resize();
    addEventListener('resize', () => this.resize());
  }

  private resize() {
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
        this.watched = this.away = this.seen = this.lost = 0;
        this.closing = -1;
        this.popped = false;
        this.monument.waiting = -1;
        this.square.place(this.spot.yaw, this.spot.elevation);
        this.monument.place(this.spot.yaw, this.spot.elevation);
        this.square.group.visible = true;
        this.square.open = this.square.alpha = 0;
        this.square.size = 1;
        this.figure.setPose(0, this.spot.yaw);
        this.hud.clear();
        break;
      case 7:
        this.square.group.visible = this.figure.group.visible = this.memory.group.visible = false;
        this.monument.reveal = 0;
        this.hud.log(TEXT.endPlace, 1.6, 3);
        this.hud.log(TEXT.endTime(this.calibrated), 3.2, 3);
        this.hud.log(TEXT.endWatchers, 5, 3);
        break;
    }
    this.onScene(n);
  }

  /** Приводит мир в состояние, с которого может начаться сцена n (для отладочных переходов). */
  private prepare(n: number) {
    if (n >= 2 && !this.calibrated) this.finishCalibration();
    if (n >= 2) this.square.group.visible = this.figure.group.visible = this.memory.group.visible = false;
    if (n === 2) this.monument.reveal = 0;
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
    if (n === 6 && !this.darkDone) this.finishDark();
    if (n !== 5) this.vision.target = -1;
    this.backdrop.u.drain.value = 0;
  }

  private reset() {
    this.memory.clear();
    this.monument.reset();
    this.calibrated = '';
    this.step = 0;
    this.hold = 0;
    this.darkDone = false;
    this.eye.past = true;
    this.square.group.visible = this.figure.group.visible = false;
    this.hud.clear();
  }

  private finishCalibration() {
    this.memory.offer(this.eye, this.orient.q, 0, true);
    const now = new Date();
    this.calibrated = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    // Объект встаёт с той стороны, которую игрок осмотрел лучше.
    const s = CFG.object.side;
    this.side = this.memory.coverage(-s, 30) > this.memory.coverage(s, 30) ? -1 : 1;
    this.yaw = s * this.side;
    this.monument.place(this.yaw, CFG.object.elevation);
  }

  private beginColor(i: number) {
    this.step = i;
    this.phase = 'seek';
    this.phaseT = 0;
    this.hold = 0;
    this.hints = 0;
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
    if (!this.memory.frames.length) this.memory.offer(this.eye, this.orient.q, 0, true);
    this.spot = this.memory.bestSpot(this.yaw, CFG.square.elevation, dirFrom(this.yaw, CFG.square.elevation, this.tmp));
    this.memory.build(dirFrom(this.spot.yaw, this.spot.elevation, this.tmp));
  }

  // ---------- касание ----------

  /** Фигуры отвечают, пока объект виден и цел. */
  private get touchable() {
    return this.scene < 6 && this.monument.reveal > 0.5 && this.monument.fold === 0 && this.black < 0.5;
  }
  /** Деталь уже красится или окрашена: у неё есть голос. */
  private voiced(piece: number) {
    return this.monument.parts[piece].u.fill.value > 0;
  }

  press(x: number, y: number) {
    if (this.prized || this.black >= 0.5) return -1;
    const hit = this.touchable ? this.monument.hit(x, y, this.cam, innerWidth, innerHeight) : null;
    if (!hit) {
      this.backdrop.ripple(x / innerWidth, y / innerHeight);
      return -1;
    }
    this.monument.push(hit);
    this.monument.lean(hit.piece, hit);
    this.haptics.tap(hit.piece);
    if (this.voiced(hit.piece)) {
      this.sound.click();
      this.sound.music.touch(hit.piece, hit.along);
    } else this.sound.knock();
    return hit.piece;
  }
  under(piece: number, x: number, y: number) {
    return this.touchable && this.monument.covers(piece, x, y, this.cam, innerWidth, innerHeight, CFG.touch.stray);
  }
  linger(piece: number, x: number, y: number) {
    if (this.singing >= 0 || !this.voiced(piece)) return false;
    const { along } = this.monument.where(piece, x, y, this.cam, innerWidth, innerHeight);
    if (this.sound.music.hold(piece, along)) this.singing = piece;
    return this.singing === piece;
  }
  lift(piece: number, held: boolean) {
    this.monument.lean(piece, null);
    if (!held) return;
    this.sound.music.release();
    this.singing = -1;
  }

  /** Переключатели вибрации идут за фигурами. Под пальцем стоят на месте. */
  private followPads() {
    if (!this.haptics.follows || this.touch.active) return;
    for (let i = 0; i < COLORS; i++)
      this.haptics.place(i, this.touchable ? this.monument.area(i, this.cam, innerWidth, innerHeight) : null);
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

    this.trail.push({ t: this.time, q: this.orient.q.clone() });
    while (this.trail.length > 1 && this.trail[1].t <= this.time - this.eye.lag) this.trail.shift();

    this.vision.update(this.eye, this.cam.aspect, dt);
    if (!this.vision.closed) this.monument.setTone(this.vision.average, dt);

    let blackTo = 0;
    if (this.scene === 1) this.calibration();
    else if (this.scene === 2) this.signal(dt);
    else if (this.scene === 3) {
      if (this.t > CFG.objectScene.duration) this.go(4);
    } else if (this.scene === 4) this.colors(dt);
    else if (this.scene === 5) blackTo = this.dark(dt);
    else if (this.scene === 6) this.window(dt);
    else if (this.scene === 7) this.end();

    // Пока видна только камера, память продолжает добирать новые направления.
    if (this.scene === 2 && this.monument.reveal < 0.02 && !this.vision.closed) this.remember();

    this.black += (blackTo - this.black) * ease(dt, blackTo > this.black ? 0.12 : 0.45);
    if (Math.abs(this.black - blackTo) < 0.004) this.black = blackTo;
    this.hud.black(this.black);

    this.touch.update();
    this.draw(dt);
    this.followPads();
    this.listen(dt);
    this.hud.update(dt);
  }

  private remember() {
    return this.memory.offer(this.eye, this.trail[0].q, this.orient.speed);
  }

  private hFov() {
    return 2 * radToDeg(Math.atan(Math.tan(degToRad(this.cam.fov / 2)) * this.cam.aspect));
  }
  private targetYaw() {
    return this.scene >= 6 ? this.spot.yaw : this.yaw;
  }
  private delta() {
    return wrapDeg(this.targetYaw() - yawOf(this.look));
  }
  /** Угол между взглядом и объектом. */
  private offAngle() {
    const e = this.scene >= 6 ? this.spot.elevation : CFG.object.elevation;
    return radToDeg(this.look.angleTo(dirFrom(this.targetYaw(), e, this.tmp)));
  }
  private pan() {
    return Math.sin(degToRad(this.delta()));
  }
  private facing() {
    return clamp((1 + Math.cos(degToRad(this.offAngle()))) / 2, 0, 1) ** 3;
  }

  private calibration() {
    const c = CFG.calibration;
    if (this.t > 0.6) this.remember();
    const seen = this.memory.frames.length / c.targetFrames;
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
    const m = this.monument;
    if (this.orient.speed > c.meltSpeed) m.reveal -= dt * 1.4;
    else if (near && this.orient.speed < c.stillSpeed * relax) m.reveal += dt / c.revealTime;
    else m.reveal -= dt * (near ? 0.1 : 0.35);
    m.reveal = clamp(m.reveal, 0, 1);

    if (this.hints < 2 && this.t > c.hintAt[this.hints]) {
      const d = this.delta();
      const where = near ? 'here' : d > 0 ? 'right' : 'left';
      this.hud.log(TEXT.signalHints[where][this.hints++]);
    }
    if (m.reveal >= 1) this.go(3);
  }

  /** Подсказки каждые 40 секунд, через две минуты строка «Пропустить». */
  private guide(lines: string[], piece: number, time: number, skip: () => void) {
    if (this.hints < 2 && time > CFG.hints.every * (this.hints + 1)) {
      this.hints++;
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
      this.hud.ring(armed ? this.hold : null);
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
    } else {
      const k = this.phaseT / c.fillTime;
      this.monument.setFill(i, smoothstep(k, 0, 1));
      this.monument.spin = lerp(SPIN[i], SPIN[i + 1], clamp(k, 0, 1));
      if (k >= 1.35) {
        this.step = i + 1;
        if (i === COLORS - 1) {
          this.humMute = 1.2;
          this.eye.past = false;
          this.go(5);
        } else this.beginColor(i + 1);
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
    this.memory.upload(this.gl);
    this.doneT += dt;
    if (this.doneT > c.silence) this.hud.center(TEXT.allowed);
    const wait = this.doneT - c.silence;
    const opened = !this.vision.closed && !this.forced;
    if ((opened && wait > 0.9) || (this.forced && wait > 2.5) || wait > c.openTimeout) this.go(6);
    return 1;
  }

  private window(dt: number) {
    const c = CFG.square;
    const s = this.square;
    const off = this.offAngle();
    const inView = off < c.awayDeg * 0.75;
    this.monument.fold = clamp(this.t / c.foldTime, 0, 1);
    if (this.monument.fold >= 1) this.monument.reveal = 0;

    if (this.closing < 0) {
      s.alpha = smoothstep(this.t, 0.1, 1.5);
      s.size = lerp(0.35, 1, smoothstep(this.t, 0.1, c.foldTime));
      // Окно не откроется, пока на квадрат не посмотрят.
      if (this.watched > 0 || inView) this.watched += this.t > c.openAt ? dt * (inView ? 1 : 0.25) : 0;
      s.open = smoothstep(this.watched, 0, c.openTime);

      this.lost = inView ? 0 : this.lost + dt;
      if (this.lost > c.hintAfter) {
        this.lost = -20;
        this.hud.log(this.delta() > 0 ? TEXT.squareRight : TEXT.squareLeft);
      }
      if (inView && s.open > 0.6) this.seen += dt;
      this.away = off > c.awayDeg ? this.away + dt : 0;
      if (this.away > c.awayTime && this.seen > 1.2 && this.figure.pose < c.maxChanges) {
        this.seen = 0;
        this.figure.setPose(this.figure.pose + 1, this.spot.yaw);
      }
      if (this.watched > c.openTime + c.watchTime || this.t > c.maxTime) {
        this.closing = 0;
        this.sound.shut();
        this.hud.clear();
      }
    } else {
      this.closing += dt;
      const k = this.closing / c.closeTime;
      s.open = Math.min(s.open, 1 - smoothstep(k, 0, 0.45));
      s.size = lerp(1, 0.02, smoothstep(k, 0.1, 0.8));
      if (k >= 1.15 && !this.popped) {
        this.popped = true;
        s.alpha = 0;
        this.sound.pop();
      }
      if (k >= 1.7) this.go(7);
    }
    this.memory.group.visible = this.figure.group.visible = s.open > 0;
  }

  private end() {
    if (this.t < CFG.prizeAfter || this.prized) return;
    this.prized = true;
    const css = this.monument.parts.map((p) => {
      const c = p.u.color.value;
      return `rgb(${[c.r, c.g, c.b].map((v) => Math.round(v * 255)).join(' ')})`;
    });
    this.prize.show(css, () => this.go(1));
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
    const p = dirFrom(this.targetYaw(), CFG.object.elevation, this.tmp).multiplyScalar(60).project(this.cam);
    const spot = u.spot.value as Vector2;
    if (facing) spot.set((p.x * this.cam.aspect) / 2, p.y / 2);
    const air = this.scene === 2 ? 1 - this.monument.reveal * 0.8 : this.scene >= 3 && this.scene < 6 ? 0.2 : 0;
    u.haze.value += ((facing ? air : 0) - u.haze.value) * ease(dt, 0.6);
    if (facing) u.drainDir.value.copy(spot).normalize();
    else u.drainDir.value.set(this.delta() > 0 ? 0.95 : -0.95, 0.3);

    this.monument.update(dt, this.time, this.ratio, this.world01);
    this.memory.update(this.time, this.ratio);
    this.square.update(this.time, this.ratio, this.hFov());
    this.figure.update(this.time, this.ratio);
    // Под последней страницей рисовать нечего.
    if (!this.prized || this.t < CFG.prizeAfter + 4) this.gl.render(this.world, this.cam);

    const level = this.scene >= 2 && this.scene < 7 ? this.facing() * this.hum : null;
    this.hud.ruler(yawOf(this.look), level);
  }

  /** Что сейчас должна играть музыка. */
  private music(counting: boolean): MusicState {
    const { scene, phase } = this;
    let stage: Stage = 'off';
    if (scene === 1) stage = 'calib';
    else if (scene === 2) stage = 'signal';
    else if (scene === 3) stage = 'object';
    else if (scene === 4) stage = 'color';
    else if (scene === 5) stage = counting ? 'under' : this.darkDone ? 'hush' : 'color';
    else if (scene === 6) stage = this.closing >= 0 ? 'leave' : this.watched > 0 ? 'finale' : 'hush';
    else if (scene === 7) stage = this.prized ? 'page' : this.t > CFG.prizeAfter - CFG.music.dawn ? 'dawn' : 'leave';
    return {
      stage,
      // Голос вступает, когда деталь начинает краситься.
      colors: scene === 4 ? this.step + (phase === 'fill' ? 1 : 0) : 4,
      seek: scene === 4 && phase !== 'fill' ? this.step : -1,
      fill: phase === 'seek' ? this.hold : 1,
      still: this.orient.speed < CFG.signal.stillSpeed,
      jerk: this.orient.speed > CFG.signal.meltSpeed,
      slide: this.darkCount / CFG.dark.holdTime,
      reveal: this.monument.reveal,
    };
  }

  private listen(dt: number) {
    this.humMute = Math.max(0, this.humMute - dt);
    const quiet = this.scene === 5 && this.darkDone;
    let hum = 0;
    if (this.scene >= 2 && this.scene <= 5) hum = quiet || this.humMute > 0 ? 0 : 1;
    // Пока окно закрыто, у квадрата почти тихо.
    if (this.scene === 6 && !this.popped) hum = 0.55 * (this.watched > 0 ? 1 : CFG.music.hushHum);
    if (this.scene === 2) hum *= clamp(this.t / 4, 0, 1);
    this.hum += (hum - this.hum) * ease(dt, hum ? 0.8 : 0.1);
    const counting = this.scene === 5 && this.darkCount > 0 && !this.darkDone;
    const s: SoundState = {
      pan: this.pan(),
      facing: this.facing(),
      hum: this.hum,
      noise: this.scene < 3 ? 1 : 0,
      under: counting || quiet ? 1 : 0,
      mass: counting ? this.darkCount / CFG.dark.holdTime : -1,
      music: this.music(counting),
    };
    this.sound.update(s, dt);
    if (this.sound.music.turned(yawOf(this.look))) this.sound.click();
  }
}
