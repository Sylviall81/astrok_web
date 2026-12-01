import { test, expect } from "./helpers"

test("sitemap.xml y robots.txt responden", async ({ request }) => {
  const s = await request.get("/sitemap.xml")
  expect(s.status()).toBe(200)
  expect(await s.text()).toContain("<urlset")
  const r = await request.get("/robots.txt")
  expect(r.status()).toBe(200)
  expect(await r.text()).toMatch(/sitemap/i)
})

test("las páginas clave tienen canonical", async ({ page }) => {
  for (const ruta of ["/", "/servicios", "/tienda", "/blog", "/contacto", "/agenda"]) {
    await page.goto(ruta)
    await expect(page.locator('link[rel="canonical"]'), ruta).toHaveCount(1)
  }
})

const REDIRECTS: [string, number, string][] = [
  // vercel.json
  ["/aries-astrologia-psicologica", 308, "/blog/aries-astrologia-psicologica"],
  // next.config.mjs
  ["/servicios/sesion-de-carta-astral", 308, "/servicios/sesion-de-carta-natal"],
  ["/servicios/sesion-integral-carta-natal-y-anual", 308, "/servicios/sesion-integral-carta-natal-y-revolucion-solar"],
  // Imágenes antiguas: van al CMS (307, no permanente)
  ["/wp-content/uploads/2024/01/x.jpg", 307, "https://cms.astrokaleido.com/wp-content/uploads/2024/01/x.jpg"],
]

for (const [origen, estado, destino] of REDIRECTS) {
  test(`redirect ${origen} → ${estado}`, async ({ request }) => {
    const r = await request.get(origen, { maxRedirects: 0 })
    expect(r.status()).toBe(estado)
    expect(r.headers()["location"]).toContain(destino)
  })
}
