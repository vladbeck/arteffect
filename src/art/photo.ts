/** Выбор фото вместо камеры: только для компьютера, ?photo. */
const SAMPLES = ['pagoda', 'cup', 'rocket', 'cat', 'dahlia', 'x-parrot', 'x-cactus', 'x-guitar', 'x-nest', 'x-poppy', 'x-penguin'];

export function photoPicker(entry: HTMLElement, chosen: (photo: ImageBitmap) => void) {
  const note = document.createElement('p');
  note.className = 'fault';
  const samples = document.createElement('div');
  samples.className = 'samples';
  const label = document.createElement('label');
  label.className = 'line start';
  const file = document.createElement('input');
  Object.assign(file, { type: 'file', accept: 'image/*' });
  label.append('Загрузить своё', file);
  entry.replaceChildren(Object.assign(document.createElement('p'), { textContent: 'Выберите фото' }), samples, label, note);
  const use = (b: ImageBitmap) => {
    entry.hidden = true;
    chosen(b);
  };
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    file.value = '';
    if (!f) return;
    try {
      use(await createImageBitmap(f));
    } catch {
      note.textContent = 'Этот файл открыть не удалось.';
    }
  });
  // Примеры лежат только на компьютере автора и в сборку не входят.
  if (import.meta.env.DEV) void (async () => {
    for (const name of SAMPLES) {
      const r = await fetch(`/experiments/suprematism/photos/${name}.jpg`).catch(() => null);
      if (!r?.ok || !r.headers.get('content-type')?.startsWith('image/')) continue;
      const bitmap = await createImageBitmap(await r.blob());
      const b = document.createElement('button');
      const c = document.createElement('canvas');
      c.width = c.height = 120;
      const s = Math.min(bitmap.width, bitmap.height);
      c.getContext('2d')!.drawImage(bitmap, (bitmap.width - s) / 2, (bitmap.height - s) / 2, s, s, 0, 0, 120, 120);
      b.ariaLabel = name.replace('x-', '');
      b.append(c);
      b.addEventListener('click', () => use(bitmap));
      samples.append(b);
    }
  })();
  return (text = '') => {
    note.textContent = text;
    entry.hidden = false;
  };
}
