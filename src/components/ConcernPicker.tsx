"use client";

import { useState } from "react";
import { Icon, WhatsAppCTA } from "./ui";

const concerns = ["Mi auto hace un ruido", "Se encendió un testigo", "Me toca mantención", "Necesito revisión técnica"];

export function ConcernPicker() {
  const [concern, setConcern] = useState<string | null>(null);
  const message = concern
    ? `Hola JMotors, quiero agendar una revisión. ${concern}. ¿Me pueden orientar y confirmar disponibilidad?`
    : undefined;
  return (
    <div className="jm-concern-panel">
      <h3>¿Qué te preocupa de tu auto?</h3>
      <p>Selecciona una opción y conversemos.</p>
      <div className="jm-options" role="group" aria-label="Motivo de la revisión">
        {concerns.map((item) => (
          <button key={item} type="button" aria-pressed={concern === item} onClick={() => setConcern(item)} className={concern === item ? "is-selected" : ""}>
            <span className="jm-option-dot" />{item}<Icon name="arrow" />
          </button>
        ))}
      </div>
      <WhatsAppCTA message={message}>Quiero orientación para mi auto</WhatsAppCTA>
      <p className="jm-panel-note">El mensaje se prepara con tu consulta. Tú decides cuándo enviarlo.</p>
    </div>
  );
}
