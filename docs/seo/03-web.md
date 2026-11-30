# 3. Web: qué se construyó (ciclo 1)

## Páginas nuevas (de 1 a 17 URLs)

| URL | Contenido | Schema |
|---|---|---|
| `/` | Home: servicios con enlaces, mapa, datos del taller y preguntas frecuentes | AutoRepair, WebSite, FAQPage |
| `/servicios` | Índice de servicios y servicios que no se hacen | BreadcrumbList |
| `/servicios/[slug]` ×7 | Síntomas, qué incluye, precio o regla de cotización, proceso, preguntas frecuentes propias y artículos relacionados | Service, FAQPage, BreadcrumbList |
| `/nosotros` | Cómo trabajan, qué hacen y qué no, reseñas y mapa | AboutPage, BreadcrumbList |
| `/preguntas-frecuentes` | 14 preguntas en 4 grupos | FAQPage, BreadcrumbList |
| `/zonas-atendidas` | Concón, Reñaca, Viña del Mar, Quintero, Puchuncaví y Valparaíso, en una sola página (no páginas "puerta" por comuna, que Google castiga) | BreadcrumbList |
| `/blog` y `/blog/[slug]` ×4 | Artículos con resumen al inicio | Article, BreadcrumbList |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Generados | — |

Servicios: mantención por kilometraje · cambio de aceite y filtros · frenos · diagnóstico automotriz · aire acondicionado · mecánica general · revisión técnica.

## Cambios en lo que ya existía

- **Se quitó "Neumáticos"**: el taller no hace ese servicio (según la lista de servicios del asistente de WhatsApp). Se reemplazó por Diagnóstico y Aire acondicionado.
- Horario visible en la barra superior, el pie de página, los datos del taller y el schema.
- "Repuestos de calidad" se reemplazó por "Cotización antes de reparar", que es verificable.
- La home dejó de ser un componente cliente: el HTML llega completo a Google y a las IA sin ejecutar JavaScript. El selector de consulta y el menú quedaron como componentes cliente chicos.
- El tracking de WhatsApp ahora funciona en todas las páginas y registra `page_path`.
- Se agregaron canonical, Open Graph e imagen por página.

## Arquitectura

```
src/lib/business.ts   ← ÚNICA fuente de datos del negocio (NAP, horario, precio, zonas, no-servicios, campos sin confirmar)
src/lib/services.ts   ← contenido de cada servicio
src/lib/articles.ts   ← artículos del blog
src/lib/faqs.ts       ← banco de preguntas (home + /preguntas-frecuentes + llms.txt)
src/lib/schema.ts     ← constructores de JSON-LD
src/components/       ← SiteShell, SiteHeader, SiteFooter, ui (CTA, datos del taller, mapa, FAQ), ConcernPicker, WhatsAppTracker
```

## Verificado

- `tsc --noEmit` sin errores.
- Dev server: las 13 rutas probadas responden 200 y una ruta inexistente (`/servicios/neumaticos`) responde 404.
- JSON-LD válido (parseado) en home, servicio, artículo y preguntas frecuentes. Títulos de 57 a 65 caracteres y descripciones de 139 a 161.
- Revisión visual de una página de servicio en escritorio.
- **No se ejecutó `next build`** (regla del proyecto). Hay que correrlo en el deploy de Vercel.

## Pendiente

- Reemplazar las fotos actuales por fotos reales del taller (lista de tomas en 02-ficha-google.md §E).
- El logo dice "JotaMotors" y la marca es "JMotors": unificarlo cuando haya un logo nuevo.
- Validar en https://search.google.com/test/rich-results y en https://validator.schema.org después del deploy.
