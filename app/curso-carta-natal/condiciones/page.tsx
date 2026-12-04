import type { Metadata } from "next"
import { CondicionesCompletas } from "@/components/curso/texto-condiciones"

export const metadata: Metadata = {
  title: "Condiciones del curso «Tu carta natal: de las partes al todo»",
  alternates: { canonical: "/curso-carta-natal/condiciones" },
  robots: { index: false, follow: true },
}

export default function CondicionesCursoPage() {
  return (
    <section className="py-16">
      <div className="container-custom max-w-3xl">
        <CondicionesCompletas conAnexo />
      </div>
    </section>
  )
}
