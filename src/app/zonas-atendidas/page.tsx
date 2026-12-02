import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, Breadcrumbs, JsonLd, MapEmbed, PageHero, WhatsAppCTA } from "@/components/ui";
import { business } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Taller mecánico para Concón, Reñaca y Viña del Mar | JMotors",
  description: `Taller mecánico en Concón que recibe autos de ${business.areasServed.join(", ")}. Agenda tu hora por WhatsApp y llega directo a Av. Borgoño 25600.`,
  alternates: { canonical: "/zonas-atendidas" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Zonas atendidas", "/zonas-atendidas"]];

// One honest page instead of thin doorway pages per commune (which Google treats as spam).
const zones: { name: string; text: string }[] = [
  { name: "Concón", text: "Estamos en Av. Borgoño 25600. Si vives o trabajas en Concón, agenda por WhatsApp y te recibimos en el horario acordado." },
  { name: "Reñaca", text: "Desde Reñaca se llega por Av. Borgoño, la ruta costera hacia Concón. Coordina tu hora para dejar el auto sin esperas." },
  { name: "Viña del Mar", text: "Muchos clientes de Viña del Mar aprovechan el trayecto por la costa para su mantención o revisión de frenos. Agenda antes para asegurar tu hora." },
  { name: "Quintero y Puchuncaví", text: "Si vienes del norte por la costa, Concón queda en el camino. Escríbenos con el detalle de tu auto para coordinar la visita." },
  { name: "Valparaíso", text: "Si prefieres un taller con atención personalizada y cotización por correo antes de reparar, también recibimos autos de Valparaíso." },
];

export default function ZonesPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="ZONAS ATENDIDAS" title={<>Tu taller mecánico entre<br />Concón, Reñaca y Viña del Mar.</>} intro={`JMotors está en ${business.address.street}, Concón. Recibimos autos de ${business.areasServed.join(", ")}.`}>
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-content-grid">
        <article className="jm-prose">
          {zones.map((z) => (<div key={z.name}><h2>Taller mecánico para {z.name}</h2><p>{z.text}</p>{z.name === "Viña del Mar" && <p><Link href="/servicio-automotriz-vina-del-mar">Servicio automotriz en Viña del Mar: detalle, precios y cómo llegar</Link></p>}</div>))}
          <h2>Cómo llegar</h2>
          <MapEmbed />
          <h2>Servicios disponibles</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.name}</Link></li>)}</ul>
          <WhatsAppCTA>Agendar mi hora por WhatsApp</WhatsAppCTA>
        </article>
        <aside className="jm-aside"><BusinessFacts /></aside>
      </div></section>
    </SiteShell>
  );
}
