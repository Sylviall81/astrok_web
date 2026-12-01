import { test, expect, sinScrollHorizontal } from "./helpers"

// Los formularios se rellenan pero NUNCA se envían.

test("formulario de contacto: se rellena y el botón de envío está disponible (sin enviar)", async ({ page }) => {
  let envios = 0
  await page.route("**/api/contact", (route) => { envios++; return route.abort() })
  await page.goto("/contacto")
  await page.locator("#name, [name=name]").first().fill("Prueba Automática")
  await page.locator("[name=email]").fill("prueba@example.com")
  await page.locator("[name=message]").fill("Mensaje de prueba, no enviar.")
  await expect(page.locator("[name=name]")).toHaveValue("Prueba Automática")
  const enviar = page.locator('form button[type="submit"]').first()
  await expect(enviar).toBeVisible()
  await expect(enviar).toBeEnabled()
  expect(envios).toBe(0)
})

test("newsletter de la portada: el botón se habilita al rellenar y aceptar (sin enviar)", async ({ page }) => {
  let envios = 0
  await page.route("**/api/newsletter", (route) => { envios++; return route.abort() })
  await page.goto("/")
  const seccion = page.locator("#newsletter")
  await seccion.scrollIntoViewIfNeeded()
  const boton = seccion.getByRole("button", { name: /Suscribirme/i })
  await expect(boton).toBeDisabled()
  await seccion.locator('input[type="email"]').fill("prueba@example.com")
  await seccion.locator("#gdprConsent").check()
  await expect(boton).toBeEnabled()
  expect(envios).toBe(0)
})

test("el menú principal lleva a cada sección", async ({ page, isMobile }) => {
  const secciones = [
    ["Servicios", /\/servicios$/],
    ["Tienda", /\/tienda$/],
    ["Blog", /\/blog$/],
    ["Sobre Mí", /\/sobre-mi$/],
    ["Contacto", /\/contacto$/],
  ] as const
  for (const [nombre, url] of secciones) {
    await page.goto("/")
    if (isMobile) await page.getByRole("button", { name: /menú|menu/i }).first().click()
    await page.getByRole("link", { name: nombre, exact: true }).first().click()
    await expect(page, `menú → ${nombre}`).toHaveURL(url)
    await expect(page.locator("h1").first()).toBeVisible()
  }
})

test("el banner de cookies aparece la primera vez y se puede cerrar", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ baseURL })
  const page = await ctx.newPage() // sin el init script: usuario nuevo
  await page.goto("/")
  const solo = page.getByRole("button", { name: /Solo esenciales/i })
  await expect(solo).toBeVisible()
  await solo.click()
  await expect(solo).toBeHidden()
  await ctx.close()
})

test("el pie de página tiene los enlaces legales", async ({ page }) => {
  await page.goto("/")
  for (const ruta of ["/aviso-legal", "/politica-privacidad", "/politica-cookies"]) {
    await expect(page.locator(`footer a[href="${ruta}"]`).first()).toBeAttached()
  }
  await sinScrollHorizontal(page)
})
