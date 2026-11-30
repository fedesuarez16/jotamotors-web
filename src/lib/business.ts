// Single source of truth for every business fact shown on the site, in JSON-LD, sitemap and llms.txt.
// Google, the Google Business Profile and AI assistants penalize contradictions: change a fact HERE only.
// Verified source (2026-11-30): WhatsApp assistant system prompt maintained by the owner + current site.
// Fields set to null are UNCONFIRMED and are not rendered anywhere until the owner confirms them.

export const SITE_URL = "https://www.jmotorsconcon.com";

export const business = {
  name: "JMotors",
  legalLikeName: "JMotors Servicio Automotriz",
  alternateNames: ["JMotors Concón", "JotaMotors", "Jota Motors"],
  slogan: "Mecánica automotriz en Concón. Agenda por WhatsApp.",
  description:
    "JMotors es un taller mecánico en Av. Borgoño 25600, Concón (Región de Valparaíso, Chile). Realiza mantención por kilometraje, cambio de aceite y filtros, frenos, diagnóstico con escáner, aire acondicionado y mecánica general. Atiende de lunes a viernes de 9:00 a 17:00 con hora agendada por WhatsApp.",
  address: {
    street: "Av. Borgoño 25600",
    city: "Concón",
    region: "Región de Valparaíso",
    regionCode: "CL-VS",
    country: "CL",
    countryName: "Chile",
  },
  phone: { display: "+56 9 9131 8078", e164: "+56991318078" },
  whatsapp: { display: "+56 9 4095 5661", number: "56940955661" },
  email: "jotamotors.concon@gmail.com",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=JMotors+Av.+Borgo%C3%B1o+25600+Conc%C3%B3n+Chile",
  mapsEmbedUrl: "https://maps.google.com/maps?q=Av.%20Borgo%C3%B1o%2025600%2C%20Conc%C3%B3n%2C%20Chile&z=15&output=embed",
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const,
    opens: "09:00",
    closes: "17:00",
    label: "Lunes a viernes de 9:00 a 17:00",
    closedLabel: "Sábados, domingos y festivos: cerrado",
  },
  booking: "Las horas se agendan por WhatsApp de lunes a viernes, entre 9:00 y 17:00. La visita queda confirmada cuando el taller confirma día y hora por el chat.",
  referencePrices: [
    {
      name: "Revisión por kilometraje",
      serviceSlug: "mantencion-por-kilometraje",
      price: 30000,
      currency: "CLP",
      note: "Valor de la revisión en sí. No incluye la mantención (aceite, filtros, insumos ni mano de obra), que se cotiza según el vehículo.",
    },
  ],
  quoteRule: "Los demás trabajos se cotizan según marca, modelo y año del vehículo. La cotización se envía por correo antes de hacer el trabajo.",
  notOffered: [
    "vulcanización y reparación de neumáticos",
    "ruedas y llantas",
    "alineación y balanceo",
    "parabrisas y cambio de vidrios",
    "desabolladura y pintura",
    "grabado de patente",
    "audio o radio",
  ],
  // Communes whose drivers come to the workshop in Concón.
  areasServed: ["Concón", "Reñaca", "Viña del Mar", "Quintero", "Puchuncaví", "Valparaíso"],
  // ---- UNCONFIRMED: fill in with the owner, then they render automatically ----
  foundingYear: null as number | null,
  yearsOfExperience: null as number | null,
  brandsServiced: null as string[] | null,
  warranty: null as string | null,
  paymentMethods: null as string[] | null,
  sameAs: [] as string[], // Google Business Profile, Instagram, Facebook URLs
  lastReviewed: "2026-11-30",
};

export const reviews = [
  { initials: "CS", author: "Chiu-Hui Sun Lin", text: "Super buena atención, rápida, expedita, muy amables y atentos." },
  { initials: "GH", author: "Gabriel Hormazabal", text: "Servicio profesional y de calidad" },
  { initials: "AA", author: "Addiez Arriagada", text: "Buen taller atencion de calidad 10/10" },
];

export const formatCLP = (value: number) => `$${value.toLocaleString("es-CL")}`;

export const whatsappUrl = (message = "Hola JMotors, quiero agendar una revisión para mi vehículo. ¿Qué horarios tienen disponibles?") =>
  `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region}, ${business.address.countryName}`;
