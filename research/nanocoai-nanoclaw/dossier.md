# nanoclaw — dossier de investigación

- **Repo**: https://github.com/nanocoai/nanoclaw
- **Web oficial**: https://nanoclaw.dev
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 31351 · **Forks**: 12531
- **Último push**: 2026-12-26T12:24:13Z · **Última release**: 2026-12-23
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Asistente ligero que ejecuta cada agente en su propio contenedor, con memoria, tareas programadas y canales como WhatsApp, Telegram, Slack y Gmail. Está pensado para quien quiere agentes personales seguros y persistentes.

> Agentes aislados con canales reales.

## Release revisada

- **Tag**: [v2026.12.0-beta.1](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1)
- **Fecha**: 2026-12-23 (hace 3 días)
- **Estado**: activo · **Releases en 90 días**: 14
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: El canal de pruebas pasa a diciembre. La publicación mantiene la rama estable en noviembre.

**Impacto en la ficha**: Recalificación de 81.40 a 76.30 (-5.10). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2026.11.0` · **Publicaciones detectadas**: 1

- [`v2026.12.0-beta.1`](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1) (2026-12-23, pre-release)

## Revisión de código y uso

Código examinado en [v2026.12.0-beta.1 · e501c28f](https://github.com/nanocoai/nanoclaw/commit/e501c28f824f071f2cf17a58c754f029fd597085) del 2026-12-23.
La nota anterior del 2026-12-10 fue **81.40**. La nueva es **76.30**. El cambio incluye la revisión de criterios.
Publicación preliminar. Última estable localizada [v2026.11.0](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0).

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 72 | **84** | Al arrancar puede recuperar sesiones de contenedores y detener las que quedaron huérfanas. Las tareas se conservan en SQLite. [Código · L968](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968) |
| Bots y equipo | 90 | **82** | Revalida el permiso al reenviar un mensaje entre grupos y avisa si ya no puede entregarlo. [Código · L29](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29) |
| Interfaz | 73 | **66** | Actualiza la tarjeta de aprobación en el canal. La administración y el diagnóstico requieren más trabajo técnico. [Código · L616](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616) |
| Uso de PC | 85 | **56** | Aísla sesiones y directorios en contenedores. No confirmé control nativo de ventanas ni un escritorio persistente por bot. [Código · L920](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L920) |

## Experiencias y reportes públicos

- [Reddit](https://www.reddit.com/r/NanoClawAI/comments/1sjglzf). Una experiencia positiva con el uso cotidiano también describe ajustes que exigieron intervenir en la máquina anfitriona.
- [Reporte en GitHub #4736](https://github.com/nanocoai/nanoclaw/issues/4736) (2026-12-23, abierto al corte). Se notificó un desfase de una hora en un recordatorio al cambiar el horario de verano en Nueva York. El informe se refiere a la rama principal.

## Evidencia por pilar

### ✅ Identidad
  - [Cada compañero tiene su propia identidad de bot y contenedor.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [En OpenCode incorpora la memoria al iniciar la sesión y guarda el resultado mediante un archivo temporal.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/.claude/skills/add-opencode/payload/container/agent-runner/src/providers/opencode-memory.ts#L22)

### ✅ Rutinas
  - [Tareas persistidas en el buzón SQLite](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md)

### ❌ Apps reales
  - Evidencia insuficiente para marcar este pilar.

### ✅ Coordinación
  - [Revalida el permiso al reenviar un mensaje entre grupos y avisa si ya no puede entregarlo.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29)

### ✅ Aprobaciones
  - [Decisiones en el canal y revalidación al reenviar](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616)

### ✅ Desatendido
  - [Al arrancar puede recuperar sesiones de contenedores y detener las que quedaron huérfanas. Las tareas se conservan en SQLite.](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968)

## Puntuación

Grok Score: **76.3** · Tier **A** · ADN **68**

- **Capacidad** · 80/100
- **Autonomía** · 84/100
- **Uso de PC** · 56/100
- **Memoria** · 80/100
- **Rutinas** · 84/100
- **Bots y equipo** · 82/100
- **Control y permisos** · 88/100
- **Interfaz** · 66/100

## Fortalezas

- Buena separación de agentes para quien ya administra contenedores.

## Lo que le falta / riesgos

- La puesta en marcha y los ajustes del anfitrión elevan la dificultad de uso.

## Perfil, rutinas y control

Grupos con identidad y archivos de memoria propios. Tareas persistidas en el buzón SQLite. Decisiones en el canal y revalidación al reenviar.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/nanocoai/nanoclaw) · consultado 2026-12-26
- [README de la revisión](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/nanocoai/nanoclaw/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/nanocoai/nanoclaw/commit/622e16e5cf9cb66bc9e1de95ed99dbd41c749f98) · consultado 2026-12-26
- [Publicación v2026.12.0-beta.1](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.12.0-beta.1) · consultado 2026-12-26
- [Última estable localizada](https://github.com/nanocoai/nanoclaw/releases/tag/v2026.11.0) · consultado 2026-12-26
- [container-runner.ts · L968](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L968) · consultado 2026-12-26
- [message-gate.ts · L29](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/agent-to-agent/message-gate.ts#L29) · consultado 2026-12-26
- [gateway-approval-coordinator.ts · L616](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/gateway-approval-coordinator.ts#L616) · consultado 2026-12-26
- [container-runner.ts · L920](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/container-runner.ts#L920) · consultado 2026-12-26
- [tasks.ts · L68](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/mailbox/sqlite/tasks.ts#L68) · consultado 2026-12-26
- [create.ts · L146](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/src/modules/scheduling/create.ts#L146) · consultado 2026-12-26
- [Reddit](https://www.reddit.com/r/NanoClawAI/comments/1sjglzf) · consultado 2026-12-26
- [Reporte en GitHub #4736](https://github.com/nanocoai/nanoclaw/issues/4736) · consultado 2026-12-26
- [opencode-memory.ts · L22](https://github.com/nanocoai/nanoclaw/blob/e501c28f824f071f2cf17a58c754f029fd597085/.claude/skills/add-opencode/payload/container/agent-runner/src/providers/opencode-memory.ts#L22) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
