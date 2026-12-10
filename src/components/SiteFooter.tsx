import Image from "next/image";
import Link from "next/link";
import { business, whatsappUrl } from "@/lib/business";
import { services } from "@/lib/services";
import { Icon, WhatsAppCTA } from "./ui";

// NAP (name, address, phone) identical on every page: a local SEO consistency signal.
export function SiteFooter() {
  return (
    <>
      <footer className="jm-footer">
        <div className="jm-container">
          <div className="grid gap-9 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="jm-logo" aria-label="JMotors, volver al inicio"><Image src="/landing/logo.png" alt="JMotors Servicio Automotriz" width={784} height={154} /></Link>
              <p>Taller mecánico en Concón.<br />Cerca de ti. Cerca de tu auto.</p>
            </div>
            <div>
              <h3>SERVICIOS</h3>
              {services.map((s) => <Link key={s.slug} href={`/servicios/${s.slug}`}>{s.shortName}</Link>)}
            </div>
            <div>
              <h3>VEN AL TALLER</h3>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">{business.address.street}<br />{business.address.city}, {business.address.region}, Chile ↗</a>
              <p>{business.hours.label}<br />{business.hours.closedLabel}</p>
              <Link href="/zonas-atendidas">Zonas atendidas</Link>
              <Link href="/servicio-automotriz-vina-del-mar">Servicio automotriz en Viña del Mar</Link>
              <Link href="/nosotros">Nosotros</Link>
            </div>
            <div>
              <h3>CONVERSEMOS</h3>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp {business.whatsapp.display} ↗</a>
              <a href={`tel:${business.phone.e164}`}>Teléfono {business.phone.display}</a>
              <a href={`mailto:${business.email}`}>{business.email}</a>
              <Link href="/preguntas-frecuentes">Preguntas frecuentes</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/politica-de-privacidad">Política de privacidad</Link>
            </div>
          </div>
          <div className="jm-footer-bottom"><span>© {new Date().getFullYear()} {business.name} · Servicio automotriz en Concón</span><a href="#top">Volver arriba ↑</a></div>
        </div>
      </footer>
      <div className="jm-mobile-cta sm:hidden"><WhatsAppCTA>Agendar por WhatsApp</WhatsAppCTA></div>
      <a className="jm-floating-wa hidden sm:flex" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Hablar con JMotors por WhatsApp"><Icon name="whatsapp" /></a>
    </>
  );
}
