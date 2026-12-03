import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

export async function POST(req: Request) {
  const data = await req.json()

  if (!data.email || !data.gdpr_consent) {
    return new Response(
      JSON.stringify({ message: "Email y consentimiento GDPR son obligatorios." }),
      { status: 400 }
    )
  }

    const apiKey = process.env.BREVO_API_KEY
  const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID)

  if (!apiKey || !listId) {
    console.error("[newsletter] Faltan BREVO_API_KEY o BREVO_NEWSLETTER_LIST_ID")
    return new Response(
      JSON.stringify({ message: "Error al procesar la suscripción." }),
      { status: 503 }
    )
  }

  // Nombre opcional: solo se envía a Brevo si la persona lo ha escrito, para no borrar el de un contacto que ya existe
  const name = typeof data.name === "string" ? data.name.replace(/\s+/g, " ").trim().slice(0, 60) : ""

  // updateEnabled: si el correo ya existe en Brevo, solo se añade a la lista de newsletter
  let res: Response
  try {
    res = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email: String(data.email).trim().toLowerCase(),
        listIds: [listId],
        updateEnabled: true,
        ...(name ? { attributes: { NOMBRE: name } } : {}),
      }),
    })
  } catch (err) {
    console.error("[newsletter] No se pudo conectar con Brevo:", err)
    return new Response(
      JSON.stringify({ message: "Error al procesar la suscripción." }),
      { status: 502 }
    )
  }

  if (!res.ok) {
    console.error("[newsletter] Error guardando contacto en Brevo:", res.status, await res.text())
    return new Response(
      JSON.stringify({ message: "Error al procesar la suscripción." }),
      { status: 500 }
    )
  }

  await resend.emails.send({
    from: "Astrokaleido <hola@mail.astrokaleido.com>",
    to: "hola@astrokaleido.com",
    subject: "Nueva suscriptora — Astrokaleido",
    html: `<p>Nuevo email suscrito a la lista: <strong>${escapeHtml(String(data.email))}</strong>${name ? ` (${escapeHtml(name)})` : ""}</p>`,
  }).catch((err) => console.error("[newsletter] Error notificando suscripción:", err))

  return new Response(
    JSON.stringify({ success: true, message: "¡Suscripción completada con éxito!" }),
    { status: 201 }
  )
}
