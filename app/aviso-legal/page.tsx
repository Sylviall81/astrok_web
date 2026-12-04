import type { Metadata } from "next"
import { EmailText } from "@/components/common/email-text"

export const metadata: Metadata = {
  title: "Aviso legal | Astrokaleido",
  description:
    "Aviso legal de astrokaleido.com: datos identificativos del titular, condiciones de uso del sitio web y propiedad intelectual.",
  alternates: {
    canonical: "/aviso-legal",
  },
}

export default function AvisoLegalPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-lato font-bold text-primary mb-4">
            Aviso Legal
          </h1>
          <p className="text-sm text-secondary mb-10">Última actualización: 2025</p>

          <div className="prose prose-lg max-w-none">
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
              Información y del Comercio Electrónico (LSSICE), se facilitan los siguientes datos:
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">
              Datos identificativos
            </h2>
            <ul>
              <li><strong>Titular:</strong> Sylvia Llorente Suárez (Astrokaleido)</li>
              <li><strong>NIF:</strong> 45960967K</li>
              <li><strong>Domicilio:</strong> Calle Segre, 76-84. 08030 Barcelona</li>
              <li><strong>Teléfono:</strong> 628 840 747</li>
              <li><strong>Email:</strong> <EmailText /></li>
              <li><strong>Web:</strong> astrokaleido.com</li>
            </ul>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">1. Objeto</h2>
            <p>
              Astrokaleido pone a disposición de los usuarios este sitio web con el fin de facilitar
              información sobre sus servicios de astrología psicológica. El acceso y uso del sitio
              implica la aceptación del presente Aviso Legal.
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">2. Condiciones de uso</h2>
            <p>
              El usuario se compromete a hacer un uso adecuado de los contenidos y servicios,
              conforme a la ley, la moral y el orden público, absteniéndose de utilizarlos con fines
              ilícitos o lesivos para terceros.
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">3. Propiedad intelectual e industrial</h2>
            <p>
              Todos los contenidos del sitio web (textos, imágenes, diseño, logotipos, código fuente)
              son propiedad de Sylvia Llorente Suárez o dispone de licencia para su uso. Queda
              prohibida su reproducción, distribución o comunicación pública sin autorización expresa.
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">4. Exclusión de responsabilidad</h2>
            <p>
              Astrokaleido no se responsabiliza de los daños derivados del uso del sitio web, de
              la falta de disponibilidad del mismo, ni de los contenidos de sitios web de terceros
              accesibles mediante enlaces.
            </p>
            <p>
              Los contenidos publicados en este sitio web tienen carácter meramente divulgativo e
              informativo. La información sobre astrología psicológica y bienestar emocional no
              sustituye en ningún caso la consulta, el diagnóstico ni el tratamiento por parte de
              un profesional de la salud mental cualificado. No uses este contenido para
              autodiagnosticarte ni para diagnosticar a otras personas. Si tienes dudas sobre tu
              salud mental o emocional, consulta siempre con un profesional.
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">5. Ley aplicable y jurisdicción</h2>
            <p>
              El presente Aviso Legal se rige por la legislación española. Para la resolución de
              cualquier conflicto, las partes se someten a los Juzgados y Tribunales de Barcelona,
              sin perjuicio del fuero que corresponda a las personas consumidoras conforme a la normativa
              aplicable.
            </p>

            <h2 className="text-2xl font-lato font-semibold text-primary mt-8 mb-4">6. Hojas de reclamación</h2>
            <p>
              Hay hojas oficiales de queja, reclamación y denuncia a disposición de las personas
              consumidoras. Puedes solicitarlas y enviarlas por correo electrónico a{" "}
              <a href="mailto:hola@astrokaleido.com"><EmailText /></a>. Si prefieres hacerlo por correo
              postal, solicítame la dirección a ese mismo correo y te la facilito.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
