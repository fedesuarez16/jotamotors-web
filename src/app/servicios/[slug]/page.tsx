import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, Breadcrumbs, FaqList, Icon, JsonLd, PageHero, WhatsAppCTA } from "@/components/ui";
import { articles } from "@/lib/articles";
import { business } from "@/lib/business";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: service.metaTitle, description: service.metaDescription, images: [{ url: `/landing/${service.image}.jpg` }] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const crumbs: [string, string][] = [["Inicio", "/"], ["Servicios", "/servicios"], [service.shortName, `/servicios/${service.slug}`]];
  const related = articles.filter((a) => a.service === service.slug);
  const others = services.filter((s) => s.slug !== service.slug);
  return (
    <SiteShell>
      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={`${service.shortName.toUpperCase()} · CONCÓN`} title={`${service.name} en Concón`} intro={service.intro}>
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-content-grid">
        <article className="jm-prose">
          <div className="jm-content-image"><Image src={`/landing/${service.image}.jpg`} alt={`${service.name} en el taller JMotors de Concón`} fill sizes="(max-width: 1023px) 100vw, 60vw" priority /></div>
          <h2>¿Cuándo necesitas este servicio?</h2>
          <ul>{service.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
          <h2>Qué incluye</h2>
          <ul>{service.includes.map((s) => <li key={s}>{s}</li>)}</ul>
          {service.price && (<><h2>Precio</h2><p className="jm-price">{service.price}</p></>)}
          {!service.price && (<><h2>Precio</h2><p>{business.quoteRule}</p></>)}
          <h2>Cómo trabajamos</h2>
          <ol>{service.howWeWork.map((s) => <li key={s}>{s}</li>)}</ol>
          <WhatsAppCTA message={service.whatsappMessage}>Agendar {service.shortName.toLowerCase()} por WhatsApp</WhatsAppCTA>
          <h2>Preguntas frecuentes sobre {service.shortName.toLowerCase()}</h2>
          <FaqList faqs={service.faqs} />
          {related.length > 0 && (<><h2>Para leer antes de venir</h2><ul>{related.map((a) => <li key={a.slug}><Link href={`/blog/${a.slug}`}>{a.title}</Link></li>)}</ul></>)}
        </article>
        <aside className="jm-aside">
          <BusinessFacts title="JMotors en Concón" />
          <nav aria-label="Otros servicios" className="jm-aside-nav"><h2>Otros servicios</h2>{others.map((s) => <Link key={s.slug} href={`/servicios/${s.slug}`}>{s.name}<Icon name="arrow" /></Link>)}</nav>
        </aside>
      </div></section>
    </SiteShell>
  );
}
