import { defineConfig } from "@playwright/test";
const dev = !!process.env.VISAI_TEST_DEV;
const url = dev ? "http://127.0.0.1:3100" : "http://127.0.0.1:3147";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  outputDir: dev ? "test-results/dev" : "test-results/prod",
  use: {
    baseURL: url,
    channel: "chrome",
    reducedMotion: "reduce",
  },
  timeout: dev ? 90000 : 30000,
  expect: { timeout: dev ? 30000 : 5000 },
  webServer: dev
    ? undefined
    : {
        command: "npm run start -- -H 127.0.0.1 -p 3147",
        url: "http://127.0.0.1:3147",
      },
});
