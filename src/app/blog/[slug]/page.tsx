import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { BusinessFacts, Breadcrumbs, Icon, JsonLd, PageHero, WhatsAppCTA } from "@/components/ui";
import { articles, getArticle } from "@/lib/articles";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { getService } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: `${article.title} | JMotors`,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.description, publishedTime: article.published, modifiedTime: article.updated },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const service = getService(article.service);
  const crumbs: [string, string][] = [["Inicio", "/"], ["Blog", "/blog"], [article.title, `/blog/${article.slug}`]];
  const date = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
  return (
    <SiteShell>
      <JsonLd data={[articleSchema(article), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow="BLOG · JMOTORS CONCÓN" title={article.title}>
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-content-grid">
        <article className="jm-prose">
          <p className="jm-meta">Por el equipo de JMotors · Publicado el <time dateTime={article.published}>{date(article.published)}</time>{article.updated !== article.published && <> · Actualizado el <time dateTime={article.updated}>{date(article.updated)}</time></>}</p>
          <p className="jm-summary"><strong>En resumen:</strong> {article.summary}</p>
          {article.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {section.list && <ul>{section.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </div>
          ))}
          {service && (
            <div className="jm-note">
              <h2>{service.name} en Concón</h2>
              <p>{service.intro}</p>
              <Link href={`/servicios/${service.slug}`} className="jm-text-link">Ver el servicio <Icon name="arrow" /></Link>
              <WhatsAppCTA message={service.whatsappMessage}>Agendar por WhatsApp</WhatsAppCTA>
            </div>
          )}
        </article>
        <aside className="jm-aside"><BusinessFacts title="JMotors en Concón" /></aside>
      </div></section>
    </SiteShell>
  );
}
