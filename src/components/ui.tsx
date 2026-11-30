import Link from "next/link";
import { business, formatCLP, whatsappUrl } from "@/lib/business";

type IconName = "whatsapp" | "arrow" | "pin" | "check" | "menu" | "close" | "clock";

const paths: Record<IconName, string> = {
  whatsapp: "M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7ZM8.5 7.5c-.7 0-1 1-1 1.6 0 2.8 4.6 6.9 6.9 6.3.8-.2 1.4-1 1.4-1.7l-2.4-1.2-.9 1c-1.4-.6-2.5-1.6-3.1-2.9l.8-1-1-2.1Z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  check: "m5 12 4 4L19 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "m6 6 12 12M6 18 18 6",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2",
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function WhatsAppCTA({ children = "Agendar mi revisión", message, className = "" }: { children?: React.ReactNode; message?: string; className?: string }) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={`jm-cta ${className}`}>
      <Icon name="whatsapp" />
      <span>{children}</span>
      <Icon name="arrow" className="jm-cta-arrow" />
    </a>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Ruta de navegación" className="jm-breadcrumbs">
      <ol>
        {items.map(([label, href], i) => (
          <li key={href}>{i < items.length - 1 ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (
    <div className="jm-faq-list">
      {faqs.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}<span aria-hidden="true">+</span></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

// Plain, quotable facts block. Search engines and AI assistants extract this kind of explicit data.
export function BusinessFacts({ title = "Datos del taller" }: { title?: string }) {
  const price = business.referencePrices[0];
  const rows: [string, React.ReactNode][] = [
    ["Dirección", <a key="a" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">{business.address.street}, {business.address.city}, {business.address.region}</a>],
    ["Horario", <>{business.hours.label}. {business.hours.closedLabel}.</>],
    ["Agenda", "Por WhatsApp, con hora confirmada por el taller."],
    ["WhatsApp", <a key="w" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{business.whatsapp.display}</a>],
    ["Teléfono", <a key="t" href={`tel:${business.phone.e164}`}>{business.phone.display}</a>],
    ["Correo", <a key="e" href={`mailto:${business.email}`}>{business.email}</a>],
    ["Precio de referencia", `${price.name}: ${formatCLP(price.price)}. ${price.note}`],
    ["Cotizaciones", business.quoteRule],
    ["Zonas", `Clientes de ${business.areasServed.join(", ")}. Atención en el taller de Concón.`],
    ["No realizamos", `${business.notOffered.join(", ")}.`],
  ];
  if (business.yearsOfExperience) rows.splice(2, 0, ["Experiencia", `${business.yearsOfExperience} años`]);
  if (business.brandsServiced) rows.splice(2, 0, ["Marcas", business.brandsServiced.join(", ")]);
  if (business.warranty) rows.splice(2, 0, ["Garantía", business.warranty]);
  if (business.paymentMethods) rows.push(["Medios de pago", business.paymentMethods.join(", ")]);
  return (
    <section className="jm-facts" aria-labelledby="facts-title">
      <h2 id="facts-title">{title}</h2>
      <dl>
        {rows.map(([term, value]) => (
          <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <p className="jm-facts-updated">Información actualizada el {new Date(business.lastReviewed + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })}.</p>
    </section>
  );
}

export function MapEmbed() {
  return (
    <div className="jm-map">
      <iframe title={`Mapa de ${business.name} en ${business.address.street}, ${business.address.city}`} src={business.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="jm-text-link">Abrir en Google Maps <Icon name="arrow" /></a>
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="jm-page-hero">
      <div className="jm-container">
        {children}
        <p className="jm-eyebrow"><span />{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="jm-page-intro">{intro}</p>}
      </div>
    </section>
  );
}
