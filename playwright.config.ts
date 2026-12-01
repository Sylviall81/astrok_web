import { defineConfig, devices } from "@playwright/test"

// Pruebas de humo tras actualizar WordPress/plugins. Por defecto contra producción.
// Otra URL: BASE_URL=https://mi-preview.vercel.app npm run test:e2e
const BASE_URL = process.env.BASE_URL || "https://www.astrokaleido.com"

export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  retries: 1, // una repetición para descartar fallos de red puntuales
  workers: 3,
  reporter: [["list"], ["html", { open: "never", outputFolder: "e2e-report" }]],
  outputDir: "e2e-results",
  use: {
    baseURL: BASE_URL,
    locale: "es-ES",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"] } },
    { name: "movil", use: { ...devices["Pixel 7"] } },
  ],
})
