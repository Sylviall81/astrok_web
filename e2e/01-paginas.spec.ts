import { test, expect, sinImagenesRotas, sinScrollHorizontal } from "./helpers"

const PAGINAS = [
  { ruta: "/", titulo: /Astrokaleido/i },
  { ruta: "/servicios", titulo: /Servicios/i },
  { ruta: "/tienda", titulo: /Tienda/i },
  { ruta: "/blog", titulo: /Blog/i },
  { ruta: "/sobre-mi", titulo: /Astrokaleido/i },
  { ruta: "/contacto", titulo: /Contacto/i },
  { ruta: "/agenda", titulo: /Agenda/i },
  { ruta: "/curso-carta-natal", titulo: /Astrokaleido/i },
  { ruta: "/aviso-legal", titulo: /Astrokaleido/i },
  { ruta: "/politica-privacidad", titulo: /Astrokaleido/i },
  { ruta: "/politica-cookies", titulo: /Astrokaleido/i },
]

for (const { ruta, titulo } of PAGINAS) {
  test(`carga ${ruta}: sin errores, sin imágenes rotas, sin scroll horizontal`, async ({ page, errores }) => {
    const resp = await page.goto(ruta)
    expect(resp?.status(), `estado HTTP de ${ruta}`).toBe(200)
    await expect(page).toHaveTitle(titulo)
    await expect(page.locator("h1").first()).toBeVisible()
    await sinImagenesRotas(page)
    await sinScrollHorizontal(page)
    expect(errores, errores.join("\n")).toEqual([])
  })
}
