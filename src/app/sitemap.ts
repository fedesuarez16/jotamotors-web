import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { business, SITE_URL } from "@/lib/business";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const reviewed = new Date(business.lastReviewed);
  const pages: [string, number][] = [["", 1], ["/servicios", 0.9], ["/nosotros", 0.7], ["/preguntas-frecuentes", 0.7], ["/zonas-atendidas", 0.7], ["/servicio-automotriz-vina-del-mar", 0.8], ["/blog", 0.6], ["/politica-de-privacidad", 0.2]];
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, lastModified: reviewed, priority })),
    ...services.map((s) => ({ url: `${SITE_URL}/servicios/${s.slug}`, lastModified: reviewed, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: new Date(a.updated), priority: 0.5 })),
  ];
}
