import { test, expect, sinImagenesRotas, sinScrollHorizontal } from "./helpers"

// Fallos conocidos de la web (no del CMS). Se anotan en el informe pero no tumban la prueba.
// aviso-legal y politica-privacidad: error de hidratación de React #418 (HTML del servidor distinto al del cliente).
const ERROR_CONOCIDO: Record<string, RegExp> = {
  "/aviso-legal": /React error #418/,
  "/politica-privacidad": /React error #418/,
}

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
    const conocido = ERROR_CONOCIDO[ruta]
    const nuevos = errores.filter((e) => !(conocido && conocido.test(e)))
    if (nuevos.length < errores.length) test.info().annotations.push({ type: "error conocido", description: String(conocido) })
    expect(nuevos, nuevos.join("\n")).toEqual([])
  })
}
