import { defineConfig } from '@playwright/test';

// Cần Supabase local đang chạy (pnpm db:start) và đã `pnpm db:reset` (seed học sinh TEST).
const PORT = 3100;
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: false,
  workers: 1,
  use: { baseURL: `http://localhost:${PORT}`, viewport: { width: 1366, height: 820 } },
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
