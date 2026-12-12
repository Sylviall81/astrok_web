// Datos que cambian de una edición del curso a otra. Para una edición nueva, se cambia solo este archivo:
// todos los textos de la landing y del formulario que los mencionan los leen de aquí.

export const EDICION = {
  anio: "2027",

  // Clase abierta y gratuita (los datos se conservan para la próxima; el interruptor CLASE_ABIERTA_ACTIVA está más abajo)
  claseAbierta: {
    nombre: "Tres maneras de ser tú: Sol, Luna y Ascendente",
    dia: "sábado",
    fecha: "12 de diciembre",
    hora: "11:00 a 12:00",
  },

  // Curso
  inicio: "16 de enero",
  fin: "10 de abril de 2027",
  horario: "Sábados de 11:00 a 13:00, hora de Barcelona",
  horarioClase: "Sábados de 11:00 a 13:00",
  ciudadHorario: "Barcelona",
  sinClase: "27 de marzo",
  semanas: 12,
  encuentros: 12,
  maxPersonas: 12,

  // Grabaciones
  grabacionesMeses: 3,
  grabacionesHasta: "10 de julio de 2027",

  // Mínimo de personas (pregunta frecuente)
  minPersonas: 5,
  cierreInscripcion: "12 de enero",
  confirmacionMinimo: "13 de enero",
  inicioAlternativo: "30 de enero",
}

// Interruptor de la clase abierta. false = oculta la sección, el enlace "Clase gratis", la casilla del formulario
// y los textos que la citan. Para una nueva clase: actualizar EDICION.claseAbierta (arriba) y poner true.
export const CLASE_ABIERTA_ACTIVA = false

// Inscripción con pago (ficha del producto en la tienda; categoría oculta "cursos")
export const ENLACE_INSCRIPCION =
  "/tienda/inscripcion-curso-carta-natal?utm_source=landing&utm_medium=web&utm_campaign=curso"

// Precios publicados en la landing. Los reales se cobran desde WooCommerce (oferta programada hasta el 21 de dic.).
// El 22 de diciembre: simplificar los textos que citan el pronto pago.
export const PRECIOS = {
  prontoPago: { total: "270 €", plazo: "135 €", hasta: "21 de diciembre" },
  normal: { total: "320 €", plazo: "160 €", desde: "22 de diciembre" },
} as const
