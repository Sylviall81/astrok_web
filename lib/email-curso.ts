// Email de confirmación de la inscripción al curso. Sirve como justificante en soporte duradero:
// lleva las condiciones aceptadas (texto íntegro, versión y fecha) y el modelo de desistimiento.
import {
  ANEXO_DESISTIMIENTO,
  CONDICIONES,
  FECHA_VERSION_CONDICIONES,
  TITULO_CONDICIONES,
} from "@/lib/condiciones-curso"

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// Mismo marcado mínimo que la web: **negrita**, *cursiva*, [texto](enlace). Los enlaces relativos se vuelven absolutos.
function marcado(texto: string, appUrl: string): string {
  return esc(texto)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, t, u) => {
      const href = u.startsWith("/") ? `${appUrl}${u}` : u
      return `<a href="${href}" style="color:#4a3f74;">${t}</a>`
    })
}

const ARCHIVO_PDF = "condiciones-curso-carta-natal-2026-12-04.pdf"
export const NOMBRE_PDF_CONDICIONES = ARCHIVO_PDF

// HTML del PDF de condiciones (se convierte con scripts/generar-pdf-condiciones.ts).
export function buildCondicionesHtml(appUrl: string): string {
  const cuerpo = CONDICIONES.map(
    (c) =>
      `<h3>${esc(c.titulo)}</h3>` + c.parrafos.map((t) => `<p>${marcado(t, appUrl)}</p>`).join(""),
  ).join("")
  const anexo = ANEXO_DESISTIMIENTO.map((l) => `<p>${esc(l)}</p>`).join("")
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(TITULO_CONDICIONES)}</title>
<style>
@page { size: A4; margin: 22mm 20mm; }
body { font-family: Georgia, serif; color:#2c2c2c; font-size:10.5pt; line-height:1.55; }
h1 { font-size:17pt; color:#4a3f74; margin:0 0 4pt; }
.v { color:#7a6e8a; font-size:9.5pt; margin:0 0 16pt; }
h3 { font-size:11.5pt; color:#4a3f74; border-bottom:1px solid #d9d2e6; padding-bottom:2pt; margin:16pt 0 6pt; page-break-after:avoid; }
h2 { font-size:13pt; color:#4a3f74; margin:26pt 0 8pt; page-break-before:always; }
p { margin:0 0 6pt; }
</style></head><body>
<h1>${esc(TITULO_CONDICIONES)}</h1>
<p class="v">Astrokaleido · Versión del ${esc(FECHA_VERSION_CONDICIONES)}</p>
${cuerpo}
<h2>Modelo de formulario de desistimiento</h2>
${anexo}
</body></html>`
}

export function buildCursoEmail(opts: {
  name: string
  appUrl: string
  fraccionado: boolean
  fechaAceptacion: string
  inicioAnticipado: boolean
}): string {
  const { name, appUrl, fraccionado, fechaAceptacion, inicioAnticipado } = opts
  const p = (t: string) => `<p style="font-size:16px; line-height:1.75; margin:0 0 20px;">${t}</p>`
  const fila = (etiqueta: string, valor: string) =>
    `<tr><td style="padding:7px 12px 7px 0; vertical-align:top; color:#4a3f74; font-size:15px; white-space:nowrap;">◆ <strong>${etiqueta}</strong></td><td style="padding:7px 0; font-size:15px; line-height:1.5;">${valor}</td></tr>`
  const pago = fraccionado
    ? "En dos plazos. El segundo vence el 13 de febrero de 2027. Antes del 10 de febrero te enviaré por email el enlace para realizarlo."
    : "Pago único, ya realizado."

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0; padding:0; background-color:#F6F5EF;">
  <div style="max-width:600px; margin:40px auto; background:#fff; border-radius:8px; overflow:hidden; font-family:Georgia,serif; color:#2c2c2c;">
    <img src="${appUrl}/email/cabecera-curso.png" width="600" alt="Tu carta natal: de las partes al todo" style="display:block; width:100%; max-width:600px; height:auto;">
    <div style="padding:40px 48px 48px;">
    <h1 style="font-size:22px; font-weight:normal; margin:0 0 24px; line-height:1.4; color:#4a3f74;">Hola ${esc(name)},</h1>
    ${p("¡Gracias por apuntarte al curso! Me alegra mucho que quieras acompañarnos en esta experiencia.")}
    ${p("Tu inscripción ya está confirmada. Aquí tienes la información más importante para que la tengas a mano:")}

    <div style="background:#F6F5EF; border-radius:6px; padding:16px 24px; margin:0 0 24px;">
      <table role="presentation" cellspacing="0" cellpadding="0" style="width:100%; border-collapse:collapse;">
        ${fila("Inicio", "Sábado 16 de enero de 2027")}
        ${fila("Horario", "Sábados, de 11:00 a 13:00, hora de Barcelona")}
        ${fila("Duración", "12 clases, hasta el 10 de abril. El 27 de marzo no habrá clase.")}
        ${fila("Dónde", "Por Zoom, en directo.")}
        ${fila("Grabaciones", "Podrás acceder a ellas durante los tres meses posteriores al final del curso.")}
        ${fila("Pago", pago)}
      </table>
    </div>

    ${p("A más tardar el 13 de enero te confirmaré si somos suficientes para empezar. Unos días antes del 16 recibirás el enlace de Zoom.")}
    ${p("Si mientras tanto te surge cualquier duda, escríbeme respondiendo a este email. Estaré encantada de aclarártela.")}
    ${p(`Te adjunto en PDF las condiciones del curso, que aceptaste el ${esc(fechaAceptacion)}. Te sugiero guardarlas por si quieres consultarlas más adelante.`)}
    ${p(`También quiero recordarte que, según la ley, tienes derecho a desistir de la compra dentro de los 14 días naturales siguientes, sin necesidad de dar ninguna explicación. Basta con escribirme a <a href="mailto:hola@astrokaleido.com" style="color:#4a3f74;">hola@astrokaleido.com</a>, indicando tu nombre y el email con el que hiciste la compra, o utilizar el formulario que encontrarás al final del PDF.${inicioAnticipado ? " Como pediste que el curso empiece en la fecha prevista, si desistes una vez comenzadas las clases se descontará la parte proporcional de las sesiones recibidas." : ""}`)}
    ${p("Me hace mucha ilusión empezar este recorrido contigo. Espero que podamos compartir juntas una experiencia bonita y enriquecedora.")}

    <p style="font-size:16px; line-height:1.75; margin:28px 0 0;">Un abrazo,<br><strong>Sylvia</strong><br><span style="color:#AA9CB8;">Astrokaleido</span></p>
    </div>
  </div>
</body>
</html>`
}
