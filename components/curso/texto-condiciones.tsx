import type { ReactNode } from "react"
import { ANEXO_DESISTIMIENTO, CONDICIONES, FECHA_VERSION_CONDICIONES, TITULO_CONDICIONES } from "@/lib/condiciones-curso"

// Marcado mínimo de los textos de lib/condiciones-curso.ts: **negrita**, *cursiva* y [texto](enlace)
export function TextoMinimo({ texto }: { texto: string }) {
  const partes: ReactNode[] = []
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g
  let ultimo = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    if (m[1]) partes.push(<strong key={k++}>{m[1]}</strong>)
    else if (m[2]) partes.push(<em key={k++}>{m[2]}</em>)
    else partes.push(<a key={k++} href={m[4]} target="_blank" rel="noopener noreferrer" className="underline">{m[3]}</a>)
    ultimo = m.index + m[0].length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return <>{partes}</>
}

export function CondicionesCompletas({ conAnexo = false }: { conAnexo?: boolean }) {
  return (
    <div className="space-y-5 text-xs leading-relaxed">
      <p className="text-base font-bold">{TITULO_CONDICIONES}</p>
      <p className="text-muted-foreground">Versión del {FECHA_VERSION_CONDICIONES}.</p>
      {CONDICIONES.map((c) => (
        <section key={c.titulo} className="space-y-1.5">
          <h3 className="border-b pt-1 pb-1 text-sm font-bold text-primary">{c.titulo}</h3>
          {c.parrafos.map((p, i) => (
            <p key={i}><TextoMinimo texto={p} /></p>
          ))}
        </section>
      ))}
      {conAnexo && (
        <section className="space-y-1 border-t pt-3">
          <h3 className="border-b pb-1 text-sm font-bold text-primary">Anexo: modelo de formulario de desistimiento</h3>
          {ANEXO_DESISTIMIENTO.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </section>
      )}
    </div>
  )
}
