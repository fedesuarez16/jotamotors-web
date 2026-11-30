# 2. Ficha de Google (Google Business Profile) — kit listo para cargar

Lo carga el dueño o quien administre la ficha en business.google.com. Todo el texto sale de `src/lib/business.ts` para que coincida con la web.

## A. Datos básicos (corregir primero)

| Campo | Valor |
|---|---|
| Nombre | Hoy la ficha se llama **"JMotors Concon - Taller mecanico"**. Agregar palabras descriptivas al nombre va contra las reglas de Google y puede llevar a una suspensión, aunque ayude al ranking. Recomendación: pasar a **"JMotors Concón"** (o al nombre que figure en el letrero real). Se cambia una sola vez y se mide el efecto en el ciclo 2. |
| Dirección | Av. Borgoño 25600, Concón, Valparaíso |
| Teléfono principal | +56 9 9131 8078 (si el fijo +56 32 365 8748 sigue activo, ponerlo como secundario; si no, sacarlo) |
| WhatsApp / chat | +56 9 4095 5661 |
| Sitio web | https://www.jmotorsconcon.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp |
| Horario | Lunes a viernes 9:00–17:00 · Sábado y domingo cerrado. **Ojo:** ChatGPT lee de la ficha **9:00–18:00**. Definir cuál es el real y dejar el mismo en la ficha, la web y el bot. |
| Horarios especiales | Cargar festivos (25 dic, 1 ene, etc.) como "cerrado" |
| Área de servicio | Concón, Reñaca, Viña del Mar, Quintero, Puchuncaví, Valparaíso |

> El parámetro UTM del sitio web permite separar en Analytics las visitas que vienen de la ficha.

## B. Categorías

- **Principal:** Taller de reparación de automóviles (Auto repair shop). Si "Mecánico" tiene más volumen en la zona, probarla como principal en el próximo ciclo y medir.
- **Secundarias** (elegir las que existan en el desplegable con nombre exacto):
  - Mecánico
  - Servicio de cambio de aceite
  - Taller de frenos
  - Servicio de aire acondicionado para automóviles
  - Servicio de mantenimiento de automóviles
- **No usar:** neumáticos, vulcanización, alineación, carrocería ni pintura, porque el taller no hace esos servicios.

## C. Descripción (696 caracteres; máximo 750)

```
JMotors es un taller mecánico en Av. Borgoño 25600, Concón. Hacemos mantención por kilometraje, cambio de aceite y filtros, revisión y reparación de frenos, diagnóstico con escáner, aire acondicionado automotriz, mecánica general y preparación para la revisión técnica. La revisión por kilometraje cuesta $30.000; la mantención y los demás trabajos se cotizan según marca, modelo y año, y enviamos la cotización por correo antes de reparar. Atendemos de lunes a viernes de 9:00 a 17:00 con hora agendada por WhatsApp. Recibimos autos de Concón, Reñaca, Viña del Mar, Quintero, Puchuncaví y Valparaíso. No realizamos neumáticos, alineación y balanceo, desabolladura y pintura, parabrisas ni audio.
```

## D. Servicios (sección "Servicios" de la ficha)

Cargar cada uno con su descripción corta y, en "Revisión por kilometraje", el precio fijo de $30.000:
Mantención por kilometraje · Cambio de aceite y filtros · Frenos (pastillas, discos, líquido) · Diagnóstico con escáner · Aire acondicionado automotriz · Mecánica general · Preparación revisión técnica.

## E. Fotos nuevas (lista de tomas)

Google premia fichas con fotos recientes y reales. Meta: **10 fotos este mes y 4 por mes después**. Sacarlas con el celular, con luz de día y en horizontal.

1. Fachada desde la calle, con el letrero legible (la más importante para que te encuentren).
2. Entrada y estacionamiento, cómo se ve al llegar.
3. Interior del taller con elevadores.
4. Equipo de trabajo (con permiso de cada persona).
5. Mecánico cambiando pastillas de freno (manos y pieza).
6. Escáner conectado a un auto, con la pantalla visible.
7. Cambio de aceite en proceso.
8. Revisión de aire acondicionado (manómetros).
9. Zona de atención o recepción.
10. Un auto terminado listo para entregar (sin patente visible).

