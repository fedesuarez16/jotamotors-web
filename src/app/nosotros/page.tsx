import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, Breadcrumbs, JsonLd, MapEmbed, PageHero, WhatsAppCTA } from "@/components/ui";
import { business, reviews } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Nosotros | JMotors, taller mecánico en Concón",
  description: "Conoce JMotors: taller de mecánica automotriz en Av. Borgoño 25600, Concón. Atención personalizada, cotización antes de reparar y agenda por WhatsApp.",
  alternates: { canonical: "/nosotros" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Nosotros", "/nosotros"]];

export default function AboutPage() {
  const experience = business.yearsOfExperience ? ` con ${business.yearsOfExperience} años de experiencia` : "";
  return (
    <SiteShell>
      <JsonLd data={[breadcrumbSchema(crumbs), { "@context": "https://schema.org", "@type": "AboutPage", name: "Nosotros", about: { "@id": "https://www.jmotorsconcon.com/#taller" } }]} />
      <PageHero eyebrow="NOSOTROS" title={<>Un taller en Concón<br />que te explica antes de reparar.</>} intro={`JMotors es un taller de mecánica automotriz${experience} ubicado en ${business.address.street}, Concón. Atendemos a conductores de Concón, Reñaca, Viña del Mar y alrededores que necesitan resolver la mantención o una falla de su auto sin vueltas.`}>
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-content-grid">
        <article className="jm-prose">
          <div className="jm-content-image"><Image src="/landing/taller.jpg" alt="Interior del taller JMotors en Concón con elevadores" fill sizes="(max-width: 1023px) 100vw, 60vw" priority /></div>
          <h2>Cómo trabajamos</h2>
          <p>Detrás de cada auto hay alguien que lo necesita para trabajar, moverse y cuidar a los suyos. Por eso la atención en JMotors es personalizada y el proceso es simple:</p>
          <ol>
            <li><strong>Te escuchamos.</strong> Nos cuentas por WhatsApp qué notas en tu auto, con fotos o videos si quieres.</li>
            <li><strong>Revisamos.</strong> El diagnóstico se confirma con el auto en el taller, no por chat.</li>
            <li><strong>Cotizamos antes de reparar.</strong> Te enviamos la cotización por correo y solo trabajamos con tu aprobación.</li>
            <li><strong>Te devolvemos el auto listo</strong> y te explicamos lo que se hizo.</li>
          </ol>
          <h2>Qué hacemos</h2>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.name}</Link></li>)}</ul>
          <h2>Qué no hacemos</h2>
          <p>Preferimos decirlo claro: no realizamos {business.notOffered.join(", ")}.</p>
          {business.brandsServiced && (<><h2>Marcas que atendemos</h2><p>{business.brandsServiced.join(", ")}.</p></>)}
          {business.warranty && (<><h2>Garantía</h2><p>{business.warranty}</p></>)}
          <h2>Lo que dicen nuestros clientes</h2>
          {reviews.map((r) => <blockquote key={r.author}>“{r.text}” <cite>— {r.author}</cite></blockquote>)}
          <h2>Dónde estamos</h2>
          <p>{business.address.street}, {business.address.city}. {business.hours.label}; {business.hours.closedLabel.toLowerCase()}.</p>
          <MapEmbed />
          <WhatsAppCTA>Agendar una visita por WhatsApp</WhatsAppCTA>
        </article>
        <aside className="jm-aside"><BusinessFacts /></aside>
      </div></section>
    </SiteShell>
  );
}
