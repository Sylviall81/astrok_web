// Genera public/docs/<nombre>.pdf a partir de lib/condiciones-curso.ts (usa Chrome headless).
// Uso: npx tsx scripts/generar-pdf-condiciones.ts
// Hay que regenerarlo y subir de versión NOMBRE_PDF_CONDICIONES cada vez que cambie el texto de las condiciones.
import { writeFileSync, mkdirSync } from "fs"
import { execFileSync } from "child_process"
import { buildCondicionesHtml, NOMBRE_PDF_CONDICIONES } from "../lib/email-curso"

mkdirSync("public/docs", { recursive: true })
const html = "/tmp/condiciones-curso.html"
writeFileSync(html, buildCondicionesHtml("https://www.astrokaleido.com"))
execFileSync("google-chrome", [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
  `--print-to-pdf=public/docs/${NOMBRE_PDF_CONDICIONES}`, `file://${html}`,
], { stdio: "ignore" })
console.log("PDF generado:", NOMBRE_PDF_CONDICIONES)