Nombrar los archivos de forma descriptiva antes de subirlos (ej. `jmotors-concon-frenos.jpg`). Subir las mismas fotos a la web en `public/landing/` para reemplazar las de stock.

## F. Respuesta a reseñas

Responder **todas**, dentro de las 48 horas. Mencionar el servicio y la comuna de forma natural: Google lee las respuestas.

**Positiva**
> Gracias, [Nombre]. Nos alegra que la revisión de frenos haya quedado bien y que te hayas sentido bien atendido. Te esperamos en Concón para la próxima mantención.

**Neutra (3 estrellas)**
> Gracias por tu comentario, [Nombre]. Queremos saber qué pudimos hacer mejor; escríbenos al WhatsApp +56 9 4095 5661 y lo conversamos.

**Negativa**
> [Nombre], lamentamos tu experiencia. No es lo que buscamos para nuestros clientes. Por favor escríbenos al +56 9 4095 5661 o a jotamotors.concon@gmail.com para revisar tu caso directamente.

Reglas: no discutir en público, no revelar datos del cliente, no ofrecer descuentos a cambio de cambiar la reseña.

**Reseñas que no son reales**: si son spam o de alguien que nunca fue cliente, reportarlas desde la ficha con "Denunciar reseña". No responder con acusaciones.

## G. Preguntas frecuentes en la ficha

Si la ficha todavía tiene "Preguntas y respuestas", publicarlas desde la cuenta del negocio y responderlas. Si Google ya no muestra esa sección, publicar las mismas respuestas como publicaciones (sección H). Las respuestas son idénticas a las de la web:

1. ¿Cuál es el horario? → Lunes a viernes de 9:00 a 17:00. Sábados, domingos y festivos cerrado.
2. ¿Cuánto cuesta la revisión por kilometraje? → $30.000. No incluye aceite, filtros, insumos ni mano de obra de la mantención, que se cotizan según el auto.
3. ¿Cómo agendo? → Por WhatsApp al +56 9 4095 5661 con marca, modelo y año.
4. ¿Hacen neumáticos o alineación? → No. Tampoco desabolladura, pintura, parabrisas ni audio. Sí todo el resto de la mecánica.
5. ¿Atienden autos de Viña del Mar y Reñaca? → Sí, en nuestro taller de Concón.
6. ¿Dan presupuesto antes de reparar? → Sí, enviamos la cotización por correo y solo trabajamos con tu aprobación.

## H. Publicaciones (1 por semana durante el mes intensivo)

| Semana | Tipo | Texto | Botón → URL |
|---|---|---|---|
| 1 | Oferta / servicio | "Revisión por kilometraje en Concón: $30.000. Te decimos qué necesita tu auto según su pauta y te cotizamos la mantención antes de hacerla. Agenda de lunes a viernes." | Reservar → /servicios/mantencion-por-kilometraje |
| 2 | Novedad | "¿Ruido al frenar? Un chirrido suele ser el aviso de desgaste de las pastillas; un roce metálico significa que ya están dañando el disco. Revisamos tus frenos en Concón." | Más información → /blog/ruido-al-frenar-causas |
| 3 | Novedad | "Se encendió el check engine: si está fijo, agenda un diagnóstico; si parpadea, detén el auto. Diagnóstico con escáner en JMotors, Concón." | Más información → /blog/testigo-check-engine-encendido-que-hacer |
| 4 | Novedad (verano) | "Antes del verano, revisa el aire acondicionado: si enfría menos, puede haber una fuga. Revisamos el sistema antes de recargar." | Llamar / WhatsApp → /servicios/aire-acondicionado-automotriz |

Cada publicación lleva una foto real del taller (de la lista de la sección E). Agregar `?utm_source=google&utm_medium=organic&utm_campaign=gbp_post` a las URLs.

## I. Fichas duplicadas y NAP

1. Buscar en Maps "Av. Borgoño 25600 Concón" y revisar "Mecánica Rodriguez" y "Mecánico Electrónico Automotriz Particular".
2. Si alguna es del mismo negocio: desde esa ficha, "Sugerir una edición" → "Duplicado de otro lugar" → elegir JMotors. Si el dueño tiene acceso, cerrarla él.
3. Corregir "JMotors Chile" en tallermecanicorys.cl y demás directorios (ver `05-contenido-resenas.md`).
