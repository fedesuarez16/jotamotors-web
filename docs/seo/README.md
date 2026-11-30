# SEO + GEO JMotors: plan trimestral

Modelo de trabajo: **un mes intensivo cada 3 meses**. Entre ciclos solo se mantiene lo básico: responder reseñas, publicar 1 vez por semana en la ficha y pedir reseñas por WhatsApp.

| Ciclo | Mes intensivo | Informe de cierre |
|---|---|---|
| #1 | diciembre 2026 | 2026-12-31 |
| #2 | marzo 2027 | 2027-03-31 |
| #3 | junio 2027 | 2027-06-30 |
| #4 | septiembre 2027 | 2027-09-30 |

## Documentos

1. [Competencia](01-competencia.md): talleres de la zona, hallazgos y prioridades.
2. [Ficha de Google](02-ficha-google.md): categorías, descripción, fotos, reseñas, preguntas frecuentes y publicaciones.
3. [Web](03-web.md): qué se construyó y cómo mantenerlo.
4. [GEO](04-geo.md): datos citables, protocolo de revisión de ChatGPT, Gemini y Perplexity, y línea base.
5. [Contenido y reseñas](05-contenido-resenas.md): artículos, directorios y mensaje de WhatsApp.
6. [Medición](06-medicion.md): Analytics, Ads, KPIs y plantilla de informe.

## Semana a semana del mes intensivo

| Semana | Trabajo |
|---|---|
| 1 | Medir la línea base (KPIs y protocolo IA). Revisar la competencia en Maps. Corregir NAP y la ficha. |
| 2 | Web: nuevas páginas o artículos, actualizar datos en `business.ts`, revisar Search Console. |
| 3 | Directorios, fotos nuevas, publicaciones, campaña de reseñas. |
| 4 | Ads y Analytics, nueva medición de IA, informe de cierre y prioridades del próximo ciclo. |

## Regla de oro

**Un dato se cambia en un solo lugar.** Horario, precio, teléfono o servicios: primero en `src/lib/business.ts` (la web, el schema y llms.txt se actualizan solos), después en la ficha de Google, los directorios **y el prompt del asistente de WhatsApp** en n8n. Si esas fuentes se contradicen, Google y las IA desconfían del negocio.
