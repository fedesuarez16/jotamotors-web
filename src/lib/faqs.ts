import { business, formatCLP } from "./business";

const price = business.referencePrices[0];

// Written as direct question → concrete answer: the format Google and AI assistants quote verbatim.
export const faqGroups: { title: string; faqs: [string, string][] }[] = [
  {
    title: "Agenda y horarios",
    faqs: [
      ["¿Cuál es el horario de JMotors?", `${business.hours.label}. ${business.hours.closedLabel}.`],
      ["¿Cómo agendo una hora?", `Escríbenos por WhatsApp al ${business.whatsapp.display} con la marca, el modelo, el año del auto y qué necesitas. Coordinamos una hora de lunes a viernes entre 9:00 y 17:00 y tu visita queda agendada cuando te confirmamos día y hora por el chat.`],
      ["¿Atienden los sábados?", "No. El taller atiende de lunes a viernes. Si nos escribes un fin de semana, te contactamos el lunes para coordinar."],
      ["¿Puedo llegar sin hora?", "Te recomendamos agendar por WhatsApp para asegurar que podamos recibir tu auto. Así evitas esperas."],
    ],
  },
  {
    title: "Precios y cotizaciones",
    faqs: [
      ["¿Cuánto cuesta la revisión por kilometraje?", `${formatCLP(price.price)} pesos chilenos. ${price.note}`],
      ["¿Cuánto cuesta revisar mi auto?", `Salvo la revisión por kilometraje (${formatCLP(price.price)}), el valor depende del vehículo y del trabajo. Envíanos marca, modelo y año y te mandamos la cotización por correo antes de hacer cualquier trabajo.`],
      ["¿Dan precios por WhatsApp?", "Por WhatsApp te pedimos los datos del vehículo y la cotización formal llega a tu correo. Solo trabajamos con tu aprobación."],
    ],
  },
  {
    title: "Servicios",
    faqs: [
      ["¿Qué servicios realiza JMotors?", "Mantención por kilometraje, cambio de aceite y filtros, frenos, diagnóstico con escáner, aire acondicionado, mecánica general y reparaciones, y preparación para la revisión técnica."],
      ["¿Qué servicios no realizan?", `No realizamos ${business.notOffered.join(", ")}. Todo el resto de la mecánica automotriz sí.`],
      ["¿Hacen trabajos eléctricos?", "Depende del problema. Cuéntanos por WhatsApp qué falla eléctrica tiene tu auto y el equipo te confirma si podemos hacerlo."],
      ["¿Puedo consultar aunque no sepa qué falla?", "Sí. Cuéntanos qué notas: un ruido, una vibración, un testigo o un cambio al conducir. Puedes enviar fotos o videos por WhatsApp. La causa se confirma con la revisión del vehículo."],
      ["¿Cuánto tiempo tendré que dejar el auto?", "Depende del servicio y de lo que se encuentre en la revisión. Te damos la duración estimada al coordinar la visita."],
    ],
  },
  {
    title: "Ubicación y zonas",
    faqs: [
      ["¿Dónde está el taller?", `En ${business.address.street}, ${business.address.city}, ${business.address.region}, Chile.`],
      ["¿Atienden clientes de Viña del Mar y Reñaca?", `Sí. Recibimos autos de ${business.areasServed.join(", ")}. Te esperamos en nuestro taller de Concón.`],
    ],
  },
];

export const allFaqs = faqGroups.flatMap((group) => group.faqs);

export const homeFaqs: [string, string][] = [
  faqGroups[1].faqs[1],
  faqGroups[0].faqs[0],
  faqGroups[0].faqs[1],
  faqGroups[1].faqs[0],
  faqGroups[2].faqs[1],
  faqGroups[2].faqs[3],
  faqGroups[3].faqs[0],
];
