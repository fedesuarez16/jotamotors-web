# 6. Medición, Analytics y Google Ads

## Estado actual (revisado 2026-11-30)

| Herramienta | Estado | Acción |
|---|---|---|
| GA4 (`G-T08TWX44GN`) | Instalado en la web. Evento `contact_whatsapp` activo; ahora también registra `page_path` | Marcar `contact_whatsapp` como **evento clave (conversión)** en GA4 → Administrar → Eventos |
| GA4 en Preview | La variable `NEXT_PUBLIC_GA_ID` también está en el entorno Preview de Vercel, así que **las pruebas ensucian los datos** | Dejarla solo en Production |
| Vercel Web Analytics | El componente está en el código, pero la API responde "Web Analytics not found": **no está activado en el proyecto** | Vercel → proyecto jotamotors-web → Analytics → Enable |
| Google Search Console | Sin verificar desde el código | Verificar el dominio `jmotorsconcon.com` por DNS (o cargar el token en `NEXT_PUBLIC_GSC_VERIFICATION`) y **enviar `/sitemap.xml`** |
| Google Ads | Sin acceso en esta sesión | Revisar la checklist de abajo con acceso a la cuenta |

## Google Ads: checklist de revisión

1. **Conversión:** importar `contact_whatsapp` desde GA4 como conversión principal. Las llamadas desde el anuncio, como secundaria.
2. **Palabras clave negativas** (el taller no hace estos servicios, así que cada clic ahí es plata perdida): `neumáticos`, `neumatico`, `vulcanización`, `vulca`, `llantas`, `alineación`, `balanceo`, `desabolladura`, `pintura`, `parabrisas`, `vidrios`, `radio`, `audio`, `grabado patente`, `a domicilio`, `repuestos venta`.
3. **Ubicación:** radio alrededor de Av. Borgoño 25600 que cubra Concón, Reñaca y Viña del Mar. Opción "Presencia: personas en o que suelen estar en" la zona, no "interesadas en".
4. **Programación:** anuncios de lunes a viernes 8:00–17:00 (si se anuncia el fin de semana, el bot responde "el lunes te contactamos" y el lead se enfría).
5. **Páginas de destino:** cada grupo de anuncios apunta a su página de servicio (`/servicios/frenos`, etc.), no a la home. Mejora el nivel de calidad y baja el costo por clic.
6. **Extensiones:** ubicación (vinculada a la ficha de Google), llamada, y un texto destacado con "Revisión por kilometraje $30.000".

## KPIs del ciclo

| KPI | Fuente | Línea base (nov 2026) | Meta ciclo 1 (fin dic 2026) |
|---|---|---|---|
| Calificación y reseñas en Google | Ficha | 4.5 con 51 reseñas (vía ChatGPT, 2026-11-30) | ≥ 4.5 con 66+ reseñas |
| Reseñas nuevas por mes | Ficha | registrar al inicio | 15 en el mes intensivo |
| Directorios con NAP correcto | Manual | 0 de 6 verificados | 6 de 6 |
| Páginas indexadas | Search Console | sin dato (Search Console no verificado); antes la web tenía 1 sola página | 17 de 17 |
| Impresiones orgánicas y clics | Search Console | registrar al verificar | registrar al verificar (primer ciclo de medición) |
| Clics en WhatsApp (`contact_whatsapp`) | GA4 | registrar desde GA4 | +30 % sobre la línea base |
| Clics en WhatsApp desde páginas de servicio o blog | GA4 (`page_path`) | 0 (no existían) | > 0, informar el reparto por página |
| Llamadas, rutas y clics a la web desde la ficha | Ficha → Rendimiento | registrar al inicio | +20 % |
| Recomendación en IA para "buen taller en Concón" | Protocolo `04-geo.md` | ChatGPT: #1 · Gemini: #1 (sin buscar) · Perplexity: sin medir (pide cuenta) | Mantener el #1 en los 3 |
| Datos incorrectos en respuestas de IA | Protocolo `04-geo.md` | 5 (horario, precio inventado, alineación, sábados, marcas) | 0 |
| Turnos agendados por el bot | CRM | consultar en el CRM | registrar |

## Plantilla de informe de cierre (al final de cada mes intensivo)

```
INFORME OPTIMIZACIÓN #N — JMotors — [fecha]

1. Qué se hizo (lista breve, con enlaces)
2. Resultados vs. línea base (tabla de KPIs: antes → ahora → meta)
3. Qué funcionó y qué no (con datos)
4. Respuestas de IA: menciones y errores encontrados
5. Pendientes del dueño
6. Próximos pasos y prioridades del siguiente ciclo
7. Fecha del próximo mes intensivo
```
