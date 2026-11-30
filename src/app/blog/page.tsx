import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs, Icon, JsonLd, PageHero } from "@/components/ui";
import { articles } from "@/lib/articles";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog de mecánica automotriz | JMotors Concón",
  description: "Guías prácticas sobre mantención, frenos, testigos del tablero y revisión técnica, escritas por el equipo de JMotors, taller mecánico en Concón.",
  alternates: { canonical: "/blog" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Blog", "/blog"]];

export default function BlogPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="BLOG" title={<>Lo que conviene saber<br />de tu auto.</>} intro="Guías claras para entender qué le pasa a tu auto y cuándo conviene revisarlo.">
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container jm-narrow">
        {articles.map((a) => (
          <article key={a.slug} className="jm-post-card">
            <time dateTime={a.published}>{new Date(a.published + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}</time>
            <h2><Link href={`/blog/${a.slug}`}>{a.title}</Link></h2>
            <p>{a.summary}</p>
            <Link href={`/blog/${a.slug}`} className="jm-text-link">Leer artículo <Icon name="arrow" /></Link>
          </article>
        ))}
      </div></section>
    </SiteShell>
  );
}
