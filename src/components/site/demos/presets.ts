/* Ejemplos preparados: se muestran al inicio y cuando la IA no responde. */

export type MenuItem = {
  id: string;
  nombre: string;
  detalle: string;
  precio: number;
  emoji: string;
  etiqueta: "" | "Más pedido" | "Nuevo" | "Picante" | "Vegetariano";
};
export type MenuData = {
  nombre: string;
  lema: string;
  color: string;
  emoji: string;
  categorias: { nombre: string; emoji: string; items: MenuItem[] }[];
};

export type WebData = {
  nombre: string;
  dominio: string;
  color: string;
  icono: string;
  etiqueta: string;
  titular: string;
  subtitulo: string;
  servicios: {
    nombre: string;
    detalle: string;
    duracion: string;
    icono: string;
  }[];
  preguntas: { p: string; r: string }[];
  horario: string;
  boton: string;
};

export type ReplyData = {
  intencion: string;
  urgencia: "Alta" | "Media" | "Baja";
  resumen: string;
  faltan: string[];
  respuesta: string;
  siguiente: string;
};

export const MENU_PRESET: MenuData = {
  nombre: "Soda de ejemplo",
  lema: "Comida casera, como en la casa de la abuela",
  color: "verde",
  emoji: "🍲",
  categorias: [
    {
      nombre: "Desayunos",
      emoji: "🍳",
      items: [
        { id: "d1", nombre: "Gallo pinto completo", detalle: "Huevo, natilla, plátano maduro y tortilla", precio: 3200, emoji: "🍳", etiqueta: "Más pedido" },
        { id: "d2", nombre: "Gallo de queso", detalle: "Tortilla caliente con queso fresco", precio: 1800, emoji: "🫓", etiqueta: "" },
        { id: "d3", nombre: "Empanada de chiverre", detalle: "Masa de maíz, dulce de chiverre", precio: 1200, emoji: "🥟", etiqueta: "Nuevo" },
      ],
    },
    {
      nombre: "Almuerzos",
      emoji: "🍛",
      items: [
        { id: "a1", nombre: "Casado con pollo", detalle: "Arroz, frijoles, ensalada, maduro y pollo", precio: 4600, emoji: "🍗", etiqueta: "Más pedido" },
        { id: "a2", nombre: "Casado vegetariano", detalle: "Picadillo de papa, huevo y aguacate", precio: 4100, emoji: "🥑", etiqueta: "Vegetariano" },
        { id: "a3", nombre: "Arroz con camarones", detalle: "Con papas tostadas y ensalada", precio: 5200, emoji: "🍤", etiqueta: "" },
        { id: "a4", nombre: "Olla de carne", detalle: "Solo los sábados, con arroz aparte", precio: 4800, emoji: "🍲", etiqueta: "" },
      ],
    },
    {
      nombre: "Bebidas",
      emoji: "🥤",
      items: [
        { id: "b1", nombre: "Café chorreado", detalle: "Recién hecho, taza grande", precio: 1100, emoji: "☕", etiqueta: "" },
        { id: "b2", nombre: "Fresco natural", detalle: "Mora, cas o piña, en agua o leche", precio: 1400, emoji: "🧃", etiqueta: "" },
        { id: "b3", nombre: "Agua dulce", detalle: "Caliente o con hielo", precio: 900, emoji: "🥤", etiqueta: "" },
      ],
    },
  ],
};

export const WEB_PRESET: WebData = {
  nombre: "Taller de ejemplo",
  dominio: "taller-de-ejemplo",
  color: "azul",
  icono: "herramienta",
  etiqueta: "Taller mecánico · ejemplo",
  titular: "Tu carro revisado, con diagnóstico claro antes de reparar.",
  subtitulo:
    "Agendá la revisión desde el celular y recibí la explicación de lo que necesita tu vehículo.",
  servicios: [
    { nombre: "Diagnóstico general", detalle: "Revisamos y te explicamos qué encontramos antes de cualquier trabajo.", duracion: "1 hora", icono: "herramienta" },
    { nombre: "Cambio de aceite", detalle: "Aceite y filtro según el manual de tu vehículo.", duracion: "45 min", icono: "auto" },
    { nombre: "Frenos", detalle: "Revisión de pastillas, discos y líquido de frenos.", duracion: "Previa cita", icono: "reloj" },
  ],
  preguntas: [
    { p: "¿Tengo que dejar el carro todo el día?", r: "Depende del trabajo. Al agendar te decimos el tiempo estimado y te avisamos cuando esté listo." },
    { p: "¿Me cotizan antes de reparar?", r: "Sí. Primero hacemos el diagnóstico y no empezamos ningún trabajo sin tu aprobación." },
    { p: "¿Atienden sin cita?", r: "Con cita te atendemos más rápido. Si llegás sin cita, te atendemos según el espacio disponible." },
  ],
  horario: "Lunes a sábado · horario de ejemplo",
  boton: "Agendar revisión",
};

