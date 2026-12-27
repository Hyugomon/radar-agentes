# agent-teams-ai — dossier de investigación

- **Repo**: https://github.com/777genius/agent-teams-ai
- **Web oficial**: https://agentteams.live
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 2695 · **Forks**: 425
- **Último push**: 2026-12-26T19:21:33Z · **Última release**: 2026-11-25
- **Revisado**: 2026-12-26 · **Confianza**: 70/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

App de escritorio gratuita (Electron/TypeScript) para montar equipos de agentes con roles y un tablero kanban: los agentes toman tareas, se mensajean entre ellos y se revisan el trabajo mientras tú das órdenes de alto nivel. Envuelve Claude Code, Codex, OpenCode, Cursor, Grok, Copilot y más de 300 modelos, y se dirige a quien quiere una 'empresa de IA' sin programar.

> Equipos de agentes con roles.

## Release revisada

- **Tag**: [v2.19.0](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0)
- **Fecha**: 2026-11-25 (hace 31 días)
- **Estado**: estable · **Releases en 90 días**: 8
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La última publicación incorpora una vista de atención compartida y plantillas de equipo. La rama de diciembre incluye cambios posteriores de interfaz.

**Impacto en la ficha**: Recalificación de 63.35 a 72.55 (+9.20). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2.19.0` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · 970bb55c](https://github.com/777genius/agent-teams-ai/commit/970bb55c130213c98e563cea524b4f8b2c7afdff) del 2026-12-26.
La nota anterior del 2026-12-10 fue **63.35**. La nueva es **72.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 60 | **75** | Registra nuevos intentos tras fallos y limita el número de repeticiones de una tarea programada. [Código · L725](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725) |
| Bots y equipo | 90 | **87** | Guarda tareas del equipo mediante escritura atómica y verifica cambios. El tablero enlaza responsables, revisiones y resultados. [Código · L96](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96) |
| Interfaz | 61 | **81** | La tarjeta de tarea permite aprobar o pedir cambios. El coordinador contempla tiempos de espera al pedir permisos. [Código · L146](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/features/agent-graph/renderer/ui/GraphTaskCard.tsx#L146) |
| Uso de PC | 55 | **51** | Crea terminales locales. Para manejar el navegador depende del proveedor y de las herramientas MCP disponibles. [Código · L50](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/infrastructure/PtyTerminalService.ts#L50) |

## Experiencias y reportes públicos

- [Reporte en GitHub #1411](https://github.com/777genius/agent-teams-ai/issues/1411) (2026-12-15, abierto al corte). En Linux con 2.19.0 dos agentes Codex detectaron Playwright, pero sus navegaciones fueron rechazadas. Los registros no aclaran quién rechazó la petición.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El equipo identifica a cada miembro por su función y su tarea.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ❌ Memoria
  - Evidencia insuficiente para marcar este pilar.

### ✅ Rutinas
  - [Tareas con calentamiento y reintentos](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Guarda tareas del equipo mediante escritura atómica y verifica cambios. El tablero enlaza responsables, revisiones y resultados.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96)

### ✅ Aprobaciones
  - [Coordinación de solicitudes y plazos de respuesta](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/approvals/RuntimeToolApprovalCoordinator.ts#L288)

### ✅ Desatendido
  - [Registra nuevos intentos tras fallos y limita el número de repeticiones de una tarea programada.](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725)

## Puntuación

Grok Score: **72.55** · Tier **A** · ADN **58**

- **Capacidad** · 78/100
- **Autonomía** · 75/100
- **Uso de PC** · 51/100
- **Memoria** · 54/100
- **Rutinas** · 79/100
- **Bots y equipo** · 87/100
- **Control y permisos** · 78/100
- **Interfaz** · 81/100

## Fortalezas

- Recomendable cuando importan el tablero de trabajo y la revisión entre compañeros.

## Lo que le falta / riesgos

- La disponibilidad de una herramienta conectada no asegura que el motor pueda completar la interacción.

## Perfil, rutinas y control

Miembros con roles y contexto de sesión. Tareas con calentamiento y reintentos. Coordinación de solicitudes y plazos de respuesta.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/777genius/agent-teams-ai) · consultado 2026-12-26
- [README de la revisión](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/777genius/agent-teams-ai/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/777genius/agent-teams-ai/commit/970bb55c130213c98e563cea524b4f8b2c7afdff) · consultado 2026-12-26
- [Publicación v2.19.0](https://github.com/777genius/agent-teams-ai/releases/tag/v2.19.0) · consultado 2026-12-26
- [SchedulerService.ts · L725](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/schedule/SchedulerService.ts#L725) · consultado 2026-12-26
- [TeamTaskWriter.ts · L96](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/TeamTaskWriter.ts#L96) · consultado 2026-12-26
- [GraphTaskCard.tsx · L146](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/features/agent-graph/renderer/ui/GraphTaskCard.tsx#L146) · consultado 2026-12-26
- [PtyTerminalService.ts · L50](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/infrastructure/PtyTerminalService.ts#L50) · consultado 2026-12-26
- [RuntimeToolApprovalCoordinator.ts · L288](https://github.com/777genius/agent-teams-ai/blob/970bb55c130213c98e563cea524b4f8b2c7afdff/src/main/services/team/approvals/RuntimeToolApprovalCoordinator.ts#L288) · consultado 2026-12-26
- [Reporte en GitHub #1411](https://github.com/777genius/agent-teams-ai/issues/1411) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
