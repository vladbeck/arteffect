import '@fontsource/pt-mono/latin-400.css';
import '@fontsource/pt-mono/cyrillic-400.css';
import './style.css';
import { Sound } from './audio';
import { mountDebug } from './debug';
import { Game } from './game';
import { PhoneEye, type CameraError, type Eye } from './input/camera';
import { Orientation } from './input/orientation';
import { TEXT } from './texts';

const params = new URLSearchParams(location.search);
const debug = params.get('debug') === '1';
/** Компьютер без сенсорного экрана: мышь и нарисованный двор. */
const desktop = params.get('test') === '1' || (navigator.maxTouchPoints === 0 && matchMedia('(pointer: fine)').matches);
/** Телефон, который в беззвучном режиме может заглушить игру. */
const silentRisk = !desktop && !('audioSession' in navigator);

/** iPhone и iPad: `standalone` есть только у них. true: игра открыта с иконки. */
const apple = !desktop && 'standalone' in navigator;
const fromIcon = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (apple && !!(navigator as { standalone?: boolean }).standalone);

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
    else void begin(start);
  });
  entry.replaceChildren(title, subtitle, outlines(), ...text, start, ...[...(apple && !fromIcon ? [TEXT.home] : []), TEXT.privacy].map((t) => el('p', 'small', t)));
}

async function begin(button: HTMLButtonElement) {
  // Всё, чему нужен жест, вызываем до первого await.
  const orientation = new Orientation();
  const motion = desktop ? null : orientation.requestPermission();
  const sound = new Sound();
  if (!desktop && !apple && !fromIcon) void document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
  button.disabled = true;
  button.textContent = TEXT.starting;

  const fail = (reason: keyof typeof TEXT.errors) => {
    sound.close();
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

  let game: Game;
  try {
    game = new Game(canvas, eye, orientation, sound);
  } catch {
    return fail('graphics');
  }
  void keepAwake();
  game.start();
  entry.classList.add('gone');
  setTimeout(() => (entry.hidden = true), 1500);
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

drawEntry();
