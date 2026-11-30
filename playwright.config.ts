import { defineConfig, devices } from '@playwright/test';

/** Webbläsartester mot den byggda webbversionen i dist/. Kör `npm run build:web` först. */
export default defineConfig({
  testDir: './e2e',
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4173', locale: 'sv-SE' },
  projects: [
    { name: 'mobil', use: { ...devices['Pixel 7'] } },
    { name: 'dator', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npx serve -s dist -l 4173 --no-clipboard',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
});
