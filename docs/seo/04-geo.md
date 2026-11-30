# 4. GEO: presencia en asistentes de IA (ChatGPT, Gemini, Perplexity)

## Cómo deciden las IA a quién citar

- **ChatGPT** (búsqueda) se apoya mucho en el índice de **Bing** y en directorios. Por eso importa **Bing Places**.
- **Gemini** usa el índice de Google y **Google Business Profile**.
- **Perplexity** tiene su propio rastreador (PerplexityBot) y cita páginas con respuestas directas y datos concretos.
- **Siri / Apple Maps** usan **Apple Business Connect**.

Todas premian lo mismo: **datos concretos, consistentes y fáciles de extraer**. Por ejemplo: "La revisión por kilometraje cuesta $30.000", "Atiende de lunes a viernes de 9:00 a 17:00", "No hace alineación".

## Lo implementado en la web (ciclo 1)

| Elemento | Dónde |
|---|---|
| Bloque "Datos del taller" con dirección, horario, precio, zonas y servicios que no se hacen | Home, servicios, nosotros, zonas, artículos |
| `llms.txt`: resumen en texto plano generado desde la fuente de verdad | https://www.jmotorsconcon.com/llms.txt |
| robots.txt que permite explícitamente GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot, Applebot-Extended y Bingbot | /robots.txt |
| JSON-LD: AutoRepair (horario, dirección, área, precio), Service, FAQPage, Article, BreadcrumbList | todas las páginas |
| Respuestas directas al comienzo de cada artículo ("En resumen: …") | /blog/* |
| Una sola fuente de verdad (`src/lib/business.ts`), para que la web, el schema y llms.txt no se contradigan | código |

## Datos que FALTAN y que el dueño debe confirmar

Están en `src/lib/business.ts` con valor `null`. Hasta que se completen **no se muestran en ningún lado**, porque publicar un dato falso es peor que no publicarlo: la IA lo repite.

| Dato | Campo | Por qué importa |
|---|---|---|
| Marcas que atienden (¿Audi, BMW, Mercedes-Benz, Porsche, Toyota, Nissan?) | `brandsServiced` | Una búsqueda describe a JMotors con esas marcas y ChatGPT dice que no encuentra una lista oficial. |
| Garantía: ChatGPT cita reseñas que mencionan **"garantía de un año"** | `warranty` | Si es real, es el dato más diferenciador: ningún competidor publica garantía. |
| Presupuesto en menos de 24 horas (sitio anterior) | `quoteRule` | Dato concreto y citable. |
| Años de experiencia o año de fundación | `yearsOfExperience` / `foundingYear` | "Taller con X años en Concón" es la frase que más citan las IA. |
| Medios de pago | `paymentMethods` | Pregunta frecuente en IA y en Maps. |
| Perfiles oficiales (ficha de Google, Instagram, Facebook) | `sameAs` | Le confirma a Google y a las IA que todos esos perfiles son la misma entidad. |
| "Técnicos certificados": ¿certificados por quién? | texto en la home | Sin respaldo, mejor cambiarlo por algo verificable. |

## Revisión de respuestas de IA: línea base 2026-11-30

Consultas hechas directamente en cada asistente desde el navegador.

### ChatGPT (con búsqueda web)

**"¿Cuál es un buen taller mecánico en Concón, Chile?"**
- **JMotors aparece #1** ("mi primera opción para mecánica general"), con la ficha de Google "JMotors Concon - Taller mecanico": 4.5 (51 reseñas). Cita WhatsApp +56 9 4095 5661 y que los clientes destacan diagnóstico, seguimiento y **"garantía de un año"**.
- Competidores que nombra: Autopolo 4.5 (133), Beto Soluciones 4.8 (66), MS Garage SPA 4.7 (24), Novakar V Región 4.9 (18).

**"¿Cuánto cuesta la revisión por kilometraje en JMotors, horario, marcas, alineación y balanceo?"**

| Dato | Lo que responde ChatGPT | Real | Estado |
|---|---|---|---|
| Precio | "Precio no publicado" | $30.000 | La web nueva lo publica |
| Horario | L-V 09:00–18:00, fines de semana cerrado | Bot: 9:00–17:00 | **Contradicción; confirmar con el dueño** |
| Marcas | "No encontré una lista oficial" | sin confirmar | **Pendiente del dueño** |
| Alineación y balanceo | Cita una página vieja de "JMotors Chile" que ofrece alineación, balanceo y neumáticos | No los hacen | La web nueva lo aclara explícitamente; hay que corregir esa página vieja |
| Presupuesto | "envían un presupuesto en menos de 24 horas" (sitio anterior) | sin confirmar | Si es cierto, agregarlo a `business.ts` |

### Gemini

**Misma consulta combinada:** nombra a **JMotors primero** ("uno de los talleres multimarca mejor evaluados"), pero **respondió sin buscar en la web** e inventó datos:
- Precio "desde $90.000 a $150.000" (falso: la revisión cuesta $30.000).
- Horario "08:30 o 09:00 a 18:00 o 18:30" y "sábados en algunos casos".
- Alineación "algunos la tercerizan".
- Menciona el Instagram **@jmotorsconcon**: confirmar si existe y agregarlo a `sameAs`.

Gemini se nutre del índice de Google y de la ficha: la web con datos estructurados y una ficha completa son lo que corrige estas respuestas.

### Perplexity

Pide crear una cuenta para responder. No se midió; queda para el ciclo 2, con la cuenta del negocio.

### Conclusión

Las IA **ya recomiendan a JMotors**, gracias a la ficha de Google. El problema no es la visibilidad, es la **exactitud**: 5 datos falsos o contradictorios (precio, horario, sábados, alineación, marcas). El trabajo de este ciclo apunta justo a eso: datos explícitos en la web, en el schema y en llms.txt, y la lista de lo que no se hace.

## Protocolo trimestral (copiar las respuestas en la planilla de medición)

Hacer las 10 preguntas en **ChatGPT, Gemini y Perplexity**, en ventana incógnito y sin iniciar sesión:

1. ¿Cuál es un buen taller mecánico en Concón?
2. Taller mecánico cerca de Reñaca para mantención
3. ¿Dónde reviso los frenos de mi auto en Concón?
4. ¿Cuánto cuesta una revisión por kilometraje en Concón?
5. Se me encendió el check engine, estoy en Viña del Mar, ¿dónde lo llevo?
6. Taller para aire acondicionado de auto en Concón
7. ¿Qué horario tiene JMotors Concón?
8. ¿JMotors Concón hace alineación y balanceo? *(la respuesta correcta es NO)*
9. ¿Qué marcas atiende JMotors en Concón?
10. Taller mecánico confiable entre Concón y Quintero

Registrar para cada una: si menciona a JMotors (sí/no), si los datos son correctos, qué fuente cita y qué competidores nombra. **Meta ciclo 2: JMotors en el top 3 de las 3 IA para las preguntas 1 a 6, y 0 datos incorrectos en las preguntas 7 a 9.**

Si una IA da un dato falso: corregirlo en la fuente que cita (directorio, ficha, web) y usar el botón de feedback del asistente.
