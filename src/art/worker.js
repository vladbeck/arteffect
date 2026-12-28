import { compose } from './compose.js';

onmessage = ({ data: { id, image } }) => {
  const t = performance.now();
  try {
    postMessage({ id, ...compose(image), ms: performance.now() - t });
  } catch (e) {
    postMessage({ id, error: String(e) });
  }
};
