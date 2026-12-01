import { test, expect } from "./helpers"

// Lo que más se rompe al actualizar WordPress/WooCommerce: que el contenido deje de llegar a la web.

test("la tienda lista infoproductos desde WooCommerce y abre uno", async ({ page, errores }) => {
  await page.goto("/tienda")
  const enlaces = page.locator('a[href^="/tienda/"]')
  await expect(enlaces.first()).toBeVisible()
  expect(await enlaces.count()).toBeGreaterThan(0)
  const href = await enlaces.first().getAttribute("href")
  await page.goto(href!)
  await expect(page.locator("h1").first()).toBeVisible()
  expect(errores, errores.join("\n")).toEqual([])
})

test("servicios lista servicios desde WooCommerce y abre uno", async ({ page, errores }) => {
  await page.goto("/servicios")
  const enlaces = page.locator('a[href^="/servicios/"]')
  await expect(enlaces.first()).toBeVisible()
  const href = await enlaces.first().getAttribute("href")
  await page.goto(href!)
  await expect(page.locator("h1").first()).toBeVisible()
  await expect(page.getByRole("button", { name: /Reservar/i })).toBeVisible()
  expect(errores, errores.join("\n")).toEqual([])
})

test("el blog lista posts desde WordPress y abre uno con contenido", async ({ page, errores }) => {
  await page.goto("/blog")
  const enlaces = page.locator('a[href^="/blog/"]:not([href^="/blog/page"])')
  await expect(enlaces.first()).toBeVisible()
  const href = await enlaces.first().getAttribute("href")
  await page.goto(href!)
  await expect(page.locator("h1").first()).toBeVisible()
  const texto = await page.locator("article, main").first().innerText()
  expect(texto.length, "el post parece vacío").toBeGreaterThan(500)
  expect(errores, errores.join("\n")).toEqual([])
})

test("las APIs públicas del CMS responden", async ({ request }) => {
  for (const ruta of ["/api/products", "/api/posts"]) {
    const r = await request.get(ruta)
    expect(r.status(), ruta).toBe(200)
  }
})
