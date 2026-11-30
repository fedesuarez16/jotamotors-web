// Service pages content. Each entry becomes /servicios/[slug] with its own Service + FAQPage JSON-LD.
// Only services confirmed by the owner's catalog (see business.ts). No invented prices or durations.

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  symptoms: string[];
  includes: string[];
  howWeWork: string[];
  price?: string;
  faqs: [string, string][];
  whatsappMessage: string;
};

export const services: Service[] = [
  {
    slug: "mantencion-por-kilometraje",
    name: "Mantención por kilometraje",
    shortName: "Mantención",
    image: "aceite",
    metaTitle: "Mantención por kilometraje en Concón | Revisión $30.000 · JMotors",
    metaDescription: "Mantención por kilometraje en Concón según la pauta de tu vehículo. La revisión cuesta $30.000; aceite, filtros e insumos se cotizan aparte. Agenda por WhatsApp.",
    intro: "La mantención por kilometraje sigue la pauta que el fabricante define para tu vehículo cada cierta cantidad de kilómetros o meses. En JMotors revisamos el auto, te contamos qué corresponde según su kilometraje y te cotizamos antes de hacer cualquier trabajo.",
    symptoms: [
      "Tu auto llegó al kilometraje indicado en el manual o en el sticker del último cambio de aceite.",
      "Pasó cerca de un año desde la última mantención, aunque hayas recorrido pocos kilómetros.",
      "Vas a salir a carretera o a hacer un viaje largo.",
      "Compraste un auto usado y no sabes cuándo se le hizo la última mantención.",
    ],
    includes: [
      "Revisión del vehículo según su kilometraje y la pauta de mantención.",
      "Revisión de niveles de fluidos, frenos, correas, luces y elementos de desgaste visibles.",
      "Informe de lo que corresponde hacer ahora y lo que puede esperar.",
      "Cotización de la mantención (aceite, filtros, insumos y mano de obra) según marca, modelo y año.",
    ],
    howWeWork: [
      "Nos escribes por WhatsApp con marca, modelo, año y kilometraje.",
      "Coordinamos una hora de lunes a viernes entre 9:00 y 17:00.",
      "Revisamos el auto y te enviamos la cotización por correo antes de trabajar.",
    ],
    price: "La revisión por kilometraje cuesta $30.000. Ese valor no incluye la mantención (aceite, filtros, insumos ni mano de obra), que se cotiza según tu vehículo.",
    faqs: [
      ["¿Cuánto cuesta la revisión por kilometraje en JMotors?", "La revisión por kilometraje cuesta $30.000 pesos chilenos. No incluye la mantención en sí: el aceite, los filtros, los insumos y la mano de obra se cotizan aparte según la marca, el modelo y el año del vehículo."],
      ["¿Cada cuántos kilómetros se hace la mantención?", "Depende de la pauta del fabricante de tu vehículo, que aparece en el manual. Muchos autos la indican cada 10.000 kilómetros o cada 12 meses, pero varía según el modelo y el tipo de aceite. Si no tienes el manual, envíanos marca, modelo y año y te orientamos."],
      ["¿Hacer la mantención en un taller independiente afecta la garantía de fábrica?", "Revisa las condiciones de la garantía de tu vehículo con la marca o el concesionario. Muchas garantías exigen cumplir la pauta y guardar los comprobantes del servicio, así que conserva siempre la boleta y el detalle de lo realizado."],
    ],
    whatsappMessage: "Hola JMotors, quiero agendar la revisión por kilometraje. Mi vehículo es (marca, modelo, año) y tiene ___ km.",
  },
  {
    slug: "cambio-de-aceite-y-filtros",
    name: "Cambio de aceite y filtros",
    shortName: "Aceite y filtros",
    image: "aceite",
    metaTitle: "Cambio de aceite y filtros en Concón | JMotors",
    metaDescription: "Cambio de aceite y filtros en Concón con el aceite que especifica el fabricante de tu auto. Cotiza por WhatsApp con marca, modelo y año. Lunes a viernes 9:00–17:00.",
    intro: "El aceite lubrica y enfría el motor; con el uso pierde sus propiedades y el filtro se satura. En JMotors hacemos el cambio de aceite y filtros con el tipo y la viscosidad que indica el fabricante de tu vehículo.",
    symptoms: [
      "Se cumplió el kilometraje o la fecha del sticker del último cambio.",
      "Se encendió el testigo de presión de aceite o de servicio.",
      "El aceite se ve muy oscuro, espeso o el nivel baja entre cambios.",
      "El motor suena más áspero o con golpeteos al arrancar.",
    ],
    includes: [
      "Cambio de aceite de motor con la especificación del fabricante.",
      "Cambio de filtro de aceite.",
      "Revisión y, si corresponde, cambio de filtro de aire y de filtro de habitáculo (polen).",
      "Revisión visual de fugas y niveles.",
    ],
    howWeWork: [
      "Envíanos marca, modelo, año y kilometraje por WhatsApp.",
      "Te cotizamos aceite y filtros según tu vehículo y te enviamos la cotización por correo.",
      "Agendamos la hora y realizamos el cambio en el taller.",
    ],
    faqs: [
      ["¿Qué aceite le ponen a mi auto?", "El que especifica el fabricante para tu motor: tipo (mineral, semisintético o sintético) y viscosidad (por ejemplo 5W-30). Está indicado en el manual del vehículo y lo verificamos con marca, modelo y año."],
      ["¿Cuánto cuesta el cambio de aceite?", "Depende del motor, la cantidad de litros y el tipo de aceite y filtros. Escríbenos marca, modelo y año por WhatsApp y te enviamos la cotización por correo."],
      ["¿Cada cuánto cambio el aceite?", "Según la pauta del fabricante, que puede ir desde unos 5.000 hasta más de 10.000 kilómetros dependiendo del motor y del tipo de aceite. Respeta también el plazo en meses aunque uses poco el auto, porque el aceite se degrada con el tiempo."],
    ],
    whatsappMessage: "Hola JMotors, quiero cotizar cambio de aceite y filtros. Mi vehículo es (marca, modelo, año) y tiene ___ km.",
  },
  {
    slug: "frenos",
    name: "Revisión y reparación de frenos",
    shortName: "Frenos",
    image: "frenos",
    metaTitle: "Frenos en Concón: pastillas, discos y líquido | JMotors",
    metaDescription: "¿Ruido, vibración o pedal blando al frenar? Revisión y cambio de pastillas, discos y líquido de frenos en Concón. Agenda por WhatsApp en JMotors.",
    intro: "Los frenos son el sistema de seguridad más importante del auto. Si notas un cambio al frenar, no esperes: revisamos pastillas, discos, líquido y el resto del sistema y te explicamos qué necesita tu vehículo antes de reparar.",
    symptoms: [
      "Chirrido o ruido metálico al frenar.",
      "Vibración en el volante o el pedal al frenar.",
      "El pedal se siente blando, baja más de lo normal o hay que pisarlo más fuerte.",
      "El auto se va hacia un lado al frenar.",
      "Se encendió el testigo de frenos en el tablero.",
    ],
    includes: [
      "Inspección de pastillas, discos, tambores y balatas.",
      "Revisión del nivel y estado del líquido de frenos.",
      "Cambio de pastillas, discos o líquido según el diagnóstico.",
      "Prueba del vehículo después del trabajo.",
    ],
    howWeWork: [
      "Cuéntanos por WhatsApp qué notas al frenar y qué auto es.",
      "Agendamos una revisión de lunes a viernes.",
      "Te informamos qué hay que cambiar y te enviamos la cotización antes de reparar.",
    ],
    faqs: [
      ["¿Cada cuánto se cambian las pastillas de freno?", "No hay un kilometraje fijo: depende del vehículo, del tipo de pastilla y de cómo y dónde manejas. Lo correcto es revisarlas en cada mantención y cambiarlas cuando el espesor llega al mínimo o aparecen ruidos."],
      ["¿Puedo seguir manejando si los frenos hacen ruido?", "Un ruido al frenar suele indicar desgaste y conviene revisarlo cuanto antes. Si el pedal está blando, el auto se va hacia un lado o se encendió el testigo de frenos, evita circular y agenda una revisión."],
      ["¿Cada cuánto se cambia el líquido de frenos?", "Muchos fabricantes recomiendan cambiarlo cada dos años, porque absorbe humedad y pierde eficacia. Revisa la pauta de tu vehículo o consúltanos con marca, modelo y año."],
    ],
    whatsappMessage: "Hola JMotors, quiero agendar una revisión de frenos. Mi vehículo es (marca, modelo, año) y al frenar noto lo siguiente:",
  },
  {
    slug: "diagnostico-automotriz",
    name: "Diagnóstico automotriz con escáner",
    shortName: "Diagnóstico",
    image: "revision",
    metaTitle: "Diagnóstico automotriz y testigo de motor en Concón | JMotors",
    metaDescription: "¿Se encendió el check engine o un testigo del tablero? Diagnóstico con escáner y revisión en JMotors, Concón. Cuéntanos el síntoma por WhatsApp.",
    intro: "Cuando se enciende un testigo o el auto hace algo raro, el primer paso es saber por qué. Leemos los códigos de falla con escáner y los contrastamos con la revisión del vehículo, para reparar la causa y no solo apagar la luz.",
    symptoms: [
      "Se encendió el testigo de motor (check engine) u otro testigo del tablero.",
      "El auto tironea, pierde fuerza o se apaga.",
      "Consume más combustible de lo normal.",
      "Cuesta arrancar o el motor tiembla en ralentí.",
      "Escuchas un ruido nuevo y no sabes de dónde viene.",
    ],
    includes: [
      "Lectura de códigos de falla con escáner.",
      "Revisión física de los sistemas relacionados con la falla.",
      "Explicación de la causa probable y de las alternativas de reparación.",
      "Cotización de la reparación antes de trabajar.",
    ],
    howWeWork: [
      "Envíanos por WhatsApp el síntoma; puedes adjuntar fotos del tablero o videos del ruido.",
      "Agendamos la revisión en el taller.",
      "Te explicamos lo encontrado y te cotizamos la reparación.",
    ],
    faqs: [
      ["¿Qué hago si se enciende la luz de check engine?", "Si la luz está fija y el auto anda normal, agenda una revisión pronto. Si parpadea, el motor tironea, sale humo o sube la temperatura, detén el vehículo en un lugar seguro y no sigas manejando."],
      ["¿El escáner dice exactamente qué está fallando?", "El escáner indica el sistema o el sensor donde se detectó la falla, no siempre la pieza dañada. Por eso el código se confirma con la revisión del vehículo antes de cambiar repuestos."],
      ["¿Pueden diagnosticar un ruido por WhatsApp?", "Un video del ruido ayuda a orientarnos, pero la causa se confirma revisando el auto en el taller. No damos diagnósticos definitivos por chat."],
    ],
    whatsappMessage: "Hola JMotors, se encendió un testigo / mi auto presenta una falla. Mi vehículo es (marca, modelo, año) y el síntoma es:",
  },
  {
    slug: "aire-acondicionado-automotriz",
    name: "Aire acondicionado automotriz",
    shortName: "Aire acondicionado",
    image: "taller",
    metaTitle: "Aire acondicionado automotriz en Concón | JMotors",
    metaDescription: "¿El aire de tu auto no enfría o tiene mal olor? Revisión y reparación de aire acondicionado automotriz en Concón. Agenda por WhatsApp en JMotors.",
    intro: "Un aire acondicionado que no enfría suele tener poca carga de gas, una fuga o una falla en el compresor o el electroventilador. Revisamos el sistema completo para encontrar la causa antes de recargar.",
    symptoms: [
      "El aire sale tibio o enfría menos que antes.",
      "Sale mal olor por las rejillas.",
      "Se escucha un ruido al encender el aire.",
      "Los vidrios se empañan y cuesta desempañarlos.",
    ],
    includes: [
      "Revisión de funcionamiento y temperatura de salida.",
      "Revisión de fugas, compresor y electroventilador.",
      "Carga de gas refrigerante cuando corresponde.",
      "Revisión o cambio del filtro de habitáculo.",
    ],
    howWeWork: [
      "Cuéntanos qué pasa con el aire y qué auto es.",
      "Agendamos la revisión del sistema.",
      "Te cotizamos la reparación o la carga antes de hacerla.",
    ],
    faqs: [
      ["¿Por qué el aire de mi auto no enfría?", "Las causas más comunes son poca carga de refrigerante por una fuga, un compresor que no acopla, un electroventilador que no funciona o un filtro de habitáculo tapado. Hay que revisar el sistema para saber cuál es."],
      ["¿Basta con recargar el gas?", "Si el sistema perdió gas es porque hay una fuga. Recargar sin revisar puede resolverlo por poco tiempo; por eso revisamos el sistema antes de cargar."],
      ["¿Cuándo conviene revisar el aire acondicionado?", "Antes del verano y cada vez que notes que enfría menos, hace ruido o tiene mal olor."],
    ],
    whatsappMessage: "Hola JMotors, quiero revisar el aire acondicionado de mi auto. Mi vehículo es (marca, modelo, año) y el problema es:",
  },
  {
    slug: "mecanica-general",
    name: "Mecánica general y reparaciones",
    shortName: "Mecánica general",
    image: "taller",
    metaTitle: "Mecánica general en Concón: reparaciones y mantención | JMotors",
    metaDescription: "Taller de mecánica general en Concón: suspensión, correas, embrague, refrigeración y reparaciones. Revisamos y cotizamos antes de reparar. Agenda por WhatsApp.",
    intro: "Además de la mantención, hacemos reparaciones de mecánica general en vehículos livianos. Revisamos el auto, te explicamos qué encontramos y te cotizamos antes de hacer el trabajo.",
    symptoms: [
      "Ruidos en la suspensión al pasar lomos o baches.",
      "El motor se calienta o pierde refrigerante.",
      "El embrague patina o cuesta pasar los cambios.",
      "Ruidos o chirridos en las correas.",
      "Fugas de aceite o de líquidos bajo el auto.",
    ],
    includes: [
      "Revisión de suspensión, dirección y tren delantero.",
      "Sistema de refrigeración: radiador, mangueras, termostato y bomba de agua.",
      "Correas, embrague y otros componentes de desgaste.",
      "Reparación con cotización previa.",
    ],
    howWeWork: [
      "Describe el problema por WhatsApp, con fotos o videos si puedes.",
      "Agendamos la revisión en el taller.",
      "Cotizamos y reparamos solo lo que apruebes.",
    ],
    faqs: [
      ["¿Qué servicios no hacen en JMotors?", "No hacemos vulcanización ni reparación de neumáticos, ruedas y llantas, alineación y balanceo, parabrisas ni cambio de vidrios, desabolladura y pintura, grabado de patente ni audio o radio. Todo el resto de la mecánica automotriz sí."],
      ["¿Hacen trabajos eléctricos?", "Depende del problema. Cuéntanos por WhatsApp qué falla eléctrica tiene tu auto y el equipo te confirma si podemos hacerlo."],
      ["¿Reparan sin avisar el costo?", "No. Primero revisamos, después te enviamos la cotización por correo y solo trabajamos con tu aprobación."],
    ],
    whatsappMessage: "Hola JMotors, quiero consultar por una reparación. Mi vehículo es (marca, modelo, año) y el problema es:",
  },
  {
    slug: "revision-tecnica",
    name: "Preparación y gestión de revisión técnica",
    shortName: "Revisión técnica",
    image: "revision",
    metaTitle: "Revisión técnica en Concón: preparación del auto | JMotors",
    metaDescription: "Prepara tu auto antes de la revisión técnica en Concón: luces, frenos, emisiones y neumáticos a la vista. Consulta por la gestión en JMotors por WhatsApp.",
    intro: "Rechazar la revisión técnica significa volver a la planta y perder tiempo. Antes de ir, revisamos los puntos que más suelen causar rechazo y te contamos cómo funciona la gestión de tu revisión con nuestro equipo.",
    symptoms: [
      "Se acerca el mes de tu revisión técnica según el último dígito de la patente.",
      "Te rechazaron en la planta y necesitas corregir observaciones.",
      "Tienes un testigo encendido o luces quemadas.",
    ],
    includes: [
      "Revisión previa de luces, frenos, dirección y suspensión.",
      "Revisión de fugas y de testigos encendidos.",
      "Corrección de observaciones de un rechazo, cuando corresponde a servicios que realizamos.",
      "Información sobre la gestión de la revisión técnica con el taller.",
    ],
    howWeWork: [
      "Escríbenos por WhatsApp con tu vehículo y el mes de tu revisión.",
      "Te contamos qué incluye la gestión y qué documentos necesitas.",
      "Agendamos la revisión previa en el taller.",
    ],
    faqs: [
      ["¿Qué revisan en la planta de revisión técnica?", "Entre otros puntos: luces, frenos, dirección, suspensión, neumáticos, vidrios, emisiones de gases y documentación del vehículo. Una revisión previa reduce el riesgo de rechazo."],
      ["¿Qué documentos necesito para la revisión técnica?", "Normalmente el permiso de circulación vigente, el seguro obligatorio (SOAP) y el certificado de revisión técnica anterior. Confirma los requisitos con la planta antes de ir."],
      ["Si me rechazan por neumáticos o vidrios, ¿lo resuelven?", "No, esos servicios no los hacemos. Sí corregimos observaciones de frenos, luces, suspensión, fugas y mecánica en general."],
    ],
    whatsappMessage: "Hola JMotors, me interesa preparar / gestionar la revisión técnica. Mi vehículo es (marca, modelo, año). ¿Qué incluye y qué necesito llevar?",
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
