import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  use: { baseURL: "http://localhost:4387" },
  projects: [
    { name: "computer", use: devices["Desktop Chrome"] },
    { name: "phone", use: devices["Pixel 7"] },
  ],
  webServer: {
    // An agent's preview goes to the background without this flag, and Playwright takes that for a crash.
    command: "pnpm astro preview --port 4387 --ignore-lock",
    url: "http://localhost:4387",
  },
});
