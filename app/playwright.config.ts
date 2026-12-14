import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  webServer: { command: 'npm run build && npm run preview -- --port 4173', port: 4173, reuseExistingServer: true },
  use: { baseURL: 'http://localhost:4173' },
  projects: [{ name: 'phone', use: { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true } }, { name: 'desktop', use: { viewport: { width: 1280, height: 720 } } }],
});
