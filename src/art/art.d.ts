import type { Sound } from '../audio';
import type { Hud } from '../hud';
import type { Eye } from '../input/camera';
import type { Orientation } from '../input/orientation';

export interface ArtParts {
  hud: Hud;
  /** Звуковой движок вступления: общий AudioContext и щелчки журнала. */
  sound: Sound;
  /** Нет, если вместо камеры фото. */
  eye?: Eye;
  orientation: Orientation;
  /** Мышь и клавиши вместо пальцев и датчиков. */
  desktop: boolean;
  debug: boolean;
  /** Подсказки жестов начать заново. */
  hints: boolean;
  /** ?spirits: '0' без жителей арта, имя зовёт одного по кругу, 'all' всех сразу. */
  spirits?: string | null;
  /** Фото вместо камеры (?photo). */
  photo?: ImageBitmap;
  /** Арт с фото закрыт: выбрать другое. */
  pick?: (note?: string) => void;
}
/** Создание артов. Бросает ошибку, если нет WebGL. */
export function createArt(parts: ArtParts): { start(photo?: ImageBitmap, dark?: boolean): void; readonly state: string };
