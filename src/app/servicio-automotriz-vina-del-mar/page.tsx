import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, Breadcrumbs, FaqList, Icon, JsonLd, MapEmbed, PageHero, WhatsAppCTA } from "@/components/ui";
import { business, formatCLP, SITE_URL } from "@/lib/business";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { services } from "@/lib/services";

// Target keyword: "servicio automotriz en Viña del Mar".
// The workshop is in Concón: the page says so plainly (no fake Viña address), and competes on organic results.
const PATH = "/servicio-automotriz-vina-del-mar";
const price = business.referencePrices[0];

export const metadata: Metadata = {
  title: "Servicio automotriz en Viña del Mar | JMotors Concón",
  description: `Servicio automotriz para Viña del Mar y Reñaca: mantención, frenos, diagnóstico y aire acondicionado. Revisión por kilometraje ${formatCLP(price.price)}. Taller en Av. Borgoño, Concón.`,
  alternates: { canonical: PATH },
  openGraph: { title: "Servicio automotriz en Viña del Mar · JMotors", description: "Mantención, frenos, diagnóstico y aire acondicionado para autos de Viña del Mar. Agenda por WhatsApp.", images: [{ url: "/landing/taller.jpg" }] },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Zonas atendidas", "/zonas-atendidas"], ["Servicio automotriz en Viña del Mar", PATH]];

const faqs: [string, string][] = [
  ["¿JMotors tiene taller en Viña del Mar?", `No. Nuestro taller está en ${business.address.street}, Concón, por la avenida costera que conecta Reñaca con Concón. Recibimos muchos autos de Viña del Mar con hora agendada por WhatsApp.`],
  ["¿Qué servicio automotriz hacen para autos de Viña del Mar?", "Mantención por kilometraje, cambio de aceite y filtros, frenos, diagnóstico con escáner, aire acondicionado, mecánica general y preparación para la revisión técnica."],
  ["¿Cuánto cuesta la mantención de mi auto si vengo desde Viña?", `Lo mismo que para cualquier cliente: la revisión por kilometraje cuesta ${formatCLP(price.price)} y la mantención (aceite, filtros, insumos y mano de obra) se cotiza según marca, modelo y año. Te enviamos la cotización por correo antes de trabajar.`],
  ["¿Qué horario tienen?", `${business.hours.label}. ${business.hours.closedLabel}. Agenda por WhatsApp al ${business.whatsapp.display} para llegar con hora.`],
  ["¿Qué servicios no hacen?", `No realizamos ${business.notOffered.join(", ")}.`],
];

export default function VinaPage() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema(crumbs),
        faqSchema(faqs),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Servicio automotriz en Viña del Mar",
          serviceType: "Servicio automotriz y mecánica general",
          url: `${SITE_URL}${PATH}`,
          provider: { "@id": `${SITE_URL}/#taller` },
          areaServed: [{ "@type": "City", name: "Viña del Mar" }, { "@type": "Place", name: "Reñaca" }],
          offers: { "@type": "Offer", name: price.name, price: price.price, priceCurrency: price.currency, description: price.note },
        },
      ]} />
      <PageHero
        eyebrow="VIÑA DEL MAR · REÑACA · CONCÓN"
        title={<>Servicio automotriz<br />para Viña del Mar.</>}
        intro={`Mantención, frenos, diagnóstico y aire acondicionado para autos de Viña del Mar y Reñaca. Nuestro taller está en ${business.address.street}, Concón, siguiendo la costa: agenda por WhatsApp y te recibimos con hora.`}
      >
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-content-grid">
        <article className="jm-prose">
          <div className="jm-content-image"><Image src="/landing/taller.jpg" alt="Taller JMotors, servicio automotriz para clientes de Viña del Mar" fill sizes="(max-width: 1023px) 100vw, 60vw" priority /></div>

          <h2>Servicio automotriz cerca de Viña del Mar</h2>
          <p>Si vives o trabajas en Viña del Mar, JMotors te queda por la ruta costera: Av. Borgoño conecta Reñaca con Concón y nuestro taller está en el número 25600. Muchos clientes de Viña aprovechan el trayecto para dejar el auto en su mantención o en una revisión de frenos.</p>
          <p>Trabajamos con hora agendada por WhatsApp, de lunes a viernes de 9:00 a 17:00. Así llegas, dejas el auto y sabes de antemano qué se va a revisar.</p>

          <h2>Servicios para tu auto</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.name}</Link></li>)}</ul>

          <h2>Precio de referencia</h2>
          <p className="jm-price">La revisión por kilometraje cuesta {formatCLP(price.price)}. {price.note}</p>
          <p>{business.quoteRule}</p>

          <h2>Por qué clientes de Viña del Mar eligen JMotors</h2>
          <ul>
            <li><strong>Cotización antes de reparar:</strong> te la enviamos por correo y solo trabajamos con tu aprobación.</li>
            <li><strong>Agenda simple:</strong> todo por WhatsApp, sin formularios ni llamadas.</li>
            <li><strong>Atención personalizada:</strong> te explicamos qué encontramos y qué puede esperar.</li>
            <li><strong>Claridad:</strong> te decimos desde el inicio lo que no hacemos, para que no pierdas el viaje.</li>
          </ul>

          <h2>Cómo llegar desde Viña del Mar</h2>
          <p>Toma la costa hacia el norte por Reñaca y sigue por Av. Borgoño hasta el 25600, en Concón.</p>
          <MapEmbed />

          <WhatsAppCTA message="Hola JMotors, vengo desde Viña del Mar y quiero agendar una revisión. Mi vehículo es (marca, modelo, año) y necesito:">Agendar desde Viña del Mar</WhatsAppCTA>

          <h2>Preguntas frecuentes</h2>
          <FaqList faqs={faqs} />

          <p><Link href="/zonas-atendidas" className="jm-text-link">Ver todas las zonas atendidas <Icon name="arrow" /></Link></p>
        </article>
        <aside className="jm-aside"><BusinessFacts title="JMotors para Viña del Mar" /></aside>
      </div></section>
    </SiteShell>
  );
}
