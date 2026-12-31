import '@fontsource/pt-mono/latin-400.css';
import '@fontsource/pt-mono/cyrillic-400.css';
import './style.css';
import { createArt } from './art/art.js';
import { photoPicker } from './art/photo';
import { Sound } from './audio';
import { enter, prepareEnter } from './enter';
import { mountDebug } from './debug';
import { Game } from './game';
import { Hud } from './hud';
import { PhoneEye, type CameraError, type Eye } from './input/camera';
import { Orientation } from './input/orientation';
import { TEXT } from './texts';
import { apple, fromIcon } from './util';

const params = new URLSearchParams(location.search);
const debug = params.get('debug') === '1';
/** Компьютер без сенсорного экрана: мышь и нарисованный двор. */
const desktop = params.get('test') === '1' || (navigator.maxTouchPoints === 0 && matchMedia('(pointer: fine)').matches);
/** Вступление пройдено: со старта сразу к созданию. */
const PASSED = 'arteffect-intro';
/** ?art: ссылка сразу к созданию. Телефон от неё ничего не запоминает: по обычному адресу вступление останется. */
const passed = () => {
  if (params.has('art')) return true;
  try {
    return localStorage.getItem(PASSED) === '1';
  } catch {
    return false;
  }
};
const pass = () => {
  try {
    localStorage.setItem(PASSED, '1');
  } catch {
    /* память закрыта: в следующий раз снова вступление */
  }
};
/** Телефон, который в беззвучном режиме может заглушить игру. */
const silentRisk = !desktop && !('audioSession' in navigator);

const entry = document.getElementById('entry')!;
const canvas = document.getElementById('view') as HTMLCanvasElement;
document.getElementById('turn')!.textContent = TEXT.turn;

const el = (tag: string, className: string, text: string) => {
  const e = document.createElement(tag);
  e.className = className;
  e.textContent = text;
  return e;
};

/** Четыре детали объекта: пустые контуры, цвет им даст игрок. */
function outlines() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'shapes');
  svg.setAttribute('viewBox', '44 0 234 286');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of [
    'M206 12 L262 118 L122 106 Z',
    'M116 145 L258 131 L263 189 L133 202 Z',
    'M54 98 L76 92 L126 254 L104 260 Z',
    'M154 274 A52 52 0 0 1 254 246 Z',
  ]) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    svg.append(p);
  }
  return svg;
}

function drawEntry(fault?: keyof typeof TEXT.errors) {
  const title = el('h1', '', TEXT.title);
  const subtitle = el('p', 'subtitle', TEXT.subtitle);
  title.lang = subtitle.lang = 'en';
  const text = fault
    ? [el('p', 'fault', TEXT.errors[fault])]
    : [...TEXT.entry, ...(silentRisk ? [TEXT.soundOn] : [])].map((t) => el('p', '', t));
  const start = el('button', 'line start', fault ? TEXT.errors.retry : TEXT.start) as HTMLButtonElement;
  start.addEventListener('click', () => {
    if (fault) location.reload();
    else void begin(start, !passed());
  });
  entry.replaceChildren(title, subtitle, outlines(), ...text, start, el('p', 'small', TEXT.privacy));
  if (fault || !passed()) return;
  const replay = el('button', 'line replay', TEXT.replay) as HTMLButtonElement;
  replay.addEventListener('click', () => void begin(replay, true));
  entry.append(replay);
}

async function begin(button: HTMLButtonElement, intro: boolean) {
  // Всё, чему нужен жест, вызываем до первого await.
  const orientation = new Orientation();
  const motion = desktop ? null : orientation.requestPermission();
  const sound = new Sound();
  if (!desktop && !apple && !fromIcon) void document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
  for (const b of entry.querySelectorAll('button')) b.disabled = true;
  button.textContent = TEXT.starting;

  let game: Game | null = null;
  const fail = (reason: keyof typeof TEXT.errors) => {
    sound.close();
    game?.stop();
    entry.hidden = false;
    entry.classList.remove('gone');
    // Тексты отказа отсылают к значку у адреса: он должен быть виден.
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    drawEntry(reason);
  };

  let eye: Eye;
  if (motion) {
    if (!window.isSecureContext) return fail('insecure');
    if ((await motion) !== 'granted') return fail('motionDenied');
    try {
      eye = await PhoneEye.open();
    } catch (e) {
      return fail(e as CameraError);
    }
    if ((await orientation.listen()) !== 'ok') return fail('motionMissing');
  } else {
    const { TestYard } = await import('./input/testYard');
    eye = new TestYard();
    orientation.useMouse(canvas);
  }

  const hud = new Hud();
  hud.onTick = () => sound.tick();
  /** Камера, датчики и звук уже включены, меняется только сцена. */
  const create = (dark: boolean) => {
    const art = createArt({ hud, sound, eye, orientation, desktop, debug, hints: params.has('hints'), spirits: params.get('spirits') });
    game?.stop();
    document.getElementById('debug')?.remove();
    canvas.hidden = true;
    art.start(undefined, dark);
  };
  try {
    if (intro) {
      game = new Game(canvas, eye, orientation, sound, hud);
      game.onPassed = () => {
        pass();
        prepareEnter();
      };
      game.onNext = (square, poke) =>
        enter(square, poke, () => {
          try {
            create(true);
            return true;
          } catch {
            fail('graphics');
            return false;
          }
        });
      game.start();
    } else create(false);
  } catch {
    return fail('graphics');
  }
  void keepAwake();
  entry.classList.add('gone');
  setTimeout(() => (entry.hidden = true), 1500);
  if (!game) return;
  if (debug) mountDebug(game, eye);
  if (debug || desktop) Object.assign(window, { ostatok: { game, orientation, eye, record: () => import('./record'), score: () => import('./score') } });
}

/** Экран не должен гаснуть, пока игрок просто смотрит. */
async function keepAwake() {
  const ask = () => navigator.wakeLock?.request('screen').catch(() => {});
  await ask();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void ask();
  });
}

/** Компьютер, ?photo: создание по своему фото, без вступления и двора. */
function fromPhoto() {
  let art: ReturnType<typeof createArt> | null = null;
  const pick = photoPicker(entry, (photo) => {
    if (!art) {
      const sound = new Sound();
      const hud = new Hud();
      hud.onTick = () => sound.tick();
      art = createArt({ hud, sound, orientation: new Orientation(), desktop, debug, hints: params.has('hints'), spirits: params.get('spirits'), photo, pick });
      canvas.hidden = true;
    }
    art.start(photo);
  });
}

if (desktop && params.has('photo')) fromPhoto();
else drawEntry();
