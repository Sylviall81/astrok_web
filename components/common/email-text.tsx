// Muestra el email partido ("hola" + "@" + "astrokaleido.com") para que Cloudflare no lo
// reconozca en el HTML y lo reescriba como "[email protected]". Si lo reescribe, el HTML del
// servidor deja de coincidir con el que React espera y salta el error de hidratación #418.
// El texto que ve y copia la usuaria es el mismo.
export function EmailText({ user = "hola", domain = "astrokaleido.com" }: { user?: string; domain?: string }) {
  return (
    <>
      {user}
      <span>@</span>
      {domain}
    </>
  )
}
