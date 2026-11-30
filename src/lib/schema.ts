// JSON-LD builders (schema.org). Everything derives from business.ts / services.ts / articles.ts.
import { business, SITE_URL } from "./business";
import type { Article } from "./articles";
import type { Service } from "./services";

const BUSINESS_ID = `${SITE_URL}/#taller`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": BUSINESS_ID,
    name: business.name,
    alternateName: business.alternateNames,
    description: business.description,
    url: SITE_URL,
    logo: `${SITE_URL}/landing/logo.png`,
    image: [`${SITE_URL}/landing/taller.jpg`, `${SITE_URL}/landing/hero.jpg`],
    telephone: business.phone.e164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    hasMap: business.mapsUrl,
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: business.hours.days, opens: business.hours.opens, closes: business.hours.closes },
    ],
    areaServed: business.areasServed.map((name) => ({ "@type": "City", name })),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${business.whatsapp.number}`,
      availableLanguage: "es",
      contactOption: "WhatsApp",
      hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: business.hours.days, opens: business.hours.opens, closes: business.hours.closes },
    },
    makesOffer: business.referencePrices.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: p.currency,
      description: p.note,
    })),
    ...(business.foundingYear ? { foundingDate: String(business.foundingYear) } : {}),
    ...(business.paymentMethods ? { paymentAccepted: business.paymentMethods.join(", ") } : {}),
    ...(business.brandsServiced ? { knowsAbout: business.brandsServiced } : {}),
    ...(business.sameAs.length ? { sameAs: business.sameAs } : {}),
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#web`, url: SITE_URL, name: business.name, inLanguage: "es-CL", publisher: { "@id": BUSINESS_ID } };
}

export function serviceSchema(service: Service) {
  const ref = business.referencePrices.find((p) => p.serviceSlug === service.slug);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.intro,
    url: `${SITE_URL}/servicios/${service.slug}`,
    provider: { "@id": BUSINESS_ID },
    areaServed: business.areasServed.map((name) => ({ "@type": "City", name })),
    ...(ref ? { offers: { "@type": "Offer", price: ref.price, priceCurrency: ref.currency, description: ref.note } } : {}),
  };
}

export function faqSchema(faqs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function breadcrumbSchema(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: "es-CL",
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
    image: `${SITE_URL}/landing/taller.jpg`,
    author: { "@type": "Organization", name: business.name, url: SITE_URL },
    publisher: { "@id": BUSINESS_ID },
  };
}
