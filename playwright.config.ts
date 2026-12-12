import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.TEST_PORT ?? 4322);

export default defineConfig({
  testDir: './tests',
  // Default 4322, not Astro's 4321: another local app may hold 4321 or 4322, and reusing a foreign server would test the wrong site.
  // Set TEST_PORT to run on a free port when 4322 is taken.
  use: { baseURL: `http://localhost:${port}` },
  webServer: { command: `npm run build && npm run preview -- --port ${port} --strictPort`, url: `http://localhost:${port}`, reuseExistingServer: false, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
