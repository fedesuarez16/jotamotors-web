"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { business } from "@/lib/business";
import { Icon, WhatsAppCTA } from "./ui";

export const navLinks: [string, string][] = [
  ["Servicios", "/servicios"],
  ["Nosotros", "/nosotros"],
  ["Zonas", "/zonas-atendidas"],
  ["Preguntas", "/preguntas-frecuentes"],
  ["Blog", "/blog"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="jm-location-bar">
        <div className="jm-container flex items-center justify-between gap-3">
          <span className="flex items-center gap-2"><Icon name="pin" />Taller mecánico en Concón · {business.hours.label}</span>
          <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">{business.address.street} ↗</a>
        </div>
      </div>
      <header className="jm-header">
        <div className="jm-container flex items-center justify-between gap-5">
          <Link href="/" aria-label="JMotors, inicio" className="jm-logo"><Image src="/landing/logo.png" alt="JMotors Servicio Automotriz" width={784} height={154} priority /></Link>
          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <WhatsAppCTA className="jm-header-cta">Agenda por WhatsApp</WhatsAppCTA>
          <button type="button" className="jm-menu-button lg:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="jm-mobile-nav lg:hidden" aria-label="Navegación móvil">
            {navLinks.map(([label, href]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<Icon name="arrow" /></Link>)}
            <WhatsAppCTA />
          </nav>
        )}
      </header>
    </>
  );
}
