import { defineConfig } from '@playwright/test';

const port = process.env.PORTFOLIO_TEST_PORT || '4176';
const baseURL = `http://127.0.0.1:${port}`;

const sizes = [[320, 568], [375, 667], [390, 844], [430, 932],
  [768, 1024], [820, 1180], [1280, 720], [1440, 900], [1920, 1080]];

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : 3,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: sizes.map(([width, height]) => ({
    name: `${width}x${height}`,
    use: { browserName: 'chromium', viewport: { width, height } },
  })),
  webServer: {
    command: `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port ${port} --strictPort --bypass-lock`,
    url: baseURL,
    timeout: 15_000,
  },
});
