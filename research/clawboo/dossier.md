# clawboo — dossier de investigación

- **Repo**: https://github.com/clawboo/clawboo
- **Web oficial**: https://www.claw.boo
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 177 · **Forks**: 45
- **Último push**: 2026-12-24T08:00:38Z · **Última release**: 2026-11-26
- **Revisado**: 2026-12-26 · **Confianza**: 65/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

Estudio open source para desplegar equipos de agentes con un jefe que reparte tareas, memoria compartida, rutinas, conectores y aprobaciones; los agentes corren sobre Claude Code, Codex, Hermes, OpenClaw o el runtime propio.

> Coordinación de equipos de agentes con memoria compartida.

## Release revisada

- **Tag**: [clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2)
- **Fecha**: 2026-11-26 (hace 30 días)
- **Estado**: reciente · **Releases en 90 días**: 8
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La última publicación identifica cada entrada para evitar turnos duplicados. También se revisó la rama posterior de diciembre.

**Impacto en la ficha**: Recalificación de 81.00 a 78.40 (-2.60). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `clawboo@0.9.2` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · 9e0c87d2](https://github.com/clawboo/clawboo/commit/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d) del 2026-12-24.
La nota anterior del 2026-12-10 fue **81.00**. La nueva es **78.40**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 74 | **77** | Retira solicitudes de aprobación caducadas. El servidor conserva las rutinas y puede volver a activarlas. [Código · L55](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55) |
| Bots y equipo | 90 | **84** | Recorre los vínculos de delegación para detectar ciclos antes de devolver el trabajo. [Código · L39](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39) |
| Interfaz | 70 | **78** | Distingue acciones de envío o destrucción y permite desplegar detalles antes de autorizar. [Código · L95](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/src/features/approvals/ToolApprovalCard.tsx#L95) |
| Uso de PC | 78 | **74** | El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado. [Código · L457](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457) |

## Experiencias y reportes públicos

- [Colaborador en GitHub #95](https://github.com/clawboo/clawboo/issues/95) (2026-07-24, cerrado al corte). Un contribuidor describió pérdida de datos al pulsar Escape en una ventana con selector. Es un antecedente cerrado de agosto.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [Hay responsables y compañeros diferenciados dentro del equipo.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/README.md)

### ✅ Computadora propia
  - [El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457)

### ✅ Memoria
  - [Consulta hechos y procedimientos en el ámbito solicitado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/memory.ts#L115)

### ✅ Rutinas
  - [Horarios administrados por el servidor](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/schedules.ts#L283)

### ✅ Apps reales
  - [El servidor gestiona el control de equipos vinculados y su desconexión. La capacidad efectiva depende del entorno conectado.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457)

### ✅ Coordinación
  - [Recorre los vínculos de delegación para detectar ciclos antes de devolver el trabajo.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39)

### ✅ Aprobaciones
  - [Caducidad de solicitudes pendientes](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55)

### ✅ Desatendido
  - [Retira solicitudes de aprobación caducadas. El servidor conserva las rutinas y puede volver a activarlas.](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55)

## Puntuación

Grok Score: **78.4** · Tier **A** · ADN **100**

- **Capacidad** · 79/100
- **Autonomía** · 77/100
- **Uso de PC** · 74/100
- **Memoria** · 78/100
- **Rutinas** · 79/100
- **Bots y equipo** · 84/100
- **Control y permisos** · 81/100
- **Interfaz** · 78/100

## Fortalezas

- Interesante para montar equipos que se pasan tareas sin formar bucles.

## Lo que le falta / riesgos

- Parte del código examinado es posterior al último paquete publicado.

## Perfil, rutinas y control

Agentes y memoria del equipo. Horarios administrados por el servidor. Caducidad de solicitudes pendientes.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/clawboo/clawboo) · consultado 2026-12-26
- [README de la revisión](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/clawboo/clawboo/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/clawboo/clawboo/commit/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d) · consultado 2026-12-26
- [Publicación clawboo@0.9.2](https://github.com/clawboo/clawboo/releases/tag/clawboo%400.9.2) · consultado 2026-12-26
- [approvalReaper.ts · L55](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/lib/approvalReaper.ts#L55) · consultado 2026-12-26
- [handOffCycle.ts · L39](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/packages/board-core/src/handOffCycle.ts#L39) · consultado 2026-12-26
- [ToolApprovalCard.tsx · L95](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/src/features/approvals/ToolApprovalCard.tsx#L95) · consultado 2026-12-26
- [computer.ts · L457](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/computer.ts#L457) · consultado 2026-12-26
- [schedules.ts · L283](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/schedules.ts#L283) · consultado 2026-12-26
- [Colaborador en GitHub #95](https://github.com/clawboo/clawboo/issues/95) · consultado 2026-12-26
- [memory.ts · L115](https://github.com/clawboo/clawboo/blob/9e0c87d27daf61ba16a2bf11fbee54742cc3f50d/apps/web/server/api/memory.ts#L115) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