export const MENU_SUGGESTIONS = [
  "Soda en Palmares",
  "Pizzería artesanal",
  "Cafetería de especialidad",
  "Sushi a domicilio",
  "Heladería",
  "Marisquería en Puntarenas",
];

export const WEB_SUGGESTIONS = [
  "Barbería en Naranjo",
  "Veterinaria",
  "Clínica dental",
  "Gimnasio funcional",
  "Salón de uñas",
  "Taller de motos",
];

export const REPLY_SUGGESTIONS = [
  "Hola, ¿cuánto cuesta y tienen espacio el sábado en la tarde?",
  "Quiero reservar para 6 personas el viernes a las 7 pm",
  "Mi pedido llegó incompleto y frío, qué mala experiencia",
  "¿Hacen envíos a Grecia? ¿Aceptan SINPE?",
];

export const REPLY_BUSINESSES = ["Barbería", "Soda", "Veterinaria", "Tienda de ropa"];

/* Respaldo sin IA: clasificación simple por palabras clave */
export function replyFallback(text: string, negocio: string): ReplyData {
  const t = text.toLowerCase();
  const queja = /(mal|frío|frio|incomplet|tarde|nunca|queja|pésim|pesim|molest)/.test(t);
  const reserva = /(reserv|campo|cita|agend|espacio)/.test(t);
  const precio = /(cuánto|cuanto|precio|cuesta|cobran|vale)/.test(t);
  const envio = /(envío|envio|express|domicilio|sinpe)/.test(t);
  if (queja)
    return {
      intencion: "Queja",
      urgencia: "Alta",
      resumen: "Cliente molesto por un problema con su pedido o atención.",
      faltan: ["Número de pedido", "Qué faltó o falló"],
      respuesta:
        "Hola, lamentamos mucho lo que pasó y gracias por avisarnos. Queremos resolverlo hoy mismo: ¿nos compartís tu número de pedido y qué fue lo que faltó? Te proponemos [solución: reposición o devolución].",
      siguiente: "Responder en menos de 15 minutos y ofrecer solución",
    };
  if (reserva)
    return {
      intencion: "Reserva",
      urgencia: "Media",
      resumen: `Quiere reservar o agendar en ${negocio.toLowerCase()}.`,
      faltan: ["Disponibilidad", "Nombre de la reserva"],
      respuesta:
        "¡Hola! Con gusto te ayudamos con la reserva. Para esa fecha tenemos [disponibilidad]. ¿Nos confirmás tu nombre y la hora que preferís para dejarlo apartado?",
      siguiente: "Revisar agenda y confirmar el espacio",
    };
  if (precio || envio)
    return {
      intencion: precio ? "Precio" : "Información",
      urgencia: "Media",
      resumen: "Consulta de precio, envío o forma de pago.",
      faltan: ["Precio", "Zonas de envío"],
      respuesta:
        "¡Hola! Gracias por escribirnos. El precio es [precio] y hacemos envíos a [zonas]. Aceptamos [formas de pago]. ¿Te ayudamos a hacer el pedido?",
      siguiente: "Completar precio y zonas, luego responder",
    };
  return {
    intencion: "Información",
    urgencia: "Baja",
    resumen: "Consulta general sobre el negocio.",
    faltan: ["Dato solicitado"],
    respuesta:
      "¡Hola! Gracias por escribirnos. Con gusto te ayudamos: [respuesta a la consulta]. ¿Hay algo más en lo que te podamos ayudar?",
    siguiente: "Completar la información y responder",
  };
}
