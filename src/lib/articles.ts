// Blog articles. Each one answers a real search question and links to the matching service page.
// Keep claims general and verifiable; business facts must come from business.ts.

export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  service: string; // slug in services.ts
  summary: string; // direct answer in the first lines: what AI assistants quote
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "testigo-check-engine-encendido-que-hacer",
    title: "Se encendió el testigo de motor (check engine): qué significa y qué hacer",
    description: "Luz de check engine fija o parpadeando: qué significa, cuándo puedes seguir manejando y cuándo detenerte. Guía de JMotors, taller mecánico en Concón.",
    published: "2026-11-30",
    updated: "2026-11-30",
    service: "diagnostico-automotriz",
    summary: "El testigo de motor indica que el computador del auto detectó una falla en el motor o en el sistema de emisiones. Si está fijo y el auto anda normal, agenda un diagnóstico pronto; si parpadea, el motor tironea o sube la temperatura, detén el auto en un lugar seguro.",
    sections: [
      {
        heading: "Qué significa la luz de check engine",
        paragraphs: [
          "El vehículo tiene sensores que controlan la mezcla de aire y combustible, el encendido, las emisiones y otros sistemas. Cuando uno de ellos entrega un valor fuera de rango, el computador guarda un código de falla y enciende el testigo.",
          "La causa puede ser simple, como una tapa de combustible mal cerrada, o algo que requiere reparación, como una bobina, un sensor de oxígeno o un problema en el catalizador.",
        ],
      },
      {
        heading: "Luz fija o luz parpadeando: la diferencia importa",
        paragraphs: ["No es lo mismo un testigo fijo que uno intermitente."],
        list: [
          "Fija y el auto anda normal: puedes circular con precaución y agendar un diagnóstico en los próximos días.",
          "Parpadeando: suele indicar fallas de encendido que pueden dañar el catalizador. Reduce la velocidad y lleva el auto al taller lo antes posible.",
          "Con tirones, humo, olor a quemado o temperatura alta: detén el vehículo en un lugar seguro y no sigas manejando.",
        ],
      },
      {
        heading: "Por qué no basta con borrar el código",
        paragraphs: [
          "Con un escáner se puede apagar la luz, pero si la causa sigue ahí, vuelve a encenderse. El código indica el sistema donde se detectó la falla, no siempre la pieza dañada; por eso se confirma revisando el auto antes de cambiar repuestos.",
        ],
      },
      {
        heading: "Qué hacer en Concón si se te enciende el testigo",
        paragraphs: [
          "En JMotors, Av. Borgoño 25600, Concón, hacemos diagnóstico con escáner y revisión del vehículo de lunes a viernes de 9:00 a 17:00. Escríbenos por WhatsApp con marca, modelo, año y una foto del tablero para agendar.",
        ],
      },
    ],
  },
  {
    slug: "ruido-al-frenar-causas",
    title: "Ruido al frenar: 5 causas comunes y cuándo es urgente",
    description: "Chirrido, roce metálico o vibración al frenar: causas más comunes y señales de que necesitas revisar los frenos ya. Guía de JMotors, Concón.",
    published: "2026-11-30",
    updated: "2026-11-30",
    service: "frenos",
    summary: "La causa más común de ruido al frenar es el desgaste de las pastillas. Un chirrido agudo suele ser el aviso de desgaste; un roce metálico indica que la pastilla llegó al metal y está dañando el disco. Si además el pedal está blando o el auto se va hacia un lado, no sigas manejando.",
    sections: [
      {
        heading: "Las causas más comunes",
        paragraphs: ["Estas son las razones que más vemos cuando un auto hace ruido al frenar:"],
        list: [
          "Pastillas gastadas: muchas traen un testigo metálico que chirría cuando queda poco material.",
          "Pastilla sin material: un roce metálico fuerte significa que el soporte está rozando el disco.",
          "Discos deformados o con surcos: generan vibración en el pedal o el volante.",
          "Suciedad, polvo o humedad: un chirrido leve en las primeras frenadas de la mañana puede ser normal.",
          "Componentes sueltos o calipers que no liberan bien: ruidos, olor a quemado o una rueda más caliente que las otras.",
        ],
      },
      {
        heading: "Señales de que es urgente",
        paragraphs: ["Agenda una revisión de inmediato y evita circular si notas cualquiera de estas señales:"],
        list: [
          "El pedal se siente blando o baja casi hasta el fondo.",
          "El auto se va hacia un lado al frenar.",
          "Se encendió el testigo de frenos.",
          "Necesitas más distancia que antes para detenerte.",
        ],
      },
      {
        heading: "Cómo se resuelve",
        paragraphs: [
          "Se revisan pastillas, discos, líquido y calipers. Según el desgaste se cambian pastillas, se rectifican o reemplazan discos, o se cambia el líquido. Lo importante es revisar antes de que una pastilla gastada dañe el disco y el arreglo cueste más.",
          "En JMotors, Concón, revisamos tus frenos y te enviamos la cotización antes de reparar. Agenda por WhatsApp de lunes a viernes.",
        ],
      },
    ],
  },
  {
    slug: "cada-cuantos-kilometros-cambiar-aceite",
    title: "¿Cada cuántos kilómetros se cambia el aceite del auto?",
    description: "Cada cuántos km cambiar el aceite según el tipo de aceite y la pauta del fabricante, y por qué también importa el tiempo. Guía de JMotors, taller en Concón.",
    published: "2026-11-30",
    updated: "2026-11-30",
    service: "cambio-de-aceite-y-filtros",
    summary: "Depende de la pauta del fabricante y del tipo de aceite: en general va desde unos 5.000 km con aceite mineral hasta 10.000 km o más con sintético. Además, se recomienda cambiarlo al menos una vez al año aunque recorras pocos kilómetros.",
    sections: [
      {
        heading: "La regla: lo que dice el manual",
        paragraphs: [
          "Cada fabricante define el intervalo para su motor, en kilómetros y en meses: lo que se cumpla primero. Esa información está en el manual del vehículo o en la pauta de mantención.",
        ],
      },
      {
        heading: "Referencias según el tipo de aceite",
        paragraphs: ["Como orientación general, siempre subordinada a la pauta de tu auto:"],
        list: [
          "Aceite mineral: intervalos más cortos, del orden de 5.000 km.",
          "Aceite semisintético: del orden de 7.000 a 8.000 km.",
          "Aceite sintético: del orden de 10.000 km o más, según el fabricante.",
        ],
      },
      {
        heading: "Cuándo conviene adelantarlo",
        paragraphs: ["Las condiciones de uso exigentes desgastan más el aceite:"],
        list: [
          "Trayectos cortos y frecuentes, en los que el motor no alcanza su temperatura.",
          "Tráfico detenido, cuestas o remolque de carga.",
          "Caminos de tierra o con mucho polvo.",
        ],
      },
      {
        heading: "Y el filtro",
        paragraphs: [
          "El filtro de aceite se cambia junto con el aceite. Los filtros de aire y de habitáculo se revisan en cada mantención y se cambian según su estado y la pauta.",
          "En JMotors, Concón, cotizamos el cambio de aceite y filtros según marca, modelo y año. La revisión por kilometraje cuesta $30.000 y la mantención se cotiza aparte.",
        ],
      },
    ],
  },
  {
    slug: "preparar-auto-revision-tecnica",
    title: "Cómo preparar tu auto para la revisión técnica y no ser rechazado",
    description: "Checklist para pasar la revisión técnica en Chile: luces, frenos, neumáticos, emisiones y documentos. Guía de JMotors, taller mecánico en Concón.",
    published: "2026-11-30",
    updated: "2026-11-30",
    service: "revision-tecnica",
    summary: "Antes de ir a la planta revisa que funcionen todas las luces, que no haya testigos encendidos, que los frenos y la suspensión estén en buen estado, que los neumáticos tengan dibujo suficiente y que lleves el permiso de circulación, el SOAP y el certificado anterior.",
    sections: [
      {
        heading: "Checklist antes de ir a la planta",
        paragraphs: ["Estos son los puntos que más rechazos causan:"],
        list: [
          "Luces: bajas, altas, intermitentes, freno, retroceso y patente.",
          "Testigos encendidos en el tablero, en especial motor, ABS y airbag.",
          "Frenos: eficacia y equilibrio entre ruedas, freno de mano.",
          "Dirección y suspensión: holguras, amortiguadores y bujes.",
          "Neumáticos: profundidad del dibujo y estado general.",
          "Vidrios y espejos sin trizaduras que afecten la visión.",
          "Emisiones de gases y fugas de aceite.",
          "Bocina y limpiaparabrisas.",
        ],
      },
      {
        heading: "Documentos",
        paragraphs: [
          "Normalmente se pide el permiso de circulación vigente, el seguro obligatorio (SOAP) y el certificado de revisión técnica anterior. Confirma los requisitos con la planta antes de ir.",
        ],
      },
      {
        heading: "Si te rechazan",
        paragraphs: [
          "La planta entrega un informe con las observaciones. Corrígelas y vuelve dentro del plazo indicado.",
          "En JMotors, Concón, revisamos el auto antes de la planta y corregimos observaciones de frenos, luces, suspensión, fugas y mecánica en general. No trabajamos neumáticos ni vidrios.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);
