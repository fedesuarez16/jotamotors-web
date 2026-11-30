# Informe de optimización SEO + GEO #1: JMotors

**Periodo:** diciembre 2026 (mes intensivo 1 de 4) · **Elaborado:** 2026-11-30 · **Próximo ciclo:** marzo 2027

## 1. Resumen

- **Las IA ya recomiendan a JMotors.** ChatGPT y Gemini lo nombran **primero** cuando se pregunta por un buen taller en Concón. La ficha de Google tiene **4.5 con 51 reseñas**.
- **El problema es la exactitud.** Las IA dan 5 datos falsos o contradictorios: precio inventado, horario, sábados, alineación y balanceo, y marcas. Este ciclo ataca eso.
- **La web pasó de 1 página a 17 URLs.** Todas tienen datos estructurados y publican explícitamente precio, horario y los servicios que no se hacen.
- **Faltan decisiones del dueño:** el horario real, la garantía, las marcas y el nombre de la ficha. Sin eso, las IA seguirán completando con datos inventados.

## 2. Qué se hizo

| Área | Entregado | Estado |
|---|---|---|
| Competencia | 10 talleres relevados en directorios y 5 comparados según ChatGPT con datos de Google Maps ([01](01-competencia.md)) | Hecho |
| Ficha de Google | Kit completo: nombre, categorías, descripción, servicios, fotos, respuestas a reseñas, preguntas frecuentes y publicaciones ([02](02-ficha-google.md)) | Listo para cargar (dueño) |
| Web | 7 páginas de servicio, Nosotros, 14 preguntas frecuentes, zonas atendidas, mapa, blog y JSON-LD en todas ([03](03-web.md)) | Hecho y **en producción** (PR #1) |
| GEO | Datos citables, `llms.txt`, crawlers de IA habilitados; **consulta directa a ChatGPT y Gemini** ([04](04-geo.md)) | Hecho. Perplexity pide cuenta |
| Contenido y reseñas | 4 artículos, 11 directorios y mensaje de WhatsApp ([05](05-contenido-resenas.md)) | Artículos hechos; directorios y reseñas a cargo del dueño |
| Medición | Auditoría de GA4, Vercel y Search Console; checklist de Ads, KPIs y plantilla ([06](06-medicion.md)) | Hecho. Ads sin acceso |

## 3. Resultados y línea base

| Indicador | Antes | Después del ciclo 1 |
|---|---|---|
| Páginas de la web | 1 | **17** |
| Páginas con datos estructurados | 0 | **17** |
| Precio publicado y legible por IA | No ("precio no publicado", según ChatGPT) | **Sí: $30.000**, en la página, el schema y llms.txt |
| Lista de servicios que no se hacen | No; la web ofrecía Neumáticos | **Sí**, en 5 lugares + llms.txt |
| ChatGPT: "buen taller en Concón" | — | **#1** |
| Gemini: "buen taller en Concón" | — | **#1** (sin búsqueda web) |
| Perplexity | — | Sin medir (pide cuenta) |
| Datos incorrectos en IA | — | **5** (meta ciclo 2: 0) |
| Reseñas en Google | — | **4.5 · 51** (Autopolo: 133; Beto Soluciones: 66) |
| Vercel Web Analytics | Apagado | Apagado (activar) |
| Search Console | Sin verificar | Sin verificar (verificar) |

El efecto en tráfico, posiciones y clics a WhatsApp se mide **después de desplegar**: Google tarda semanas en indexar y reordenar. Esa comparación es el primer punto del informe del ciclo 2.

## 4. Pendientes del dueño, en orden de impacto

1. **Horario real**: el bot dice L-V 9:00–17:00 y la ficha de Google (según ChatGPT) dice 9:00–18:00. Definir uno y usarlo en todos lados.
2. **Garantía**: ChatGPT cita clientes que mencionan "garantía de un año". Si es real, es el mejor dato diferenciador.
3. **Marcas que atienden** y años de experiencia.
4. **Confirmar que no hacen neumáticos, alineación ni balanceo.** Una página vieja de "JMotors Chile" los ofrece; identificarla y darla de baja o corregirla.
5. **Nombre de la ficha**: hoy es "JMotors Concon - Taller mecanico". Agregar palabras descriptivas al nombre va contra las reglas de Google; evaluar pasar a "JMotors Concón".
6. Confirmar si el Instagram @jmotorsconcon es oficial, si el fijo +56 32 365 8748 sigue activo y si el presupuesto se envía en menos de 24 horas.
7. Pedir reseñas por WhatsApp desde el día 1 (meta: 66 reseñas o más), sacar las 10 fotos y dar acceso a Google Ads.

Cuando lleguen estas respuestas, se cargan en `src/lib/business.ts` y aparecen solas en la web, en el schema y en llms.txt.

## 5. Pendientes técnicos (con tu aprobación)

1. ~~Commit, PR y deploy~~: hecho el 2026-11-30 (PR #1 mergeado; producción verificada en jmotorsconcon.com).
2. Activar Vercel Web Analytics y sacar `NEXT_PUBLIC_GA_ID` del entorno Preview.
3. Verificar Search Console y enviar el sitemap.
4. Marcar `contact_whatsapp` como evento clave en GA4.
5. Opcional: automatizar el pedido de reseñas desde n8n después de cada turno.

## 6. Prioridades del ciclo #2 (marzo 2027)

1. Medir el impacto: indexación, impresiones, clics en WhatsApp por página y reseñas.
2. Repetir el protocolo de 10 preguntas en ChatGPT, Gemini y Perplexity. Meta: 0 datos incorrectos.
3. Superar a Autopolo en cantidad de reseñas en el mediano plazo.
4. Publicar 4 a 5 artículos nuevos.
5. Google Ads: apuntar a las páginas de servicio y cargar las palabras clave negativas.
