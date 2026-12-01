import { test, expect } from "./helpers"

// Flujo de compra completo SIN pagar: se llega a crear la sesión de Stripe (para validar
// WooCommerce + servidor + Stripe) pero se bloquea la redirección y no se completa nada.
// Una sesión de Checkout sin pagar caduca sola y no genera pedido ni cobro.

test("añadir al carrito, cambiar cantidad, quitar y llegar a Stripe sin pagar", async ({ page, errores }) => {
  await page.goto("/tienda")
  const enlaces = page.locator('a[href^="/tienda/"]')
  await expect(enlaces.first()).toBeVisible()
  const total = await enlaces.count()

  // Primer producto que se pueda añadir al carrito (se saltan los "externos").
  let añadido = false
  for (let i = 0; i < Math.min(total, 8) && !añadido; i++) {
    await page.goto("/tienda")
    const href = await page.locator('a[href^="/tienda/"]').nth(i).getAttribute("href")
    await page.goto(href!)
    const boton = page.getByRole("button", { name: /Añadir al carrito/i })
    if (await boton.count()) {
      await boton.click()
      añadido = true
    }
  }
  expect(añadido, "no se encontró ningún producto añadible al carrito").toBe(true)

  // El drawer debe mostrar el producto y un total en euros.
  const drawer = page.getByRole("dialog")
  await expect(drawer.getByText("Tu carrito")).toBeVisible()
  await expect(drawer.getByText(/€/).first()).toBeVisible()

  // Cantidad: subir y bajar (botones de la fila: menos, más, papelera).
  const fila = drawer.locator("div.border-b").first()
  await fila.getByRole("button").nth(1).click()
  await expect(fila.locator("span.w-8")).toHaveText("2")
  await fila.getByRole("button").nth(0).click()
  await expect(fila.locator("span.w-8")).toHaveText("1")

  // Finalizar compra: se guarda la respuesta de /api/checkout (antes de que el navegador
  // intente saltar a Stripe) y se bloquea ese salto. No se paga ni se crea pedido.
  let checkout: { status: number; data: { url?: string } } | null = null
  await page.route("**/api/checkout", async (route) => {
    const r = await route.fetch()
    checkout = { status: r.status(), data: await r.json().catch(() => ({})) }
    await route.fulfill({ response: r })
  })
  await page.route(/checkout\.stripe\.com/, (route) => route.abort())
  await drawer.getByRole("button", { name: /Finalizar compra/i }).click()
  await expect.poll(() => checkout, { message: "no hubo respuesta de /api/checkout" }).not.toBeNull()
  expect(checkout!.status, "/api/checkout debería devolver 200").toBe(200)
  expect(checkout!.data.url, "no hay URL de Stripe").toMatch(/^https:\/\/checkout\.stripe\.com\//)

  expect(errores.filter((e) => !/ERR_FAILED|net::|Access is denied/.test(e)), errores.join("\n")).toEqual([])
})

test("quitar el producto deja el carrito vacío", async ({ page }) => {
  await page.goto("/tienda")
  const href = await page.locator('a[href^="/tienda/"]').first().getAttribute("href")
  await page.goto(href!)
  const boton = page.getByRole("button", { name: /Añadir al carrito/i })
  test.skip((await boton.count()) === 0, "el primer producto no es añadible")
  await boton.click()
  const drawer = page.getByRole("dialog")
  await drawer.locator("div.border-b").first().getByRole("button").nth(2).click()
  await expect(drawer.getByText("Tu carrito está vacío")).toBeVisible()
})
