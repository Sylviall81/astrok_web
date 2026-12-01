import { test as base, expect, type Page } from "@playwright/test"

// Ruido de terceros que no es culpa de WordPress ni de la web.
const IGNORAR = [
  /googletagmanager|google-analytics|gtag/i,
  /cal\.com|app\.cal/i,
  /stripe/i,
  /favicon/i,
  /Download the React DevTools/i,
]

export const test = base.extend<{ errores: string[] }>({
  // Cookies: se marca "solo esenciales" para que el banner no tape nada ni cargue GA.
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem("cookie_consent")) localStorage.setItem("cookie_consent", "essential")
    })
    await use(page)
  },
  // Recoge errores de consola, excepciones y respuestas propias 5xx durante el test.
  errores: async ({ page, baseURL }, use) => {
    const errores: string[] = []
    page.on("console", (m) => {
      if (m.type() === "error" && !IGNORAR.some((r) => r.test(m.text() + (m.location().url ?? "")))) {
        errores.push(`console: ${m.text()}`)
      }
    })
    page.on("pageerror", (e) => errores.push(`excepción: ${e.message}`))
    page.on("response", (r) => {
      const u = r.url()
      if (r.status() >= 500 && (u.startsWith(baseURL!) || u.includes("cms.astrokaleido.com"))) {
        errores.push(`HTTP ${r.status()}: ${u}`)
      }
    })
    await use(errores)
  },
})

export { expect }

/** Comprueba que todas las imágenes visibles han cargado (tras hacer scroll para activar lazy-load). */
export async function sinImagenesRotas(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForLoadState("networkidle").catch(() => {})
  const rotas = await page.$$eval("img", (imgs) =>
    imgs
      .filter((i) => i.offsetParent !== null && i.complete && i.naturalWidth === 0)
      .map((i) => i.currentSrc || i.src),
  )
  expect(rotas, `Imágenes rotas:\n${rotas.join("\n")}`).toEqual([])
}

/** Sin scroll horizontal (señal típica de que algo se desmadra en móvil). */
export async function sinScrollHorizontal(page: Page) {
  const exceso = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(exceso, "Hay scroll horizontal").toBeLessThanOrEqual(1)
}
