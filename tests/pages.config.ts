import { defineConfig } from '@playwright/test';

const publicUrl = process.env.PAGES_URL;
const root = process.env.PAGES_PREVIEW_ROOT;
const localUrl = 'http://127.0.0.1:4174/geppysandbox/';

if (!publicUrl && !root) throw new Error('Set PAGES_PREVIEW_ROOT for local testing.');

export default defineConfig({
  testMatch: 'pages.browser.test.ts',
  use: {
    baseURL: publicUrl || localUrl,
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  webServer: publicUrl ? undefined : {
    command: 'python3 -m http.server 4174 --bind 127.0.0.1',
    cwd: root,
    url: localUrl,
  },
});
