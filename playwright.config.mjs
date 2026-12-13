import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4187 --strictPort', port: 4187 },
  use: { baseURL: 'http://127.0.0.1:4187', channel: process.env.CI ? undefined : 'chrome' },
});
