import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ConcernPicker } from "@/components/ConcernPicker";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, FaqList, Icon, JsonLd, MapEmbed, WhatsAppCTA } from "@/components/ui";
import { business, formatCLP, reviews } from "@/lib/business";
import { homeFaqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Taller mecánico en Concón | JMotors · Agenda por WhatsApp",
  description: `Taller mecánico en Concón: mantención, frenos, diagnóstico y aire acondicionado. Revisión por kilometraje ${formatCLP(business.referencePrices[0].price)}. Lunes a viernes 9 a 17 h.`,
  alternates: { canonical: "/" },
};

const featured = ["mantencion-por-kilometraje", "frenos", "diagnostico-automotriz", "aire-acondicionado-automotriz"]
  .map((slug) => services.find((s) => s.slug === slug)!);
const cardCopy: Record<string, { title: string; text: string; cta: string }> = {
  "mantencion-por-kilometraje": { title: "Que los kilómetros no te pasen la cuenta.", text: `Revisión según la pauta de tu auto por ${formatCLP(business.referencePrices[0].price)}. Aceite, filtros e insumos se cotizan aparte.`, cta: "Ver mantención" },
  frenos: { title: "Vuelve a frenar con confianza.", text: "¿Ruidos, vibración o pedal blando? Revisamos pastillas, discos y líquido antes de reparar.", cta: "Ver frenos" },
  "diagnostico-automotriz": { title: "Ese testigo tiene una razón.", text: "Diagnóstico con escáner y revisión del auto para reparar la causa, no solo apagar la luz.", cta: "Ver diagnóstico" },
  "aire-acondicionado-automotriz": { title: "Que el aire vuelva a enfriar.", text: "Revisamos fugas, compresor y carga del sistema antes de recargar.", cta: "Ver aire acondicionado" },
};

