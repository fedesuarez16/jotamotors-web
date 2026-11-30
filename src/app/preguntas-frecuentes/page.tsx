import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs, FaqList, JsonLd, PageHero, WhatsAppCTA } from "@/components/ui";
import { allFaqs, faqGroups } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Preguntas frecuentes | JMotors, taller mecánico en Concón",
  description: "Horario, precios, cómo agendar, qué servicios hacemos y cuáles no, y cómo llegar a JMotors en Concón. Respuestas claras antes de tu visita.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Preguntas frecuentes", "/preguntas-frecuentes"]];

export default function FaqPage() {
  return (
    <SiteShell>
      <JsonLd data={[faqSchema(allFaqs), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow="PREGUNTAS FRECUENTES" title={<>Las dudas también<br />las revisamos.</>} intro="Todo lo que nos preguntan antes de agendar, con respuestas concretas.">
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-narrow">
        {faqGroups.map((group) => (
          <div key={group.title} className="jm-faq-group">
            <h2>{group.title}</h2>
            <FaqList faqs={group.faqs} />
          </div>
        ))}
        <div className="jm-note"><h2>¿No encontraste tu pregunta?</h2><p>Escríbenos y te respondemos por WhatsApp.</p><WhatsAppCTA message="Hola JMotors, tengo una consulta:">Preguntar por WhatsApp</WhatsAppCTA></div>
      </div></section>
    </SiteShell>
  );
}
