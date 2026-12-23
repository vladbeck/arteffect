import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  timeout: 200_000,
  fullyParallel: true,
  workers: 4,
  use: {
    actionTimeout: 10_000,
    baseURL: 'http://localhost:4180',
    // Берём установленный Chrome, отдельный браузер не скачивается.
    channel: 'chrome',
    viewport: { width: 390, height: 780 },
    deviceScaleFactor: 2,
    launchOptions: { args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=metal'] },
  },
  webServer: { command: 'npm run build && npx vite preview --port 4180 --strictPort', url: 'http://localhost:4180', reuseExistingServer: false },
});
