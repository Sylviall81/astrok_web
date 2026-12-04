// Condiciones de contratación del curso (categoría "cursos"): texto, casillas y fechas.
// Una sola fuente para el recuadro del carrito, la página /curso-carta-natal/condiciones,
// el servidor (/api/checkout) y, más adelante, el email de confirmación.
// Si se cambia el texto, subir VERSION_CONDICIONES: se guarda en Stripe con la fecha de aceptación.

export const SLUG_CATEGORIA_CURSOS = "cursos"

export const VERSION_CONDICIONES = "2026-12-04"
export const FECHA_VERSION_CONDICIONES = "4 de diciembre de 2026"

// Inicio del curso (YYYY-MM-DD). Quien compra en los 14 días anteriores al inicio, o después,
// debe pedir expresamente empezar durante el plazo de desistimiento (casilla 2).
export const INICIO_CURSO = "2027-01-16"

export const TITULO_CONDICIONES = "Condiciones del curso «Tu carta natal: de las partes al todo»"

// Texto con marcado mínimo: **negrita**, *cursiva* y [texto](enlace)
export const CONDICIONES: { titulo: string; parrafos: string[] }[] = [
  {
    "titulo": "1. Quién imparte el curso",
    "parrafos": [
      "Sylvia Llorente Suárez (Astrokaleido), NIF 45960967K. Contacto: hola@astrokaleido.com. Domicilio y demás datos identificativos en el [aviso legal](/aviso-legal)."
    ]
  },
  {
    "titulo": "2. Qué incluye",
    "parrafos": [
      "12 clases en directo por Zoom, los sábados de 11:00 a 13:00 (hora de Barcelona), del 16 de enero al 10 de abril de 2027. El 27 de marzo no hay clase. Grupo de 12 personas como máximo. Incluye los materiales del curso (guías y ejercicios propios y bibliografía de referencia). Las clases se graban y las grabaciones están disponibles durante los tres meses siguientes a la finalización del curso. El programa es orientativo y puede ajustarse al ritmo del grupo."
    ]
  },
  {
    "titulo": "3. Naturaleza del curso",
    "parrafos": [
      "Es formación no reglada: no conduce a un título oficial. La astrología psicológica es una herramienta de autoconocimiento. El curso no es terapia ni tratamiento psicológico, y no sustituye un diagnóstico ni la atención de un profesional sanitario. Para inscribirte debes ser mayor de 18 años. Necesitas conexión a internet y Zoom."
    ]
  },
  {
    "titulo": "4. Precio y pago",
    "parrafos": [
      "El precio es el que figura al elegir la modalidad, con IVA incluido. Puedes pagar de una vez o en dos plazos iguales, sin recargo. El pago en dos plazos es solo una facilidad de pago: **la inscripción supone el compromiso de pagar la totalidad del curso.** Si eliges dos plazos, el segundo vence el 13 de febrero de 2027 y te enviaré el enlace de pago por email antes del 10 de febrero. Si no se abona el segundo plazo, se suspende el acceso a las clases y a las grabaciones hasta que se regularice el pago. Dejar de asistir por voluntad propia no suspende ni reduce el pago pendiente, sin perjuicio de tu derecho de desistimiento y de lo previsto en el apartado 6."
    ]
  },
  {
    "titulo": "5. Derecho de desistimiento",
    "parrafos": [
      "Según los artículos 102 y siguientes del Real Decreto Legislativo 1/2007 (Ley General para la Defensa de los Consumidores y Usuarios), puedes desistir de esta compra en 14 días naturales desde la fecha de compra. Para hacerlo, escribe a hola@astrokaleido.com indicando tu nombre y el email con el que compraste, o usa el formulario del anexo. En cumplimiento de la ley, te devolveré el importe en un máximo de 14 días naturales desde que me comuniques tu decisión de desistir, por el mismo medio de pago que utilizaste o por cualquier otro que acordemos las dos partes.",
      "Si te inscribes dentro de los 14 días anteriores al inicio del curso, al marcar la casilla específica de inicio solicitas expresamente empezar en la fecha prevista. Si desistes después de que las clases hayan comenzado, se descontará la parte proporcional de las sesiones recibidas. Una vez pasado el plazo de 14 días, no se aceptan devoluciones, salvo lo previsto en el apartado 6."
    ]
  },
  {
    "titulo": "6. Mínimo de personas y cambios de fecha",
    "parrafos": [
      "Para que el grupo funcione necesitamos al menos 5 personas. Las inscripciones cierran el 12 de enero y el 13 de enero te confirmo si hemos alcanzado el mínimo de personas para comenzar. Si no, empezará el 30 de enero. Si esa fecha no te encaja, o si tampoco llegamos entonces, podrás elegir entre *recuperar el importe íntegro o guardar tu plaza para la siguiente edición*. Si yo no puedo impartir una clase, la reprogramo consultando previamente la disponibilidad del grupo. Si no puedo impartir el curso, te devuelvo la parte correspondiente a las clases no impartidas."
    ]
  },
  {
    "titulo": "7. Si no puedes asistir",
    "parrafos": [
      "No asistir a una clase no da derecho a devolución. Tienes la grabación disponible durante los tres meses siguientes a la finalización del curso."
    ]
  },
  {
    "titulo": "8. Grabaciones y propiedad intelectual",
    "parrafos": [
      "Las clases se graban, y la grabación puede incluir tu imagen y tu voz si enciendes la cámara o el micrófono (lo autorizas en la casilla correspondiente). Puedes mantener la cámara apagada y escribir por el chat. Las grabaciones se alojan en herramientas de Google (Drive, Classroom) y solo se facilitan a las alumnas matriculadas, con acceso restringido y la descarga desactivada. Las intervenciones de las alumnas no se usarán en redes ni en publicidad sin su autorización específica. Podré conservar y utilizar fragmentos de las grabaciones en los que aparezca solo yo. Las grabaciones y los materiales del curso son de uso personal. *No se pueden distribuir, publicar ni compartir con terceros, ni grabar la clase por tu cuenta*."
    ]
  },
  {
    "titulo": "9. Protección de datos",
    "parrafos": [
      "Trato tus datos (incluidos los de nacimiento que me facilites para tu carta natal) para gestionar tu inscripción y el curso. Los datos de pago los gestiona Stripe, y uso Zoom, Brevo y herramientas de Google (Drive, Classroom) para las clases, las grabaciones y los emails. Puedes ejercer tus derechos escribiendo a hola@astrokaleido.com. Más información en la [política de privacidad](/politica-privacidad)."
    ]
  },
  {
    "titulo": "10. Reclamaciones y ley aplicable",
    "parrafos": [
      "Este contrato se rige por la ley española. Si tienes una queja, escríbeme a hola@astrokaleido.com y lo resolvemos. Como consumidora o consumidor, puedes acudir también a los tribunales de tu domicilio y a las oficinas de consumo.",
      "Hay hojas oficiales de queja, reclamación y denuncia a disposición de las personas consumidoras. Puedes solicitarlas y enviarlas por correo electrónico a hola@astrokaleido.com. Si prefieres hacerlo por correo postal, solicítame la dirección a ese mismo correo y te la facilito."
    ]
  }
]

