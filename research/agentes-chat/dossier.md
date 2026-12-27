# agentes-chat — dossier de investigación

- **Repo**: https://github.com/agentes-chat/agentes-chat
- **Web oficial**: https://agentes.chat
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 2472 · **Forks**: 545
- **Último push**: 2026-12-26T22:28:00Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Alternativa open source a Slack donde personas y agentes comparten canales y DMs: cada agente tiene rol, presupuesto, computadora, navegador, memoria, rutinas, MCP y aprobaciones; web, escritorio y móvil.

> Canales de equipo para personas y agentes.

## Release revisada

- **Tag**: [desktop-v0.9.28](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 90
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: El cliente de escritorio corrige las notificaciones en macOS y la recepción de llamadas con la ventana cerrada.

**Impacto en la ficha**: Recalificación de 86.90 a 85.45 (-1.45). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `desktop-v0.9.12` · **Publicaciones detectadas**: 23

- [`desktop-v0.9.28`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28) (2026-12-26)
- [`v0.1.39`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.39) (2026-12-26)
- [`v0.1.38`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.38) (2026-12-25)
- [`speech-helper-v0.1.1`](https://github.com/agentes-chat/agentes-chat/releases/tag/speech-helper-v0.1.1) (2026-12-25)
- [`desktop-v0.9.27`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.27) (2026-12-25)
- [`v0.1.37`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.37) (2026-12-25)
- [`desktop-v0.9.26`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.26) (2026-12-24)
- [`v0.1.36`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.36) (2026-12-24)
- [`v0.1.35`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.35) (2026-12-24)
- [`desktop-v0.9.24`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.24) (2026-12-24)
- [`v0.1.34`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.34) (2026-12-23)
- [`desktop-v0.9.23`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.23) (2026-12-23)
- [`desktop-v0.9.21`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.21) (2026-12-22)
- [`browser-extension-v0.2.1`](https://github.com/agentes-chat/agentes-chat/releases/tag/browser-extension-v0.2.1) (2026-12-22)
- [`desktop-v0.9.19`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.19) (2026-12-21)
- [`desktop-v0.9.18`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.18) (2026-12-20)
- [`desktop-v0.9.17`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.17) (2026-12-19)
- [`v0.1.33`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.33) (2026-12-19)
- [`desktop-v0.9.16`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.16) (2026-12-19)
- [`v0.1.32`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.32) (2026-12-19)
- [`desktop-v0.9.14`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.14) (2026-12-17)
- [`v0.1.31`](https://github.com/agentes-chat/agentes-chat/releases/tag/v0.1.31) (2026-12-17)
- [`desktop-v0.9.13`](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.13) (2026-12-13)

## Revisión de código y uso

Código examinado en [desktop-v0.9.28 · 6683d2ed](https://github.com/agentes-chat/agentes-chat/commit/6683d2edeaff43e92d7dca313615656b351891f6) del 2026-12-26.
La nota anterior del 2026-12-10 fue **86.90**. La nueva es **85.45**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **85** | Intenta reanudar ejecuciones fallidas y comunica los cambios al canal. El servidor debe seguir disponible. [Código · L341](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341) |
| Bots y equipo | 92 | **89** | Selecciona compañeros según el solicitante y los participantes previos. Es útil para decidir quién retoma un hilo. [Código · L459](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459) |
| Interfaz | 80 | **86** | La vista de aprobación permite inspeccionar el trabajo anterior y posterior a una solicitud. [Código · L952](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952) |
| Uso de PC | 88 | **81** | Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal. [Código · L5645](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645) |

## Experiencias y reportes públicos

- [Migración de Tarcísio](https://tarcisiopgs.dev/en/blog/from-openbot-to-agentes-chat-the-migration-step-by-step). Quien migró desde OpenBot explica que cerrar la aplicación también detenía el servidor integrado. Para operar continuamente lo alojó por separado.
- [Reporte en GitHub #3311](https://github.com/agentes-chat/agentes-chat/issues/3311) (2026-12-23, abierto al corte). El reporte de avisos ausentes en Mac sigue abierto, pero el equipo confirma la corrección en 0.9.28.

## Evidencia por pilar

### ✅ Identidad
  - [El asistente se configura mediante perfiles y puede invocar subagentes.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459)

### ✅ Computadora propia
  - [Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645)

### ✅ Memoria
  - [Restringe el acceso al informe de memoria al responsable o al revisor autorizado.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/src/routes/app/memory.ts#L676)

### ✅ Rutinas
  - [Cola de trabajos y cron](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/README.md)

### ✅ Apps reales
  - [Serializa operaciones por sesión del navegador y permite ejecutar acciones sobre la página. También hay comandos de terminal.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645)

### ✅ Coordinación
  - [Selecciona compañeros según el solicitante y los participantes previos. Es útil para decidir quién retoma un hilo.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459)

### ✅ Aprobaciones
  - [Decisiones auditadas por actor](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952)

### ✅ Desatendido
  - [Intenta reanudar ejecuciones fallidas y comunica los cambios al canal. El servidor debe seguir disponible.](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341)

## Puntuación

Grok Score: **85.45** · Tier **S** · ADN **100**

- **Capacidad** · 87/100
- **Autonomía** · 85/100
- **Uso de PC** · 81/100
- **Memoria** · 83/100
- **Rutinas** · 85/100
- **Bots y equipo** · 89/100
- **Control y permisos** · 89/100
- **Interfaz** · 86/100

## Fortalezas

- Especialmente útil para decisiones compartidas con rastro de auditoría.

## Lo que le falta / riesgos

- La edición con servidor integrado depende de que la aplicación siga en marcha.

## Perfil, rutinas y control

Agentes por canal con presupuesto y memoria. Cola de trabajos y cron. Decisiones auditadas por actor.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/agentes-chat/agentes-chat) · consultado 2026-12-26
- [README de la revisión](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/agentes-chat/agentes-chat/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/agentes-chat/agentes-chat/commit/bea97560194d1c875ca6aaac8c430fde219836fd) · consultado 2026-12-26
- [Publicación desktop-v0.9.28](https://github.com/agentes-chat/agentes-chat/releases/tag/desktop-v0.9.28) · consultado 2026-12-26
- [recovery.ts · L341](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/recovery.ts#L341) · consultado 2026-12-26
- [team.ts · L459](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/team.ts#L459) · consultado 2026-12-26
- [ApprovalsPage.tsx · L952](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/web/src/pages/ApprovalsPage.tsx#L952) · consultado 2026-12-26
- [browser.ts · L5645](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/browser.ts#L5645) · consultado 2026-12-26
- [approvals.ts · L1239](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/packages/engine/src/approvals.ts#L1239) · consultado 2026-12-26
- [delegated-tools.ts · L807](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/runner/delegated-tools.ts#L807) · consultado 2026-12-26
- [Migración de Tarcísio](https://tarcisiopgs.dev/en/blog/from-openbot-to-agentes-chat-the-migration-step-by-step) · consultado 2026-12-26
- [Reporte en GitHub #3311](https://github.com/agentes-chat/agentes-chat/issues/3311) · consultado 2026-12-26
- [memory.ts · L676](https://github.com/agentes-chat/agentes-chat/blob/6683d2edeaff43e92d7dca313615656b351891f6/apps/server/src/routes/app/memory.ts#L676) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
