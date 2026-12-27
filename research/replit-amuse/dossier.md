# Amuse — dossier de investigación

- **Repo**: https://github.com/replit/amuse
- **Web oficial**: https://github.com/replit/amuse
- **Licencia**: Apache-2.0
- **Tipo de licencia**: Open source · **Uso / Precio**: Código abierto
- **Lenguaje**: TypeScript
- **Estrellas**: 215 · **Forks**: 39
- **Último push**: 2026-12-17T15:54:03Z · **Última release**: —
- **Revisado**: 2026-12-26 · **Confianza**: 60/100
- **Tipo**: agent · **Categoría**: personal

## Qué es

Agente personal con alta de identidad, navegador en vivo, objetivos, recordatorios, monitores, documentos y pequeños espacios interactivos con datos guardados. Incluye mensajes, voz y supervisión del trabajo.

> Asistente personal con navegador y monitores

## Release revisada

- **Tag**: —
- **Fecha**: —
- **Estado**: sin releases · **Releases en 90 días**: 0
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Commits (REST)

**Qué trae**: Sin releases ni etiquetas. El último cambio de la rama actualiza los créditos del README, sin alterar el motor.

**Impacto en la ficha**: Recalificación de 75.35 a 67.80 (-7.55). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `—` · **Publicaciones detectadas**: 0

- Sin nuevas releases publicadas entre 2026-12-10 y 2026-12-26.

## Revisión de código y uso

Código examinado en [main · 6411858a](https://github.com/replit/amuse/commit/6411858a00059d3b0e66031a8584bf519e74df40) del 2026-11-23.
La nota anterior del 2026-12-10 fue **75.35**. La nueva es **67.80**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 78 | **71** | Consulta tareas vencidas y objetivos en la base de datos. La lista de ejecuciones activas por chat reside en memoria. [Código · L40](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40) |
| Bots y equipo | 49 | **23** | El flujo examinado gestiona un trabajo activo por chat. No encontré reparto entre compañeros con identidad propia. [Código · L44](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/loop.ts#L44) |
| Interfaz | 63 | **72** | La tarjeta permite denegar y diferencia permisos por tarea. También se puede interrumpir una ejecución. [Código · L62](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62) |
| Uso de PC | 84 | **68** | Automatiza formularios y clics en páginas con tiempo de espera. El espacio de archivos y el navegador son su entorno principal. [Código · L481](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481) |

## Experiencias y reportes públicos


No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El asistente personal conserva su identidad en el espacio de trabajo.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Asistente con memoria editable en archivos](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/memory.ts#L29)

### ✅ Rutinas
  - [Monitores y objetivos vencidos en base de datos](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40)

### ✅ Apps reales
  - [Automatiza formularios y clics en páginas con tiempo de espera. El espacio de archivos y el navegador son su entorno principal.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481)

### ❌ Coordinación
  - Evidencia insuficiente para marcar este pilar.

### ✅ Aprobaciones
  - [Concesiones por acción, tarea o sitio](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62)

### ✅ Desatendido
  - [Consulta tareas vencidas y objetivos en la base de datos. La lista de ejecuciones activas por chat reside en memoria.](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40)

## Puntuación

Grok Score: **67.8** · Tier **B** · ADN **70**

- **Capacidad** · 73/100
- **Autonomía** · 71/100
- **Uso de PC** · 68/100
- **Memoria** · 73/100
- **Rutinas** · 78/100
- **Bots y equipo** · 23/100
- **Control y permisos** · 78/100
- **Interfaz** · 72/100

## Fortalezas

- Adecuado para monitores y recordatorios de una sola persona.

## Lo que le falta / riesgos

- Carece de evidencia suficiente de coordinación entre bots o de recuperación de turnos tras reiniciar el servicio.

## Perfil, rutinas y control

Asistente con memoria editable en archivos. Monitores y objetivos vencidos en base de datos. Concesiones por acción, tarea o sitio.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/replit/amuse) · consultado 2026-12-26
- [README de la revisión](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/replit/amuse/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/replit/amuse/commit/6411858a00059d3b0e66031a8584bf519e74df40) · consultado 2026-12-26
- [scheduler.ts · L40](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/scheduler.ts#L40) · consultado 2026-12-26
- [loop.ts · L44](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/loop.ts#L44) · consultado 2026-12-26
- [ApprovalCard.tsx · L62](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/web/src/components/ApprovalCard.tsx#L62) · consultado 2026-12-26
- [browser.ts · L481](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/browser.ts#L481) · consultado 2026-12-26
- [memory.ts · L29](https://github.com/replit/amuse/blob/6411858a00059d3b0e66031a8584bf519e74df40/apps/server/src/agent/tools/memory.ts#L29) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
