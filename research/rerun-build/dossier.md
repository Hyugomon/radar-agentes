# rerun — dossier de investigación

- **Repo**: https://github.com/rerun-build/rerun
- **Web oficial**: https://rerun.build
- **Licencia**: AGPL-3.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: TypeScript
- **Estrellas**: 1268 · **Forks**: 181
- **Último push**: 2026-12-26T19:26:19Z · **Última release**: 2026-12-26
- **Revisado**: 2026-12-26 · **Confianza**: 85/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

App open source de AI coworkers: el Chief of Staff contrata y coordina agentes con memoria, skills, computadora propia, rutinas, integraciones y aprobaciones, en local o en Rerun Cloud.

> Compañeros con horarios, escritorio y permisos en el chat.

## Release revisada

- **Tag**: [v0.47.0](https://github.com/rerun-build/rerun/releases/tag/v0.47.0)
- **Fecha**: 2026-12-26 (hace 0 días)
- **Estado**: activo · **Releases en 90 días**: 110
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: La bandeja móvil permite marcar pendientes como leídos con un gesto y se ajusta la presentación visual.

**Impacto en la ficha**: Recalificación de 87.30 a 86.55 (-0.75). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v0.36.0` · **Publicaciones detectadas**: 20

- [`v0.47.0`](https://github.com/rerun-build/rerun/releases/tag/v0.47.0) (2026-12-26)
- [`v0.46.2`](https://github.com/rerun-build/rerun/releases/tag/v0.46.2) (2026-12-24)
- [`v0.46.1`](https://github.com/rerun-build/rerun/releases/tag/v0.46.1) (2026-12-23)
- [`v0.46.0`](https://github.com/rerun-build/rerun/releases/tag/v0.46.0) (2026-12-22)
- [`v0.45.0`](https://github.com/rerun-build/rerun/releases/tag/v0.45.0) (2026-12-21)
- [`v0.44.0`](https://github.com/rerun-build/rerun/releases/tag/v0.44.0) (2026-12-20)
- [`v0.43.0`](https://github.com/rerun-build/rerun/releases/tag/v0.43.0) (2026-12-19)
- [`v0.42.1`](https://github.com/rerun-build/rerun/releases/tag/v0.42.1) (2026-12-18)
- [`v0.42.0`](https://github.com/rerun-build/rerun/releases/tag/v0.42.0) (2026-12-18)
- [`v0.41.1`](https://github.com/rerun-build/rerun/releases/tag/v0.41.1) (2026-12-17)
- [`v0.41.0`](https://github.com/rerun-build/rerun/releases/tag/v0.41.0) (2026-12-17)
- [`v0.40.1`](https://github.com/rerun-build/rerun/releases/tag/v0.40.1) (2026-12-16)
- [`v0.40.0`](https://github.com/rerun-build/rerun/releases/tag/v0.40.0) (2026-12-16)
- [`v0.39.0`](https://github.com/rerun-build/rerun/releases/tag/v0.39.0) (2026-12-16)
- [`v0.38.1`](https://github.com/rerun-build/rerun/releases/tag/v0.38.1) (2026-12-14)
- [`v0.38.0`](https://github.com/rerun-build/rerun/releases/tag/v0.38.0) (2026-12-12)
- [`v0.37.1`](https://github.com/rerun-build/rerun/releases/tag/v0.37.1) (2026-12-12)
- [`v0.37.0`](https://github.com/rerun-build/rerun/releases/tag/v0.37.0) (2026-12-11)
- [`v0.36.2`](https://github.com/rerun-build/rerun/releases/tag/v0.36.2) (2026-12-11)
- [`v0.36.1`](https://github.com/rerun-build/rerun/releases/tag/v0.36.1) (2026-12-11)

## Revisión de código y uso

Código examinado en [v0.47.0 · f8981533](https://github.com/rerun-build/rerun/commit/f8981533038fc719126c758996315a5948747252) del 2026-12-26.
La nota anterior del 2026-12-10 fue **87.30**. La nueva es **86.55**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 83 | **82** | El planificador reactiva ejecuciones pendientes sin ventana. Un objetivo abierto puede requerir otro disparador. [Código · L224](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224) |
| Bots y equipo | 92 | **84** | Reparte subtareas en paralelo y recoge los resultados por índice. Los ayudantes se crean para el encargo. [Código · L146](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146) |
| Interfaz | 81 | **89** | Se puede aprobar en conversación y los botones se bloquean mientras se decide. [Código · L176](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176) |
| Uso de PC | 89 | **90** | Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución. [Código · L137](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137) |

## Experiencias y reportes públicos

- [Trustpilot](https://www.trustpilot.com/review/rerun.build). Hay reseñas favorables sobre el uso de la misma interfaz en iOS, Android y Mac y el acceso a varias suscripciones.
- [Reporte en GitHub #2893](https://github.com/rerun-build/rerun/issues/2893) (2026-12-21, abierto al corte). Un usuario necesita pedir que continúe aunque el agente ya describió el siguiente paso.

## Evidencia por pilar

### ✅ Identidad
  - [Cada compañero tiene un puesto y herramientas propias.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/README.md)

### ✅ Computadora propia
  - [Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137)

### ✅ Memoria
  - [Compañeros y recuerdos indexados por agente](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/db/repos/memories.ts#L32)

### ✅ Rutinas
  - [Horarios y reanudación sin ventana](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224)

### ✅ Apps reales
  - [Mueve el puntero y escribe en una pantalla Linux. La herramienta de control deja de actuar al terminar la ejecución.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137)

### ✅ Coordinación
  - [Reparte subtareas en paralelo y recoge los resultados por índice. Los ayudantes se crean para el encargo.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146)

### ✅ Aprobaciones
  - [Decisión junto al trabajo solicitado](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176)

### ✅ Desatendido
  - [El planificador reactiva ejecuciones pendientes sin ventana. Un objetivo abierto puede requerir otro disparador.](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224)

## Puntuación

Grok Score: **86.55** · Tier **S** · ADN **100**

- **Capacidad** · 88/100
- **Autonomía** · 82/100
- **Uso de PC** · 90/100
- **Memoria** · 85/100
- **Rutinas** · 89/100
- **Bots y equipo** · 84/100
- **Control y permisos** · 84/100
- **Interfaz** · 89/100

## Fortalezas

- Buena opción para supervisar trabajo gráfico desde varios dispositivos.

## Lo que le falta / riesgos

- Continuar una meta tras cerrar una ejecución puede exigir una rutina específica.

## Perfil, rutinas y control

Compañeros y recuerdos indexados por agente. Horarios y reanudación sin ventana. Decisión junto al trabajo solicitado.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/rerun-build/rerun) · consultado 2026-12-26
- [README de la revisión](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/rerun-build/rerun/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/rerun-build/rerun/commit/34a34594f6150be7b467acf690a69410d116c584) · consultado 2026-12-26
- [Publicación v0.47.0](https://github.com/rerun-build/rerun/releases/tag/v0.47.0) · consultado 2026-12-26
- [scheduler.ts · L224](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/runtime/scheduler.ts#L224) · consultado 2026-12-26
- [delegate.ts · L146](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/delegate.ts#L146) · consultado 2026-12-26
- [ActionApprovalBlock.tsx · L176](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/packages/ui/src/chat/ActionApprovalBlock.tsx#L176) · consultado 2026-12-26
- [control.ts · L137](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/desktop/control.ts#L137) · consultado 2026-12-26
- [computer.ts · L170](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/tools/builtin/computer.ts#L170) · consultado 2026-12-26
- [memories.ts · L32](https://github.com/rerun-build/rerun/blob/f8981533038fc719126c758996315a5948747252/apps/engine/src/db/repos/memories.ts#L32) · consultado 2026-12-26
- [Trustpilot](https://www.trustpilot.com/review/rerun.build) · consultado 2026-12-26
- [Reporte en GitHub #2893](https://github.com/rerun-build/rerun/issues/2893) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
