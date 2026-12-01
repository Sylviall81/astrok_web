import { test, expect } from "./helpers"

// El link de cal.com de cada servicio vive en el meta_data de WooCommerce (uno por modalidad).
// Se recorren TODOS los servicios y modalidades comprobando que Reservar lleva a /agenda?cal=...
// (si falta el enlace, la web muestra "Enlace no configurado" y el test falla).
// En el primero se comprueba además que el calendario de cal.com se incrusta. No se reserva nada.

test("Reservar en cada servicio y modalidad abre la agenda; el calendario carga", async ({ page }) => {
  test.setTimeout(180_000)
  await page.goto("/servicios")
  await expect(page.locator('a[href^="/servicios/"]').first()).toBeVisible()
  const hrefs = [...new Set(await page.locator('a[href^="/servicios/"]').evaluateAll((a) => a.map((x) => x.getAttribute("href")!)))]
    .filter((h) => !h.includes("?"))
  expect(hrefs.length).toBeGreaterThan(0)

  let primero = true
  for (const href of hrefs) {
    await page.goto(href)
    const select = page.locator("select").first()
    const valores = (await select.count())
      ? await select.locator("option:not([disabled])").evaluateAll((o) => o.map((x) => (x as HTMLOptionElement).value))
      : [null]
    for (const valor of valores) {
      await page.goto(href)
      if (valor !== null) await page.locator("select").first().selectOption(valor)
      await page.getByRole("button", { name: /^Reservar$/ }).click()
      await expect(page, `${href} (${valor ?? "sin modalidad"}) debería ir a /agenda`).toHaveURL(/\/agenda/, { timeout: 10_000 })
      if (primero) {
        primero = false
        await expect(page.locator("#cal-embed")).toBeVisible()
        const iframe = page.locator("#cal-embed iframe").first()
        await expect(iframe).toBeAttached({ timeout: 25_000 })
        expect((await iframe.getAttribute("src")) ?? "").toMatch(/cal\.com/)
      }
    }
  }
})
