import { after } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)
const WP_URL = process.env.NEXT_PUBLIC_WORDPRESS_URL

async function alertWpSaveFailure(detail: string) {
  try {
    await resend.emails.send({
      from: "Astrokaleido <hola@mail.astrokaleido.com>",
      to: "hola@astrokaleido.com",
      subject: "⚠️ Fallo guardando contacto en WordPress",
      html: `<p>Un envío del formulario de contacto llegó por email pero no se pudo guardar en WordPress.</p><pre>${detail}</pre>`,
    })
  } catch (error) {
    console.error("Error enviando alerta de fallo WP:", error)
  }
}

// Guarda el contacto en WordPress. Se ejecuta con after(): no retrasa la respuesta a la usuaria,
// pero Vercel mantiene viva la función hasta que termina (un fetch "suelto" se podía quedar a medias
// al congelarse la función tras responder). Si falla, avisa por email; el mensaje ya llegó por Resend.
async function saveContactToWp(data: { name: string; email: string; message: string }) {
  const wpAuth = Buffer.from(
    `${process.env.WC_AUTH_USER}:${process.env.WC_AUTH_PASSWORD}`
  ).toString("base64")
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)
  const inicio = Date.now()
  try {
    const res = await fetch(`${WP_URL}/wp-json/wp/v2/contacto`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Basic ${wpAuth}` },
      body: JSON.stringify({ title: data.name, status: "publish", acf: { name: data.name, email: data.email, message: data.message } }),
      signal: controller.signal,
    })
    if (!res.ok) {
      const body = await res.text()
      console.error("Error guardando contacto en WP:", res.status, body)
      await alertWpSaveFailure(`HTTP ${res.status} tras ${Date.now() - inicio} ms: ${body}`)
    }
  } catch (error) {
    console.error("Error guardando contacto en WP:", error)
    await alertWpSaveFailure(`${String(error)} (tras ${Date.now() - inicio} ms)`)
  } finally {
    clearTimeout(timeout)
  }
}

export async function POST(req: Request) {
  const data = await req.json()

  if (process.env.WC_AUTH_USER && process.env.WC_AUTH_PASSWORD) {
    after(() => saveContactToWp(data))
  }

  try {
    await resend.emails.send({
      from: "Astrokaleido <hola@mail.astrokaleido.com>",
      replyTo: data.email,
      to: "hola@astrokaleido.com",
      subject: "Nuevo contacto de la web de Astrokaleido",
      html: `
        <h2>Nuevo mensaje desde Astrokaleido</h2>
        <p><strong>Nombre:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Mensaje:</strong> ${data.message}</p>
      `,
    })
  } catch (error) {
    console.error("Error sending email:", error)
    return new Response(JSON.stringify({ error: "Error enviando email" }), { status: 500 })
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 })
}
