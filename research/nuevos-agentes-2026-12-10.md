# Investigación de nuevos agentes — 10 de diciembre de 2026

## Alcance y comprobación de duplicados

Se consultó mediante el MCP de InsForge la tabla `radar_products`: 33 filas. Se contrastaron los repositorios completos de las 33 filas con los candidatos, además de `data/agents.json` y `research/index.json`. Los tres siguientes no figuraban en esas fuentes al momento de la consulta. La coincidencia de nombres por sí sola no implica duplicado: el OpenBot existente pertenece a `nightly-labs`.

Este documento registra una revisión de fuentes públicas, no una prueba de instalación ni una auditoría integral de seguridad. Los valores de GitHub cambian. Se revisaron las tres releases más recientes visibles por proyecto, no todo el historial de commits. La API directa de GitHub devolvió límite de consultas; las cifras proceden de las páginas públicas consultadas. Las funciones de `main` pueden ser posteriores a los instaladores y no se debe atribuir automáticamente a la última release todo lo documentado en `main`.

## Criterio de cuantificación

Los pilares del Radar son identidad (10), computadora (18), memoria (10), rutinas (16), apps (14), coordinación (12), aprobaciones (10) y trabajo desatendido (10). Se muestra evidencia afirmativa y se identifica lo no comprobado; desconocido no equivale a inexistente. El número es una **cobertura documental preliminar**, no el score global del ranking: este último requiere evaluar las ocho dimensiones y calibrarlas frente a los demás productos. El trabajo desatendido solo cuenta con el servidor o la aplicación en ejecución. Los puntos no prueban calidad ni paridad con Grok Bot o dots.

| Proyecto | Licencia del código | Estrellas / forks observados | Pilares documentados | Cobertura ponderada preliminar |
|---|---|---:|---:|---:|
| Sugabots | MIT; marca y algunos activos excluidos | 102 / 17 | 7/8; memoria no comprobada | 90/100 |
| Emplio | AGPL-3.0; marca excluida | 22 / 2 | 8/8 | 100/100 |
| Benchhand | Apache-2.0 | 5 / 1 | 7/8; memoria de largo plazo no comprobada | 90/100 |

La cobertura de computadora para Benchhand significa acceso al ordenador local, no una máquina separada en la nube. En Emplio, la coordinación es entre un gestor y roles/subagentes, no equivale a afirmar que todos tienen un ordenador individual persistente. En Sugabots, una computadora puede ser del bot o compartirse por proyecto.

## Sugabots — nitrictech/sugabots

- **Repositorio y licencia:** https://github.com/nitrictech/sugabots ; https://github.com/nitrictech/sugabots/blob/main/LICENSE.md . El README declara MIT para el software salvo excepciones y excluye marcas e imágenes de marca.
- **Producto:** espacio autoalojado para personas y bots, proyectos compartidos, roles y modelos por bot, herramientas y MCP. Los bots pueden mencionarse, navegar y ejecutar código en computadoras de bot o proyecto. Incluye permisos y aprobaciones, horarios, webhooks y eventos GitHub; las rutinas funcionan mientras el servicio esté activo. Integraciones documentadas incluyen Linear, Notion, Stripe, Sentry, Jira y GitHub.
- **Evidencia por pilar:** identidad: bots con modelos y roles; computadora: código, software y navegación; memoria: conversaciones y resultados persistidos, pero no se comprobó memoria duradera autónoma entre tareas; rutinas: horarios y eventos; apps: conectores y MCP; coordinación: menciones entre bots; aprobaciones: herramientas configurables con revisión; desatendido: automatizaciones en servidor. Fuente: https://github.com/nitrictech/sugabots#readme .
- **Límites:** Docker y operación de servidor; no se verificó experimentalmente el aislamiento ni si todas las funciones de `main` están en la versión distribuida. El README dice que los datos relevantes llegan a los proveedores de modelo y conectores elegidos.

### Últimas tres releases visibles, de más reciente a más antigua

