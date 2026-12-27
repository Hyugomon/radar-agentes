# Orkas — dossier de investigación

- **Repo**: https://github.com/Orkas-AI/Orkas
- **Web oficial**: https://orkas.ai?source=gh-orkas
- **Licencia**: MIT
- **Tipo de licencia**: Open source · **Uso / Precio**: Gratis
- **Lenguaje**: JavaScript
- **Estrellas**: 5483 · **Forks**: 387
- **Último push**: 2026-12-26T22:27:01Z · **Última release**: 2026-12-25
- **Revisado**: 2026-12-26 · **Confianza**: 75/100
- **Tipo**: agent · **Categoría**: teams

## Qué es

App de escritorio local-first que convierte un objetivo en un proyecto con memoria y to-dos, y coordina 16 agentes especialistas junto a Claude Code, Codex, OpenCode, OpenClaw y Hermes, con automatizaciones programadas.

> Una oficina de agentes en tu escritorio.

## Release revisada

- **Tag**: [v2026.12.25](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25)
- **Fecha**: 2026-12-25 (hace 1 días)
- **Estado**: activo · **Releases en 90 días**: 9
- **Revisado**: 2026-12-26 · **Fuente**: GitHub Releases (REST)

**Qué trae**: VideoStudio permite planificar tomas, revisar un guion gráfico y reutilizar metraje en una edición posterior.

**Impacto en la ficha**: Recalificación de 79.90 a 76.60 (-3.30). Incluye el cambio de criterio y la evidencia disponible.

## Historial de versiones revisadas (2026-12-10 → 2026-12-26)

- **Base previa**: `v2026.12.11` · **Publicaciones detectadas**: 1

- [`v2026.12.25`](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25) (2026-12-25)

## Revisión de código y uso

Código examinado en [v2026.12.25 · 611b9c8e](https://github.com/Orkas-AI/Orkas/commit/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4) del 2026-12-25.
La nota anterior del 2026-12-10 fue **79.90**. La nueva es **76.60**. El cambio incluye la revisión de criterios.

| Dimensión | Antes | Ahora | Qué se comprobó |
|---|---:|---:|---|
| Autonomía | 82 | **75** | Guarda evidencia del intento previo para reconstruir el encargo tras una interrupción. No todos los fallos permiten continuar. [Código · L68](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/recovery-evidence.ts#L68) |
| Bots y equipo | 90 | **85** | Comprueba que cada entrega sea un archivo válido y que pertenezca a la tarea antes de pasarla al siguiente especialista. [Código · L55](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55) |
| Interfaz | 60 | **79** | El capturador muestra una selección de ventana y distingue errores de captura. La revisión visual del proyecto es su punto fuerte. [Código · L113](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/renderer/modules/screen-capture.js#L113) |
| Uso de PC | 89 | **67** | La integración de control depende del cliente de Codex. Capturar o grabar una ventana por sí solo no demuestra que pueda manejarla. [Código · L104](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104) |

## Experiencias y reportes públicos

- [Reporte en GitHub #274](https://github.com/Orkas-AI/Orkas/issues/274) (2026-11-27, abierto al corte). En Windows con un modelo personalizado se registraron tres reintentos tras errores HTTP 500 y luego la detención del trabajo.

No se identificó una reseña externa de uso suficientemente concreta. La valoración se apoya en el código y la evidencia disponible.

## Evidencia por pilar

### ✅ Identidad
  - [El proyecto asigna trabajo a especialistas de la oficina.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md)

### ❌ Computadora propia
  - Evidencia insuficiente para marcar este pilar.

### ✅ Memoria
  - [Especialistas y recuerdos guardados en el proyecto](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/memory.ts#L536)

### ✅ Rutinas
  - [Automatizaciones vinculadas al entorno local](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md)

### ✅ Apps reales
  - [La integración de control depende del cliente de Codex. Capturar o grabar una ventana por sí solo no demuestra que pueda manejarla.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104)

### ✅ Coordinación
  - [Comprueba que cada entrega sea un archivo válido y que pertenezca a la tarea antes de pasarla al siguiente especialista.](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55)

### ✅ Aprobaciones
  - [Política configurable para operar en el equipo](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/permissions.ts#L171)

### ❌ Desatendido
  - Evidencia insuficiente para marcar este pilar.

## Puntuación

Grok Score: **76.6** · Tier **A** · ADN **72**

- **Capacidad** · 81/100
- **Autonomía** · 75/100
- **Uso de PC** · 67/100
- **Memoria** · 81/100
- **Rutinas** · 74/100
- **Bots y equipo** · 85/100
- **Control y permisos** · 73/100
- **Interfaz** · 79/100

## Fortalezas

- Útil para equipos que se pasan archivos de un paso al siguiente.

## Lo que le falta / riesgos

- La recuperación de un error del proveedor puede terminar exigiendo intervención.

## Perfil, rutinas y control

Especialistas y recuerdos guardados en el proyecto. Automatizaciones vinculadas al entorno local. Política configurable para operar en el equipo.

## Fuentes consultadas

- [Repositorio GitHub](https://github.com/Orkas-AI/Orkas) · consultado 2026-12-26
- [README de la revisión](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/README.md) · consultado 2026-12-26
- [Licencia publicada](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/LICENSE) · consultado 2026-12-26
- [Publicaciones en GitHub](https://github.com/Orkas-AI/Orkas/releases) · consultado 2026-12-26
- [Rama principal al corte](https://github.com/Orkas-AI/Orkas/commit/04e9ba1654dfeff1274d02efdb13710e285aefea) · consultado 2026-12-26
- [Publicación v2026.12.25](https://github.com/Orkas-AI/Orkas/releases/tag/v2026.12.25) · consultado 2026-12-26
- [recovery-evidence.ts · L68](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/recovery-evidence.ts#L68) · consultado 2026-12-26
- [submit-handoff.ts · L55](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/group_chat/submit-handoff.ts#L55) · consultado 2026-12-26
- [screen-capture.js · L113](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/renderer/modules/screen-capture.js#L113) · consultado 2026-12-26
- [codex-computer-use.ts · L104](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/local_agents/backends/codex-computer-use.ts#L104) · consultado 2026-12-26
- [memory.ts · L536](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/memory.ts#L536) · consultado 2026-12-26
- [permissions.ts · L171](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/features/permissions.ts#L171) · consultado 2026-12-26
- [screen-capture-tool.ts · L96](https://github.com/Orkas-AI/Orkas/blob/611b9c8ec0f8cbc90ce08b0291533cdcaa5db4f4/src/main/model/core-agent/screen-capture-tool.ts#L96) · consultado 2026-12-26
- [Reporte en GitHub #274](https://github.com/Orkas-AI/Orkas/issues/274) · consultado 2026-12-26

---

_Revisión editorial estática de una muestra de código, documentación y experiencias públicas. Los hallazgos están resumidos. No se instalaron los agentes ni se midió una tasa de éxito._