export const ANEXO_DESISTIMIENTO: string[] = [
  "A la atención de Sylvia Llorente Suárez (Astrokaleido), hola@astrokaleido.com:",
  "Por la presente comunico mi decisión de desistir del contrato de prestación del servicio correspondiente al curso «Tu carta natal: de las partes al todo».",
  "Nombre y apellidos:",
  "Email utilizado en la inscripción:",
  "Fecha de contratación:",
  "Fecha de comunicación del desistimiento:"
]

export const TEXTO_CASILLAS = {
  condiciones: "He leído y acepto las [condiciones del curso](/curso-carta-natal/condiciones).",
  inicioAnticipado:
    "Solicito expresamente que el curso empiece en la fecha prevista, aunque aún no hayan pasado 14 días desde mi inscripción. Entiendo que, si desisto una vez comenzadas las clases, deberé abonar la parte proporcional de las sesiones recibidas.",
  grabacion:
    "Autorizo que mi imagen y mi voz queden grabadas si participo con la cámara o el micrófono durante las sesiones, para las grabaciones privadas del curso, a las que solo tendrán acceso las alumnas matriculadas durante los tres meses siguientes a la finalización del curso. Sé que puedo participar con la cámara apagada y por el chat.",
} as const

export const TEXTO_PROTECCION_DATOS =
  "Información sobre protección de datos: tus datos se tratan para gestionar tu inscripción y el curso. Más información en la [política de privacidad](/politica-privacidad)."

export const TEXTO_PEDIDO_CON_OBLIGACION = "Al pulsar «Pagar» realizas un pedido con obligación de pago."

// Mensaje junto al botón «Pagar» de Stripe
export const TEXTO_STRIPE_CONDICIONES =
  "Al pulsar «Pagar» realizas un pedido con obligación de pago. Has aceptado las condiciones del curso, incluido tu derecho de desistimiento."

const fechaMadrid = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d)

// Casilla 2: solo cuando el plazo de desistimiento (14 días desde la compra) llega hasta el inicio del curso o más allá.
// Se compara por fecha en hora de Madrid: compra el día D, el plazo termina D+14.
export function requiereInicioAnticipado(ahora: Date = new Date()): boolean {
  const hoy = fechaMadrid(ahora)
  const [y, m, dd] = INICIO_CURSO.split("-").map(Number)
  const limite = fechaMadrid(new Date(Date.UTC(y, m - 1, dd - 14, 12)))
  return hoy >= limite
}
