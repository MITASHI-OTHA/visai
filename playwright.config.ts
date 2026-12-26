import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3147",
    channel: "chrome",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3147",
    url: "http://127.0.0.1:3147",
  },
});
