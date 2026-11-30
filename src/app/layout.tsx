import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { JsonLd } from "@/components/ui";
import { WhatsAppTracker } from "@/components/WhatsAppTracker";
import { business, SITE_URL } from "@/lib/business";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// Search Console HTML-tag verification (optional; DNS verification also works).
const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Taller mecánico en Concón | JMotors · Agenda por WhatsApp",
    template: "%s",
  },
  description: business.description,
  applicationName: business.name,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: business.name,
    title: "JMotors · Taller mecánico en Concón",
    description: "Mantención, frenos, diagnóstico, aire acondicionado y mecánica general en Av. Borgoño 25600, Concón. Agenda por WhatsApp.",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/landing/hero.jpg", alt: "Taller JMotors en Concón" }],
  },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  ...(GSC_TOKEN ? { verification: { google: GSC_TOKEN } } : {}),
  other: { "geo.region": "CL-VS", "geo.placename": "Concón" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL">
      <body>
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
        {children}
        <WhatsAppTracker />
        <Analytics />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
