# Marco Rohns

**Implantación de IA | Customer Success | Gestión técnica de cuentas**

Uplengen, Alemania · marco.rohns12@gmail.com
linkedin.com/in/marco-rohns · marcorhs.github.io/es/ · manemap.app · [Chatbot del aeropuerto de Viena](https://marcorhs.github.io/es/#vienna)
Incorporación inmediata · Empleo indefinido en remoto desde Alemania · Preferencia por jornada completa

## Perfil profesional

En Ryte gestioné la incorporación, la adopción del producto y las renovaciones de unas 90 cuentas con cerca de 3 millones de euros de ingresos recurrentes anuales. En e-bot7 ayudé a grandes empresas a implantar chatbots de IA. Hoy desarrollo ManeMap en Kotlin y Supabase. El funcionamiento diario está automatizado. Laura, mi socia, se ocupa de los contenidos ecuestres y yo mantengo la aplicación fuera del horario laboral. Busco un puesto estable de implantación de IA, consultoría de soluciones, Customer Success técnico o gestión técnica de cuentas. Puedo dedicar toda la jornada al puesto y viajar una vez por trimestre como máximo. También valoraría una jornada parcial.

## Experiencia profesional

### Fundador — ManeMap (The Rohns UG)
Agosto de 2025 – actualidad · En remoto

Tecnologías · Kotlin, Compose Multiplatform, Supabase, PostgreSQL, Deno, TypeScript, pgvector, Gemini, RAG, RevenueCat y Claude Code

- Coordiné al equipo externo que desarrolló la primera versión en React Native. Desde abril de 2026 desarrollo y publico la aplicación actual en Kotlin y el backend en Supabase. Utilizo herramientas de IA para programar y revisar el código. Las decisiones técnicas y la publicación son responsabilidad mía. Disponible en iOS y Android desde mayo de 2026, con suscriptores de pago mensuales y anuales.
- Diseñé Milo, un asistente de IA que combina información veterinaria seleccionada en alemán e inglés con la ficha del caballo, el tiempo local y el historial de entrenamiento para ofrecer consejos diarios. Utiliza generación aumentada por recuperación (RAG) y búsqueda vectorial con pgvector y vectores de 768 dimensiones.
- Implanté controles en varias etapas. Antes de generar la respuesta, unas reglas y un clasificador adicional identifican posibles urgencias. Después, el servidor filtra indicaciones peligrosas sobre medicamentos y etiquetas internas.
- Defino las pruebas y decido cuándo publicar cada versión. Documenté los fallos detectados en la derivación de urgencias de Milo, las correcciones y un caso que quedó pendiente.
- Desarrollé el backend con un modelo de datos en PostgreSQL, políticas de seguridad por fila, Edge Functions y procesos de gestión de contenidos. Incorporé mediciones del tiempo de cada etapa para investigar incidencias.
- Desarrollé AskCV con validación de entradas, límites de consultas, comprobación de referencias y pruebas de regresión ante entradas maliciosas. Publiqué el código, el análisis de riesgos y los resultados de la evaluación.
- Tras el aviso de un cliente, detecté que Milo utilizaba la ficha de otro caballo. Corregí la selección de la ficha en el servidor en un día.
- Automaticé el informe diario y la actualización de los paneles con n8n. Corregí errores en las llamadas a las API y ajusté las fechas según la zona horaria de cada fuente.

### Customer Success Manager · Senior desde septiembre de 2023 — Ryte GmbH (adquirida por Semrush)
Agosto de 2022 – septiembre de 2025 · En remoto

Herramientas · Plataforma de experiencia web y SEO de Ryte, Jira y Confluence

- Gestioné unas 90 cuentas con cerca de 3 millones de euros de ingresos recurrentes anuales. Me ocupaba de la incorporación de clientes, la adopción del producto, la resolución de incidencias técnicas y las renovaciones.
- Ascendí a Senior Customer Success Manager en septiembre de 2023 por los resultados de mi cartera.
- En una de mis cuentas, la dirección del cliente quiso rescindir el contrato poco después de firmarlo. Antes de la reunión inicial preparé flujos de trabajo adaptados a sus objetivos para que el equipo viera resultados en las primeras semanas. Acordamos un plan de implantación y revisamos los avances periódicamente con la dirección. El cliente renovó y amplió su cuota mensual de unos 10.000 € a 12.000 €.
- Dirigí las renovaciones y ampliaciones de grandes cuentas, desde la definición de objetivos al inicio de la relación hasta las revisiones trimestrales de negocio.
- Trabajé con clientes de Alemania, Austria, Suiza y otros mercados. Analicé el consumo y el uso de las licencias por usuario para detectar oportunidades de adopción y ampliación.
- Contribuí a automatizar la incorporación de clientes y utilicé los datos de uso para mejorar la adopción del producto.
- Coordiné a los equipos de producto, desarrollo y ventas para resolver problemas técnicos e incorporar las necesidades de los clientes a la planificación del producto.
- Impulsé el uso de nuevas funciones de SEO basadas en IA y elaboré guías de actuación para el equipo de Customer Success con indicadores de seguimiento.

### Customer Adoption Manager — e-bot7 (adquirida por LivePerson)
Febrero de 2021 – julio de 2022 · Modalidad híbrida

Especialidad · IA conversacional para equipos de atención al cliente de grandes empresas

- Dirigí la incorporación de equipos de atención al cliente y la implantación de chatbots. Hice seguimiento del uso y la satisfacción. Uno de los proyectos en los que participé fue el lanzamiento del chatbot del aeropuerto de Viena.
- Configuré diálogos, datos de entrenamiento de NLU y reglas de respuesta alternativa y derivación. Acordé con clientes y desarrolladores los formatos de datos y límites de peticiones para las integraciones REST.
- En el aeropuerto de Viena configuré y probé la derivación de consultas a Zendesk y enseñé a la persona responsable del chatbot a actualizar los diálogos.
- Analicé los indicadores de adopción y los patrones de uso para detectar dificultades y proponer mejoras de producto.
- Trabajé con producto, ventas y desarrollo a escala internacional. Personalicé interfaces de chat con CSS.

### Consultor de selección — eXperts consulting center, Múnich
Marzo de 2020 – enero de 2021

- Seleccioné especialistas en informática e ingeniería y directivos. Gestioné las ventas desde la prospección hasta el cierre.

### Jefe de proyecto — Move-Ment.net, España y Alemania
Septiembre de 2011 – febrero de 2020 · Por proyectos desde 2018

- Dirigí proyectos y eventos para clientes con equipos multidisciplinares. Simplifiqué procesos con métodos Lean.

## Arquitectura y decisiones técnicas

- **Milo.** Evaluación de riesgos, búsqueda vectorial de 768 dimensiones, contexto del caballo, generación con Gemini y filtros en el servidor. Mido tiempos por fase para localizar incidencias.
- **Tecnologías.** Unifiqué datos, autenticación, funciones y búsqueda en Supabase. Sustituí React Native por una base común en Kotlin.
- **Milo, [v117 del 21 de agosto de 2026](https://marcorhs.github.io/docs/milo-evaluation.md).** De 103 casos de derivación quedó un fallo conocido. Sin regresiones imprevistas. Se superaron 12 de 12 pruebas básicas en producción. No se evaluaron la validez clínica, la búsqueda ni versiones posteriores.
- **AskCV.** El modelo recibe el CV sin búsqueda vectorial ni herramientas. El [informe del 2 de octubre de 2026](https://marcorhs.github.io/docs/evaluation.md) recoge 31 de 31 pruebas de regresión por patrones superadas y pruebas en producción. Una cita válida no garantiza la exactitud.
- **Responsabilidad.** Producto, arquitectura, datos, seguridad, evaluación y publicación. Uso Claude Code e integraciones mediante MCP como apoyo al desarrollo y al control de calidad.
- **Documentación.** [Arquitectura de ManeMap](https://marcorhs.github.io/es/architecture.html) · [AskCV](https://marcorhs.github.io/es/askcv.html) · [Código público](https://github.com/MarcoRhs/MarcoRhs.github.io) · [Análisis de riesgos](https://marcorhs.github.io/docs/threat-model.md). El código de ManeMap es privado y yo describo su implementación.

## Competencias

- **Gestión.** Adopción de IA, grandes cuentas, equipos, interlocutores y proyectos. Jira, Confluence y monday.com.
- **IA.** RAG, pgvector, embeddings, diseño de instrucciones, evaluación de modelos, pruebas de regresión, seguridad frente a inyección de instrucciones, Gemini, API de Claude y OpenAI, agentes, Claude Code y MCP.
- **Desarrollo.** Kotlin, Compose Multiplatform, Supabase, PostgreSQL, seguridad por fila, Edge Functions (Deno y TypeScript), API REST, RevenueCat y publicación en App Store y Google Play.
- **Automatización.** Procesos de negocio, n8n, Make.com, Zapier e integración de API.

## Formación y certificaciones

- AI Agent Bootcamp — AI Academy (2025)
- Foundations of AI — AI Academy (2024)
- Generative AI Overview for Project Managers — Project Management Institute (2024)
- Artificial Intelligence for Project Managers — LinkedIn Learning, curso aprobado por el PMI (2024)
- Introduction to Microsoft 365 Copilot — Microsoft (2023)
- Generative AI Learning Path — Google Cloud Skills Boost (2023)
- Career Essentials in Generative AI — Microsoft y LinkedIn (2023)
- Digital Marketing & E-commerce Certificate — Coursera / Google (2023)
- ThePowerMBA — Programa de gestión empresarial en línea (2020 – 2022)
- Certificados en administración de empresas — Harvard Business Publishing (2021 – 2022)
- Project Management — IHK Akademie (2019)

## Idiomas

Español y alemán nativos · Inglés fluido
