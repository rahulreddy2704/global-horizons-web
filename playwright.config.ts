import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Port 4322, not Astro's default 4321: another local app may already hold 4321, and reusing it would test the wrong site.
  use: { baseURL: 'http://localhost:4322' },
  webServer: { command: 'npm run build && npm run preview -- --port 4322', url: 'http://localhost:4322', reuseExistingServer: false, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
