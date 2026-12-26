import { defineConfig, devices } from "@playwright/test";

// Tests run against the static export, the same files a host would serve.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  use: { baseURL: "http://127.0.0.1:4173", channel: "chrome", trace: "off" },
  webServer: {
    command: "npm run build && node scripts/serve.mjs 4173",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "phone", testIgnore: "logic.spec.ts", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
});
