import { defineConfig } from 'vite';
import { phone } from './phone.ts';

export default defineConfig(({ mode }) => {
  const forPhone = mode === 'phone';
  return {
    base: './',
    plugins: forPhone ? [phone()] : [],
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 900,
      // Для телефона всё в одном файле и в отдельной папке, чтобы не путать со сборкой для хостинга.
      ...(forPhone && { outDir: 'dist-phone', assetsInlineLimit: 1e7, rolldownOptions: { output: { codeSplitting: false } } }),
    },
  };
});
