import { articles } from "@/lib/articles";
import { business, formatCLP, fullAddress, SITE_URL } from "@/lib/business";
import { allFaqs } from "@/lib/faqs";
import { services } from "@/lib/services";

// llms.txt: a plain-text summary for AI assistants (https://llmstxt.org). Generated from business.ts so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const price = business.referencePrices[0];
  const optional = [
    business.yearsOfExperience && `- Experiencia: ${business.yearsOfExperience} años`,
    business.brandsServiced && `- Marcas: ${business.brandsServiced.join(", ")}`,
    business.warranty && `- Garantía: ${business.warranty}`,
    business.paymentMethods && `- Medios de pago: ${business.paymentMethods.join(", ")}`,
  ].filter(Boolean);
  const body = `# ${business.name} — Taller mecánico en Concón, Chile

> ${business.description}

## Datos clave
- Nombre: ${business.name} (también conocido como ${business.alternateNames.join(", ")})
- Dirección: ${fullAddress}
- Horario: ${business.hours.label}. ${business.hours.closedLabel}.
- Agenda: ${business.booking}
- WhatsApp: ${business.whatsapp.display}
- Teléfono: ${business.phone.display}
- Correo: ${business.email}
- Precio de referencia: ${price.name} ${formatCLP(price.price)} ${price.currency}. ${price.note}
- Cotizaciones: ${business.quoteRule}
- Zonas atendidas: ${business.areasServed.join(", ")}
- No realiza: ${business.notOffered.join(", ")}
${optional.map((line) => `${line}\n`).join("")}- Información revisada: ${business.lastReviewed}

## Servicios
${services.map((s) => `- [${s.name}](${SITE_URL}/servicios/${s.slug}): ${s.metaDescription}`).join("\n")}

## Preguntas frecuentes
${allFaqs.map(([q, a]) => `- ${q} ${a}`).join("\n")}

## Artículos
${articles.map((a) => `- [${a.title}](${SITE_URL}/blog/${a.slug}): ${a.summary}`).join("\n")}

## Páginas
- [Inicio](${SITE_URL}/)
- [Nosotros](${SITE_URL}/nosotros)
- [Zonas atendidas](${SITE_URL}/zonas-atendidas)
- [Servicio automotriz en Viña del Mar](${SITE_URL}/servicio-automotriz-vina-del-mar)
- [Preguntas frecuentes](${SITE_URL}/preguntas-frecuentes)
`;
  return new Response(body.replace(/\n{3,}/g, "\n\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
