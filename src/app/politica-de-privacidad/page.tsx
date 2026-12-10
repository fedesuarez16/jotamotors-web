import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { Breadcrumbs, JsonLd, PageHero } from "@/components/ui";
import { business } from "@/lib/business";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Política de privacidad | JMotors",
  description: "Cómo JMotors recopila, usa y protege los datos personales de sus clientes en el sitio web, WhatsApp y el agendamiento de horas.",
  alternates: { canonical: "/politica-de-privacidad" },
};

const crumbs: [string, string][] = [["Inicio", "/"], ["Política de privacidad", "/politica-de-privacidad"]];
const UPDATED = "9 de diciembre de 2026";

export default function PrivacyPage() {
  return (
    <SiteShell>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow="LEGAL" title="Política de privacidad" intro={`Última actualización: ${UPDATED}.`}>
        <Breadcrumbs items={crumbs} />
      </PageHero>
      <section className="jm-section"><div className="jm-container">
        <article className="jm-prose">
          <h2>Quiénes somos</h2>
          <p>
            {business.legalLikeName} ({business.name}) es un taller de mecánica automotriz ubicado en {business.address.street}, {business.address.city}, {business.address.region}, Chile.
            Para cualquier consulta sobre tus datos personales puedes escribirnos a <a href={`mailto:${business.email}`}>{business.email}</a>.
          </p>

          <h2>Qué datos recopilamos</h2>
          <ul>
            <li><strong>Datos de contacto:</strong> nombre, número de teléfono y, si nos lo das, correo electrónico.</li>
            <li><strong>Mensajes de WhatsApp:</strong> el contenido de las conversaciones que tienes con nosotros.</li>
            <li><strong>Datos del vehículo:</strong> marca, modelo, año y el problema o servicio que necesitas.</li>
            <li><strong>Datos de la hora agendada:</strong> día, hora y servicio solicitado.</li>
            <li><strong>Datos de navegación del sitio:</strong> estadísticas anónimas o agregadas de visitas, obtenidas mediante herramientas de analítica.</li>
          </ul>

          <h2>Para qué usamos tus datos</h2>
          <ul>
            <li>Responder tus consultas por WhatsApp.</li>
            <li>Agendar, confirmar y gestionar tu hora en el taller.</li>
            <li>Enviarte cotizaciones e invitaciones de calendario a tu correo, cuando nos lo das.</li>
            <li>Hacer seguimiento de tu consulta o de la atención de tu vehículo.</li>
            <li>Mejorar el sitio web y nuestra atención.</li>
          </ul>
          <p>No vendemos ni arrendamos tus datos personales a terceros.</p>

          <h2>Asistente automático de WhatsApp</h2>
          <p>
            Parte de la atención por WhatsApp la realiza un asistente automático basado en inteligencia artificial, que responde consultas y agenda horas.
            Los mensajes se procesan solo para responderte y gestionar tu atención. Siempre puedes pedir hablar con una persona del taller.
          </p>

          <h2>Uso de datos de Google (Google Calendar)</h2>
          <p>
            Nuestro sistema de agendamiento se conecta a la cuenta de Google Calendar del propio taller para consultar la disponibilidad y crear el evento de tu hora.
            Si nos das tu correo, Google Calendar te envía la invitación de ese evento.
            No accedemos a la cuenta de Google ni al calendario de nuestros clientes.
          </p>
          <p>
            El uso y la transferencia a cualquier otra aplicación de la información recibida de las API de Google se ajustan a la{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Política de Datos de Usuario de los Servicios de API de Google</a>,
            incluidos los requisitos de uso limitado. Los datos de Google Calendar se usan solo para gestionar las horas del taller, y no se usan para publicidad ni se comparten con terceros.
          </p>

          <h2>Con quién compartimos tus datos</h2>
          <p>Para operar usamos proveedores que tratan los datos por cuenta nuestra y solo para prestarnos su servicio:</p>
          <ul>
            <li>Servicios de mensajería de WhatsApp (Meta y su proveedor de conexión).</li>
            <li>Google (Google Calendar y analítica del sitio web).</li>
            <li>Proveedores de alojamiento, bases de datos y automatización donde se almacenan los registros de atención.</li>
            <li>Proveedores de inteligencia artificial que procesan los mensajes para generar las respuestas del asistente.</li>
          </ul>
          <p>También podemos entregar datos cuando la ley o una autoridad competente lo exija.</p>

          <h2>Cuánto tiempo los guardamos</h2>
          <p>Guardamos tus datos mientras sean necesarios para atenderte y para el historial de servicio de tu vehículo, o el tiempo que exija la ley. Después los eliminamos o los anonimizamos.</p>

          <h2>Tus derechos</h2>
          <p>
            Conforme a la normativa chilena de protección de datos personales, puedes solicitar el acceso, la rectificación, la eliminación o la oposición al tratamiento de tus datos,
            así como dejar de recibir mensajes de seguimiento. Para ejercer estos derechos, escríbenos a <a href={`mailto:${business.email}`}>{business.email}</a> o por WhatsApp al {business.whatsapp.display}.
          </p>

          <h2>Seguridad</h2>
          <p>Aplicamos medidas razonables para proteger tus datos contra pérdida, acceso no autorizado o mal uso, y limitamos el acceso a las personas que lo necesitan para atenderte.</p>

          <h2>Cambios a esta política</h2>
          <p>Podemos actualizar esta política. La versión vigente siempre estará publicada en esta página, con su fecha de actualización.</p>
        </article>
      </div></section>
    </SiteShell>
  );
}
