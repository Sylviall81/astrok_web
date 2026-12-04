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

export function buildCursoEmail(opts: {
  name: string
  appUrl: string
  fraccionado: boolean
  fechaAceptacion: string
  inicioAnticipado: boolean
}): string {
  const { name, appUrl, fraccionado, fechaAceptacion, inicioAnticipado } = opts
  const p = (t: string) => `<p style="font-size:15px; line-height:1.7; margin:0 0 16px;">${t}</p>`

  const condiciones = CONDICIONES.map(
    (c) =>
      `<h3 style="font-size:14px; color:#4a3f74; margin:18px 0 6px;">${esc(c.titulo)}</h3>` +
      c.parrafos.map((t) => `<p style="font-size:13px; line-height:1.6; margin:0 0 8px;">${marcado(t, appUrl)}</p>`).join(""),
  ).join("")

  const anexo = ANEXO_DESISTIMIENTO.map((l) => `<p style="font-size:13px; line-height:1.6; margin:0 0 6px;">${esc(l)}</p>`).join("")

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0; padding:0; background-color:#ede8f3;">
  <div style="max-width:600px; margin:40px auto; background:#fff; padding:48px; border-radius:8px; font-family:Georgia,serif; color:#2c2c2c;">
    <p style="font-size:12px; letter-spacing:0.14em; text-transform:uppercase; color:#4a3f74; font-weight:600; margin:0 0 36px;">Astrokaleido</p>
    <h1 style="font-size:22px; font-weight:normal; margin:0 0 28px; line-height:1.4; color:#4a3f74;">Hola ${esc(name)},</h1>
    ${p("Tu inscripción al curso <strong>«Tu carta natal: de las partes al todo»</strong> está confirmada. Gracias por confiar en mí.")}
    ${p("Empezamos el sábado 16 de enero de 2027, de 11:00 a 13:00 (hora de Barcelona), por Zoom. Unos días antes te enviaré por email el enlace para conectarte. Las inscripciones cierran el 12 de enero y el 13 de enero te confirmo si hemos alcanzado el mínimo de personas para empezar.")}
    ${fraccionado ? p("Has elegido el pago en dos plazos. El segundo vence el 13 de febrero de 2027 y te enviaré el enlace de pago por email antes del 10 de febrero.") : ""}
    ${inicioAnticipado ? p("Has solicitado expresamente que el curso empiece en la fecha prevista, aunque aún no hayan pasado 14 días desde tu inscripción.") : ""}
    ${p("Puedes responder a este email para cualquier duda.")}

    <h2 style="font-size:16px; color:#4a3f74; margin:32px 0 10px; border-top:1px solid #ece7f3; padding-top:24px;">Tu derecho de desistimiento</h2>
    ${p("Tienes derecho a desistir de esta compra en 14 días naturales desde la fecha de compra, sin dar explicaciones. Para hacerlo, escribe a <a href=\"mailto:hola@astrokaleido.com\" style=\"color:#4a3f74;\">hola@astrokaleido.com</a> indicando tu nombre y el email con el que compraste, o usa el modelo de formulario que tienes al final de este email. Más detalles en el apartado 5 de las condiciones.")}

    <h2 style="font-size:16px; color:#4a3f74; margin:32px 0 6px; border-top:1px solid #ece7f3; padding-top:24px;">Condiciones aceptadas</h2>
    <p style="font-size:12px; color:#7a6e8a; margin:0 0 6px;">${esc(TITULO_CONDICIONES)}. Versión del ${esc(FECHA_VERSION_CONDICIONES)}. Aceptadas el ${esc(fechaAceptacion)}.</p>
    ${condiciones}

    <h2 style="font-size:16px; color:#4a3f74; margin:32px 0 6px; border-top:1px solid #ece7f3; padding-top:24px;">Modelo de formulario de desistimiento</h2>
    ${anexo}

    <p style="font-size:16px; line-height:1.75; margin:32px 0 0;">Un abrazo,<br><strong>Sylvia Llorente</strong><br><span style="color:#AA9CB8;">Astrokaleido</span></p>
  </div>
</body>
</html>`
}