1. [v0.5.0, 6 noviembre](https://github.com/nitrictech/sugabots/releases/tag/v0.5.0): resúmenes Markdown, estado y errores de rutinas, teclado y portapapeles al tomar el control del escritorio, espacio de disco de computadoras, herramientas para hilos y menciones en canales. La propia nota enlaza un comparador `v0.4.1...v0.4.2` pese a titularse v0.5.0: conservar esa inconsistencia y no asumir que el enlace del changelog describe correctamente el alcance.
2. [v0.4.1, 3 noviembre](https://github.com/nitrictech/sugabots/releases/tag/v0.4.1): mueve la acción «marcar terminado» junto a detalles y anima avatares en hilos nuevos.
3. [v0.4.0, 3 noviembre](https://github.com/nitrictech/sugabots/releases/tag/v0.4.0): rediseño de navegación y rutinas por bot, trabajo en issues y revisión de PR de GitHub, canales por bot, resultados de rutinas y mejoras del navegador observable.

## Emplio — emplio-app/emplio

- **Repositorio y licencia:** https://github.com/emplio-app/emplio ; https://github.com/emplio-app/emplio/blob/main/LICENSE . AGPL-3.0; el nombre y el logotipo están excluidos de la licencia de software.
- **Producto:** asistente compartido por una empresa. Un gestor distribuye trabajo a roles, con subagentes y memoria compartida en repositorios Git; usa contenedores, navegador, terminal y aplicaciones. Tiene tareas programadas y por eventos, aprobaciones para acciones que envían, modifican o borran, y canales web, Telegram y escritorio. El README describe MCP remoto y conectores directos o mediante terceros. La instalación documentada requiere Docker y una clave de OpenRouter.
- **Evidencia por pilar:** identidad: roles guardados con instrucciones; computadora: contenedor o equipo local conectado y navegador; memoria: repositorios y lecciones compartidas; rutinas: cron, eventos y tareas; apps: integraciones y MCP; coordinación: gestor y delegación hasta tres niveles; aprobaciones: acciones de apps; desatendido: agente en segundo plano y automatizaciones. Fuente: https://github.com/emplio-app/emplio#readme .
- **Límites:** repositorio con adopción observada pequeña; proveedor de modelo externo requerido en la instalación documentada; varias integraciones pasan por servicios externos. Reglas de aprobación de apps no demuestran que todo comando de terminal tenga aprobación previa. El README reconoce que el modelo puede leer una contraseña después de que se escriba en una web.

### Últimas tres releases visibles, de más reciente a más antigua

1. [v1.4.66, 10 diciembre](https://github.com/emplio-app/emplio/releases/tag/v1.4.66): atribución de registros a anuncios; la nota dice que no cambia la experiencia de la aplicación. No implica mejora de autonomía.
2. [v1.4.64, 10 diciembre](https://github.com/emplio-app/emplio/releases/tag/v1.4.64): puntero visible durante navegación, indicador de ejecución local o en nube, menos errores por arranques simultáneos de Python y mejoras de voz y tarjetas de aprobación en móvil.
3. [v1.4.63, 10 diciembre](https://github.com/emplio-app/emplio/releases/tag/v1.4.63): acelera pasos evitando reinstalaciones repetidas y bloqueos entre chats; añade relay para solicitudes del runner con alternativa directa si falla.

## Benchhand — anshcantcode/benchhand

- **Repositorio y licencia:** https://github.com/anshcantcode/benchhand ; https://github.com/anshcantcode/benchhand/blob/main/LICENSE . Apache-2.0. Antes se llamaba Teammate.
- **Producto:** aplicación local para Windows y Linux con compañeros configurables, modelos locales o remotos, tareas, traspasos, rutinas, MCP y revisión de acciones. El usuario puede aprobar, rechazar o editar acciones compatibles. SQLite guarda tareas, eventos y horarios; eso no demuestra por sí solo memoria semántica persistente del agente. Puede controlar captura, ratón y teclado según permisos y acceso temporal.
- **Evidencia por pilar:** identidad: roles e instrucciones; computadora: control optativo del ordenador local; memoria: no comprobada como memoria del agente entre tareas; rutinas: programación con aplicación activa; apps: GitHub, Slack y MCP; coordinación: traspaso a otro compañero; aprobaciones: archivos, Slack, GitHub y herramientas MCP compatibles; desatendido: tareas en segundo plano mientras la aplicación y el equipo estén activos. Fuente: https://github.com/anshcantcode/benchhand#readme .
- **Límites:** pre-release y adopción observada muy pequeña; no es servidor persistente en nube. Los datos locales no están cifrados por la aplicación y los servidores MCP importados no están aislados por Benchhand. En Linux Wayland, captura y entrada dependen del compositor y portal. La conexión Anthropic nativa tenía cobertura simulada, sin prueba con clave real por el desarrollador en ese entorno.

### Últimas tres releases visibles, de más reciente a más antigua

1. [v0.4.3, 27 octubre](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.3): terminal que comparte tareas y aprobaciones, API nativa de Anthropic, ediciones exactas de archivos revisables, mejoras de aprobación y registros con redacción de secretos. La terminal requiere sesión de escritorio y almacén de credenciales desbloqueado.
2. [v0.4.2, 21 octubre](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.2): selector de modelo y esfuerzo para CLI, y adaptadores experimentales de OpenCode, Copilot CLI y Qwen Code. Los adaptadores indicados no tenían verificación con sesión real en el equipo de desarrollo.
3. [v0.4.1, 21 octubre](https://github.com/anshcantcode/benchhand/releases/tag/v0.4.1): carpetas de trabajo por asistente, escrituras con aprobación, controles de rutas y simplificación de incorporación y navegación.

## Candidato excluido por dependencia con licencia separada

[CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot#open-source-local-operation-and-licensing) es cercano funcionalmente y su plantilla es MIT, pero su propia documentación dice que usa CopilotKit Intelligence con licencia separada: licencia local gratuita y licencia de prueba o producción en Kubernetes. La transparencia del conjunto y el carácter abierto de ese componente no quedan demostrados con la evidencia revisada. Por el requisito estricto de código abierto, se deja fuera de los candidatos admitidos hasta aclararlo. No confundirlo con `nightly-labs/openbot`, ya presente en la base.

## Estado de incorporación

Investigación registrada en este archivo. No se ha asignado puntuación editorial global ni insertado ninguna fila en `radar_products`; faltaría convertir estas fichas al esquema de `research/index.json`, calibrar las ocho dimensiones y sincronizar el catálogo. La ausencia de ejecución real y las capacidades aún no verificadas deben mantenerse explícitas en cualquier alta.
