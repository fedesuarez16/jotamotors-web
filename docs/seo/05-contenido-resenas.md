# 5. Contenido, directorios y reseñas

## A. Artículos publicados (ciclo 1)

| URL | Búsqueda que ataca | Enlaza a |
|---|---|---|
| /blog/testigo-check-engine-encendido-que-hacer | "check engine encendido qué hacer" | Diagnóstico |
| /blog/ruido-al-frenar-causas | "ruido al frenar" | Frenos |
| /blog/cada-cuantos-kilometros-cambiar-aceite | "cada cuántos km cambiar aceite" | Aceite y filtros |
| /blog/preparar-auto-revision-tecnica | "cómo pasar la revisión técnica" | Revisión técnica |

Para agregar un artículo, se suma un objeto en `src/lib/articles.ts`. La página, el sitemap, el schema y llms.txt se generan solos.

**Próximo ciclo (marzo 2027), 1 por semana:** por qué el aire acondicionado no enfría; cada cuánto cambiar el líquido de frenos; qué revisar antes de un viaje largo; qué incluye la mantención de los 10.000/20.000 km; testigo de batería encendido.

## B. Alta y corrección en directorios

Usar **exactamente** los mismos datos en todos (copiar de aquí):

```
JMotors
Av. Borgoño 25600, Concón, Región de Valparaíso, Chile
+56 9 9131 8078 · WhatsApp +56 9 4095 5661
https://www.jmotorsconcon.com
Lunes a viernes 9:00–17:00
Taller mecánico: mantención por kilometraje, aceite y filtros, frenos, diagnóstico con escáner, aire acondicionado, mecánica general.
```

| Prioridad | Directorio | Acción | Por qué |
|---|---|---|---|
| 1 | Google Business Profile | Corregir (ver 02-ficha-google.md) | Maps y Gemini |
| 1 | Bing Places for Business (bingplaces.com) | Alta; se puede importar desde Google | Fuente de ChatGPT |
| 1 | Apple Business Connect (businessconnect.apple.com) | Alta | Apple Maps y Siri |
| 2 | tallermecanicorys.cl | Corregir "JMotors Chile": teléfono y horario | Aparece en los primeros resultados de "taller mecánico Concón" |
| 2 | trato.cl | Alta o corrección | Guía de mecánicos de Concón |
| 2 | bookia.cl | Alta (perfil gratuito) | Directorio de talleres con reseñas |
| 2 | Facebook (página del negocio) | Crear o completar con los mismos datos | Señal de entidad (`sameAs`) |
| 2 | Instagram | Completar la bio y el enlace | Señal de entidad (`sameAs`) |
| 3 | amarillas.cl / Cylex Chile / Infobel | Alta | Consistencia NAP |
| 3 | Waze (Waze for Cities / ads) | Verificar que el pin esté bien ubicado | Navegación |
| 3 | Foursquare (foursquare.com/add-place) | Alta | Alimenta a Apple y a otras apps |

Cuando cada perfil esté creado, pegar sus URLs en `business.sameAs` (`src/lib/business.ts`).

## C. Mensaje de WhatsApp para pedir reseñas

**Cuándo:** el mismo día que se entrega el auto, a la tarde. Una sola vez, sin insistir.
**Link:** en la ficha de Google, "Pedir reseñas" → copiar el enlace corto (g.page/r/…).

Mensaje (tono del taller, "tú"):

```
Hola [Nombre], gracias por confiar en JMotors con tu [auto/servicio]. Si quedaste conforme, nos ayudaría mucho que dejes tu opinión en Google, toma menos de un minuto: [LINK]
Y si algo no quedó como esperabas, respóndeme por aquí y lo solucionamos.
```

Variante corta (cliente frecuente):

```
Hola [Nombre], ¿cómo anda el auto después del servicio? Si te gustó la atención, tu reseña en Google nos ayuda a que más gente de Concón nos encuentre: [LINK]
```

Reglas de Google:
- **No** ofrecer descuentos ni regalos a cambio de reseñas.
- **No** pedir solo a quienes quedaron contentos con un filtro previo ("si nos das 5 estrellas…").
- Pedir a todos los clientes, siempre después del servicio.

**Meta:** 15 reseñas nuevas en el mes intensivo y 5 por mes después, para pasar de 51 a 66+ reseñas manteniendo un promedio ≥ 4.5 (Autopolo tiene 133).

**Automatización (siguiente paso, requiere aprobación):** el CRM ya registra los turnos agendados. Se puede agregar al flujo de n8n un envío automático de este mensaje (plantilla de WhatsApp aprobada en YCloud) el día del turno a las 18:00. No se implementó en este ciclo.
