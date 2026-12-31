import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

/**
 * Chọn môi trường bằng biến ENV: dev (mặc định) | prod → chọn baseURL tương ứng.
 * Có thể ghi đè baseURL bằng biến BASE_URL (ưu tiên hơn ENV).
 * @see https://playwright.dev/docs/test-configuration
 */
const ENV = (process.env.ENV ?? 'dev').toLowerCase();

const ENV_URLS: Record<string, string> = {
  dev: 'https://ecom-dev.thuchanhtest.com/',
  prod: 'https://ecom.thuchanhtest.com/',
};

if (!ENV_URLS[ENV]) {
  throw new Error(`ENV="${ENV}" không hợp lệ. Chỉ hỗ trợ: ${Object.keys(ENV_URLS).join(' | ')}`);
}

/**
 * An toàn môi trường (xem AGENTS.md → An toàn môi trường DEV và PROD):
 * - PROD mặc định CHỈ chạy test read-only: tiêu đề test phải có tag `@readonly`.
 * - Test tạo/sửa dữ liệu phải gắn tag `@mutating` (bị chặn trên PROD).
 * - Muốn chạy test `@mutating` trên PROD phải có xác nhận và đặt ALLOW_PROD_MUTATION=true.
 */
const IS_PROD = ENV === 'prod';
const ALLOW_PROD_MUTATION = process.env.ALLOW_PROD_MUTATION === 'true';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  // Chặn test có side effect trên PROD (chỉ chạy test có tag @readonly trong tiêu đề).
  grep: IS_PROD && !ALLOW_PROD_MUTATION ? /@readonly/ : undefined,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: process.env.BASE_URL ?? ENV_URLS[ENV],
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Bật khi cần chạy mobile (viewport nhỏ):
    // { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
  ],
});