export default function HomePage() {
  return (
    <SiteShell>
      <JsonLd data={faqSchema(homeFaqs)} />
      <section className="jm-hero" id="inicio">
        <Image src="/landing/hero.jpg" alt="Vehículos en el taller JMotors en Concón" fill priority sizes="100vw" className="jm-hero-photo" /><div className="jm-hero-shade" />
        <div className="jm-container jm-hero-content">
          <div className="jm-eyebrow"><span />TALLER MECÁNICO EN CONCÓN</div>
          <h1>Tu auto te lleva.<br />Nosotros lo<br /><span>mantenemos contigo.</span></h1>
          <p className="jm-hero-copy">¿Un ruido nuevo, un testigo encendido o una mantención pendiente? Mecánica automotriz en Av. Borgoño 25600, Concón, de lunes a viernes de 9:00 a 17:00.</p>
          <WhatsAppCTA />
          <p className="jm-microcopy">Hablemos por WhatsApp. Sin formularios largos.</p>
          <div className="jm-hero-proof"><span className="jm-proof-mark"><Icon name="check" /></span><p>“Servicio profesional y de calidad”<span>Gabriel Hormazabal · Cliente de JMotors</span></p></div>
        </div>
        <div className="jm-hero-caption"><span className="jm-caption-line" /><span>DEDICACIÓN EN CADA DETALLE.<br /><b>Confianza en cada kilómetro.</b></span><span className="jm-caption-number">01 / JM</span></div>
      </section>
      <div className="jm-benefits"><div className="jm-container grid grid-cols-2 gap-x-5 gap-y-5 md:grid-cols-4">{["Atención personalizada", "Técnicos certificados", "Cotización antes de reparar", "Agenda por WhatsApp"].map((benefit) => <div key={benefit} className="flex items-center gap-3"><span className="jm-check"><Icon name="check" /></span><span>{benefit}</span></div>)}</div></div>

      <section className="jm-section jm-concerns" aria-labelledby="concerns-title"><div className="jm-container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"><div><p className="jm-eyebrow">MEJOR REVISARLO QUE SEGUIR CON LA DUDA</p><h2 id="concerns-title">Ese “después lo veo”<br />merece una revisión.</h2><p className="jm-body">Sabemos que dependes de tu auto. No necesitas saber de mecánica para dar el primer paso: cuéntanos qué está pasando.</p></div><ConcernPicker /></div></section>

      <section id="servicios" className="jm-section jm-services"><div className="jm-container">
        <div className="jm-section-heading"><div><p className="jm-eyebrow">CUIDAMOS LO QUE TE MUEVE</p><h2>Servicios de mecánica<br />automotriz en Concón.</h2></div><p className="jm-body">De la mantención de siempre a ese detalle que no te deja tranquilo.</p></div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{featured.map((service, index) => (
          <article className="jm-service-card" key={service.slug}>
            <div className="jm-service-image"><Image src={`/landing/${service.image}.jpg`} alt={`${service.name} en JMotors, Concón`} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw" /><span>0{index + 1}</span></div>
            <div className="jm-service-content"><p className="jm-eyebrow">{service.shortName.toUpperCase()}</p><h3>{cardCopy[service.slug].title}</h3><p>{cardCopy[service.slug].text}</p><Link href={`/servicios/${service.slug}`}>{cardCopy[service.slug].cta}<Icon name="arrow" /></Link></div>
          </article>
        ))}</div>
        <div className="jm-service-bottom"><p>También: cambio de aceite y filtros, mecánica general y revisión técnica.</p><Link href="/servicios">Ver todos los servicios <Icon name="arrow" /></Link></div>
      </div></section>

      <section className="jm-section" id="taller"><div className="jm-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="jm-workshop-images"><div className="jm-workshop-main"><Image src="/landing/taller.jpg" alt="Interior del taller JMotors con vehículos y elevadores" fill sizes="(max-width: 1023px) 100vw, 50vw" /></div><div className="jm-workshop-inset"><Image src="/landing/equipo.jpg" alt="Equipo de JMotors en el taller de Concón" fill sizes="(max-width: 767px) 40vw, 240px" /></div><div className="jm-workshop-tag"><Icon name="pin" /><span>ESTAMOS EN CONCÓN<br /><b>{business.address.street}</b></span></div></div>
        <div><p className="jm-eyebrow">PERSONAS REALES. UN TALLER CERCA.</p><h2>Deja tu auto.<br /><span className="jm-muted-heading">Llévate tranquilidad.</span></h2><p className="jm-body">Detrás de cada auto hay alguien que lo necesita para trabajar, moverse y cuidar a los suyos. Por eso, en JMotors la atención es personalizada.</p>
          <div className="jm-reasons">{[["Que te escuchen", "Cuéntanos qué notas y qué necesitas resolver."], ["Que sepas cuánto cuesta", "Te enviamos la cotización por correo antes de hacer el trabajo."], ["Que sepas dónde encontrarnos", "Un taller en Concón para tu próxima mantención y las que vienen."]].map(([title, copy]) => <div key={title}><Icon name="check" /><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
          <Link href="/nosotros" className="jm-text-link">Conoce el taller <Icon name="arrow" /></Link>
        </div>
      </div></section>

      <section id="opiniones" className="jm-section jm-reviews"><div className="jm-container">
        <div className="jm-section-heading"><div><p className="jm-eyebrow">LA CONFIANZA SE GANA EN EL TALLER</p><h2>Lo que dicen quienes<br />ya nos eligieron.</h2></div></div>
        <div className="grid gap-5 md:grid-cols-3">{reviews.map(({ initials, author, text }) => <figure className="jm-review" key={author}><span className="jm-review-quote" aria-hidden="true">“</span><blockquote>{text}</blockquote><figcaption><span className="jm-avatar">{initials}</span><span><b>{author}</b><small>Cliente de JMotors</small></span></figcaption></figure>)}</div>
      </div></section>

      <section className="jm-section jm-process"><div className="jm-container"><p className="jm-eyebrow">DEL PRIMER MENSAJE A TU VISITA</p><h2>Agendar no debería<br />ser otra complicación.</h2><div className="jm-steps grid gap-8 md:grid-cols-3">{[["01", "Cuéntanos qué pasa", "Envíanos la marca, el modelo, el año y el motivo de tu consulta por WhatsApp."], ["02", "Coordinamos contigo", "Elige una hora de lunes a viernes entre 9:00 y 17:00."], ["03", "Trae tu auto", `Con la hora confirmada, te esperamos en ${business.address.street}, Concón.`]].map(([n, title, copy]) => <div key={n}><span className="jm-step-number">{n}</span><h3>{title}</h3><p>{copy}</p></div>)}</div><WhatsAppCTA>Dar el primer paso por WhatsApp</WhatsAppCTA></div></section>

      <section className="jm-section" id="ubicacion"><div className="jm-container grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div><p className="jm-eyebrow">CÓMO LLEGAR</p><h2>En Concón, cerca de<br />Reñaca y Viña del Mar.</h2><p className="jm-body">Recibimos autos de {business.areasServed.join(", ")}. <Link href="/zonas-atendidas" className="jm-inline-link">Ver zonas atendidas</Link> o el <Link href="/servicio-automotriz-vina-del-mar" className="jm-inline-link">servicio automotriz en Viña del Mar</Link>.</p><MapEmbed /></div>
        <BusinessFacts />
      </div></section>

      <section id="preguntas" className="jm-section jm-faq"><div className="jm-container grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-20"><div><p className="jm-eyebrow">ANTES DE AGENDAR</p><h2>Las dudas también<br />las revisamos.</h2><p className="jm-body">Si necesitas saber algo más, estamos a un mensaje.</p><Link href="/preguntas-frecuentes" className="jm-text-link mt-6">Ver todas las preguntas <Icon name="arrow" /></Link></div><FaqList faqs={homeFaqs} /></div></section>

      <section className="jm-final" id="contacto"><Image src="/landing/hero.jpg" fill sizes="100vw" alt="" className="jm-final-photo" /><div className="jm-container relative z-10"><p className="jm-eyebrow">TU PRÓXIMO KILÓMETRO, CON MÁS TRANQUILIDAD</p><h2>Tu auto tiene algo que decir.<br /><span>Vamos a revisarlo.</span></h2><p>Sal de la duda. Cuéntanos qué necesitas y coordinemos tu visita.</p><WhatsAppCTA>Agendar mi revisión por WhatsApp</WhatsAppCTA><p className="jm-microcopy">La hora se confirma directamente con nuestro equipo.</p></div></section>
    </SiteShell>
  );
}
