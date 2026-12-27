# mercury-agent — dossier de investigación

- **Repo**: https://github.com/cosmicstack-labs/mercury-agent
- **Web oficial**: https://mercuryagent.sh/
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 4365 · **Forks**: 455
- **Último push**: 2026-12-26T21:58:58Z · **Última release**: 2026-12-24
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Agente personal local con herramientas endurecidas por permisos, presupuestos de tokens y acceso multicanal (CLI, Telegram), diseñado para correr 24/7 pidiendo aprobación antes de actuar. Su público es el usuario técnico que quiere un asistente persistente en su propia máquina.

> Asistente y equipo de bots autoalojado.

## Release revisada

- **Tag**: [v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7)
- **Fecha**: 2026-12-24 (hace 2 días)
- **Estado**: activo · **Releases en 90 días**: 26
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: Añade deshacer por tarea, recuperación semántica de recuerdos y cambios en el acceso desde otros dispositivos.

**Impacto en la ficha**: Recalificación de 82.40 a 77.80 (-4.60). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v1.5.5` · **Publicaciones detectadas**: 1

- [`v1.5.7`](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) (2026-12-24)

## Revisión de código y uso

Código examinado en [v1.5.7 · 1c583868](https://github.com/cosmicstack-labs/mercury-agent/commit/1c583868048e1c200630c69be36fca48139d56cd) del 2026-12-24.
La nota anterior del 2026-12-10 fue **82.40**. La nueva es **77.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **79** | Recupera horarios persistidos y registra el resultado de cada ejecución. El proceso en segundo plano sigue siendo un punto crítico. [Código · L282](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282) |
| Bots y equipo | 90 | **76** | El supervisor crea ayudantes con herramientas acotadas. Es más claro el reparto de subtareas que la coordinación prolongada. [Código · L25](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25) |
| Interfaz | 73 | **79** | La tarjeta distingue permiso puntual y permanente por bot. Si se cierra sin respuesta se envía una negativa. [Código · L20](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20) |
| Uso de PC | 79 | **65** | El lector web devuelve una captura por sesión con controles de canal. No pude verificar un escritorio gráfico completo por bot. [Código · L37](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37) |

## Experiencias y reportes públicos

- [Reporte en GitHub #354](https://github.com/cosmicstack-labs/mercury-agent/issues/354) (2026-12-17, cerrado al corte). En 1.5.5 se informó de un bloqueo del servicio al entregar archivos. La incidencia está cerrada y precede a 1.5.7.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Un asistente principal conserva su identidad en varios canales.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Recuerdos enlazados a personas](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/memory/user-memory.ts#L434)

### ✅ Rutinas
  - [Horarios almacenados por el servicio](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282)

### ✅ Apps reales
  - [El lector web devuelve una captura por sesión con controles de canal. No pude verificar un escritorio gráfico completo por bot.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37)

### ✅ Coordinación
  - [El supervisor crea ayudantes con herramientas acotadas. Es más claro el reparto de subtareas que la coordinación prolongada.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25)

### ✅ Aprobaciones
  - [Permiso puntual o recurrente por bot](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20)

### ✅ Desatendido
  - [Recupera horarios persistidos y registra el resultado de cada ejecución. El proceso en segundo plano sigue siendo un punto crítico.](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282)

## Puntuación

Grok Score: **77.8** · Tier **A** · ADN **82**

- **Capacidad** · 81/100
- **Autonomía** · 79/100
- **Uso de PC** · 65/100
- **Memoria** · 87/100
- **Rutinas** · 82/100
- **Bots y equipo** · 76/100
- **Control y permisos** · 77/100
- **Interfaz** · 79/100

## Fortalezas

- Muy útil para combinar memoria personal y tareas programadas.

## Lo que le falta / riesgos

- El control gráfico identificado en el código revisado se limita al navegador.

## Perfil, rutinas y control

Recuerdos enlazados a personas. Horarios almacenados por el servicio. Permiso puntual o recurrente por bot.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/cosmicstack-labs/mercury-agent) · consultado 2026-12-26
- [README de la revisión](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/cosmicstack-labs/mercury-agent/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/cosmicstack-labs/mercury-agent/commit/2dac6239a55558c91c55adbf75cb7823d9ed0f32) · consultado 2026-12-26
- [Publicación v1.5.7](https://github.com/cosmicstack-labs/mercury-agent/releases/tag/v1.5.7) · consultado 2026-12-26
- [scheduler.ts · L282](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/core/scheduler.ts#L282) · consultado 2026-12-26
- [delegate-task.ts · L25](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/subagents/delegate-task.ts#L25) · consultado 2026-12-26
- [Approvals.tsx · L20](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/apps/desktop/src/views/bots/Approvals.tsx#L20) · consultado 2026-12-26
- [tools.ts · L37](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/capabilities/browser/tools.ts#L37) · consultado 2026-12-26
- [user-memory.ts · L434](https://github.com/cosmicstack-labs/mercury-agent/blob/1c583868048e1c200630c69be36fca48139d56cd/src/memory/user-memory.ts#L434) · consultado 2026-12-26
- [Reporte en GitHub #354](https://github.com/cosmicstack-labs/mercury-agent/issues/354) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
