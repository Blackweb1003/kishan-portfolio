import { defineConfig, devices } from "playwright/test";

const baseURL = "http://127.0.0.1:3108";
const startPreview = "npm run start -- --hostname 127.0.0.1 --port 3108";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    ...devices["Desktop Chrome"],
    channel: process.env.PLAYWRIGHT_CHANNEL || "chromium",
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: process.env.PLAYWRIGHT_USE_EXISTING_BUILD === "1"
      ? startPreview
      : `npm run build && ${startPreview}`,
    env: { PORTFOLIO_INDEXABLE: "false", PORTFOLIO_SITE_URL: "" },
    url: baseURL,
    timeout: 120_000,
  },
});
