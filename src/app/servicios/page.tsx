import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs, Icon, JsonLd, PageHero, WhatsAppCTA } from "@/components/ui";
import { business } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Servicios de mecánica automotriz en Concón | JMotors",
  description: "Mantención por kilometraje, cambio de aceite y filtros, frenos, diagnóstico con escáner, aire acondicionado, mecánica general y revisión técnica en Concón.",
  alternates: { canonical: "/servicios" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Servicios", "/servicios"]];

export default function ServicesPage() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow="SERVICIOS" title={<>Servicios de mecánica<br />automotriz en Concón.</>} intro="Revisamos el auto, te explicamos lo que encontramos y te enviamos la cotización antes de hacer cualquier trabajo.">
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section jm-services"><div className="jm-container">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{services.map((service) => (
          <article className="jm-service-card" key={service.slug}>
            <div className="jm-service-image"><Image src={`/landing/${service.image}.jpg`} alt={`${service.name} en JMotors, Concón`} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" /></div>
            <div className="jm-service-content"><p className="jm-eyebrow">{service.shortName.toUpperCase()}</p><h2 className="jm-card-title">{service.name}</h2><p>{service.intro}</p><Link href={`/servicios/${service.slug}`}>Ver detalle<Icon name="arrow" /></Link></div>
          </article>
        ))}</div>
        <div className="jm-note">
          <h2>Servicios que no realizamos</h2>
          <p>Para que no pierdas el viaje: no hacemos {business.notOffered.join(", ")}. Todo el resto de la mecánica automotriz, sí.</p>
          <WhatsAppCTA message="Hola JMotors, quiero consultar si realizan el siguiente servicio para mi vehículo:">Consultar otro servicio</WhatsAppCTA>
        </div>
      </div></section>
    </SiteShell>
  );
}
